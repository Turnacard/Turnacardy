import {
  Connection,
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
  TransactionInstruction,
} from '@solana/web3.js';
import type { OnChainUnlockProof, SolanaConfig, SolanaWalletState } from '../types';

const MEMO_PROGRAM_ID = new PublicKey('MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr');

export interface InjectedSolanaProvider {
  isPhantom?: boolean;
  isSolflare?: boolean;
  publicKey?: { toBase58(): string; toString(): string } | null;
  isConnected?: boolean;
  connect: (opts?: { onlyIfTrusted?: boolean }) => Promise<{
    publicKey: { toBase58(): string; toString(): string };
  }>;
  disconnect?: () => Promise<void>;
  signAndSendTransaction?: (
    tx: Transaction
  ) => Promise<{ signature: string }>;
  signTransaction?: (tx: Transaction) => Promise<Transaction>;
}

interface WindowWithSolana extends Window {
  phantom?: { solana?: InjectedSolanaProvider };
  solflare?: InjectedSolanaProvider;
  solana?: InjectedSolanaProvider;
}

export function detectSolanaProvider(): {
  provider: InjectedSolanaProvider | null;
  name: string | null;
} {
  if (typeof window === 'undefined') {
    return { provider: null, name: null };
  }
  const win = window as WindowWithSolana;
  if (win.phantom?.solana) {
    return { provider: win.phantom.solana, name: 'Phantom' };
  }
  if (win.solflare) {
    return { provider: win.solflare, name: 'Solflare' };
  }
  if (win.solana) {
    const label = win.solana.isPhantom
      ? 'Phantom'
      : win.solana.isSolflare
        ? 'Solflare'
        : 'Solana Cüzdanı';
    return { provider: win.solana, name: label };
  }
  return { provider: null, name: null };
}

export async function fetchSolanaConfig(): Promise<SolanaConfig> {
  const res = await fetch('/api/solana/config');
  if (!res.ok) {
    throw new Error('Solana ağ yapılandırması alınamadı.');
  }
  return (await res.json()) as SolanaConfig;
}

export async function getWalletBalanceSol(
  rpcUrl: string,
  address: string
): Promise<number> {
  const connection = new Connection(rpcUrl, 'confirmed');
  const lamports = await connection.getBalance(new PublicKey(address), 'confirmed');
  return Number(lamports) / LAMPORTS_PER_SOL;
}

export async function fetchWalletOnChainUnlocks(address: string): Promise<{
  latestSlot: number | null;
  unlocks: OnChainUnlockProof[];
}> {
  const res = await fetch(`/api/solana/wallet-unlocks/${encodeURIComponent(address)}`);
  const data = (await res.json()) as {
    latestSlot?: number | null;
    unlocks?: OnChainUnlockProof[];
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || 'Zincir üzerinden teknik sahipliği okunamadı.');
  }
  return {
    latestSlot: data.latestSlot ?? null,
    unlocks: Array.isArray(data.unlocks) ? data.unlocks : [],
  };
}

export async function connectSolanaWallet(
  config: SolanaConfig
): Promise<SolanaWalletState> {
  const { provider, name } = detectSolanaProvider();
  if (!provider) {
    throw new Error(
      'Tarayıcınızda Phantom veya Solflare gibi bir Solana cüzdan eklentisi bulunamadı.'
    );
  }

  const resp = await provider.connect();
  const address = resp.publicKey?.toBase58?.() ?? provider.publicKey?.toBase58?.();
  if (!address) {
    throw new Error('Cüzdan adresi alınamadı.');
  }

  let balanceSol: number | null = null;
  try {
    balanceSol = await getWalletBalanceSol(config.rpcUrl, address);
  } catch {
    balanceSol = null;
  }

  return {
    connected: true,
    address,
    providerName: name,
    balanceSol,
  };
}

export async function disconnectSolanaWallet(): Promise<void> {
  const { provider } = detectSolanaProvider();
  if (provider?.disconnect) {
    await provider.disconnect();
  }
}

export async function purchaseTrickWithSolana(params: {
  trickId: string;
  priceSol: number;
  currentPoints: number;
  config: SolanaConfig;
}): Promise<OnChainUnlockProof & { walletAddress: string }> {
  const { provider } = detectSolanaProvider();
  if (!provider) {
    throw new Error('Solana cüzdanı bulunamadı. Lütfen Phantom veya Solflare bağlayın.');
  }

  if (!provider.isConnected || !provider.publicKey) {
    await provider.connect();
  }

  const senderStr = provider.publicKey?.toBase58?.();
  if (!senderStr) {
    throw new Error('Cüzdan açık anahtarı doğrulanamadı.');
  }

  const connection = new Connection(params.config.rpcUrl, 'confirmed');
  const fromPubkey = new PublicKey(senderStr);
  const toPubkey = new PublicKey(params.config.treasuryAddress);
  const lamports = Math.round(params.priceSol * LAMPORTS_PER_SOL);

  const balanceLamports = Number(await connection.getBalance(fromPubkey, 'confirmed'));
  const minRequired = lamports + 5000;
  if (balanceLamports < minRequired) {
    const balanceSol = (balanceLamports / LAMPORTS_PER_SOL).toFixed(4);
    throw new Error(
      params.config.network === 'devnet'
        ? `Yetersiz Devnet SOL bakiyesi (${balanceSol} SOL). İşlem için ${params.priceSol} SOL + ağ ücreti gerekiyor; Solana Devnet Faucet üzerinden test SOL alabilirsiniz.`
        : `Yetersiz SOL bakiyesi (${balanceSol} SOL). İşlem için ${params.priceSol} SOL gerekiyor.`
    );
  }

  const memoText = `EL_SIHRI:PRO_UNLOCK:${params.trickId}:PUAN_${Math.max(0, Math.floor(params.currentPoints))}`;
  const memoData = Buffer.from(memoText, 'utf8');

  const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash('confirmed');
  const tx = new Transaction({
    feePayer: fromPubkey,
    recentBlockhash: blockhash,
  })
    .add(
      SystemProgram.transfer({
        fromPubkey,
        toPubkey,
        lamports,
      })
    )
    .add(
      new TransactionInstruction({
        keys: [{ pubkey: fromPubkey, isSigner: true, isWritable: true }],
        programId: MEMO_PROGRAM_ID,
        data: memoData,
      })
    );

  let signature = '';
  if (provider.signAndSendTransaction) {
    const result = await provider.signAndSendTransaction(tx);
    signature = result.signature;
  } else if (provider.signTransaction) {
    const signedTx = await provider.signTransaction(tx);
    signature = await connection.sendRawTransaction(await signedTx.serialize());
  } else {
    throw new Error('Bağlı cüzdan işlem imzalamayı desteklemiyor.');
  }

  await connection.confirmTransaction(
    { signature, blockhash, lastValidBlockHeight },
    'confirmed'
  );

  const verifyRes = await fetch('/api/solana/verify-tx', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      signature,
      trickId: params.trickId,
      walletAddress: senderStr,
    }),
  });

  const verifyData = (await verifyRes.json()) as {
    verified?: boolean;
    error?: string;
    amountSol?: number;
    network?: 'devnet' | 'mainnet-beta';
    slot?: number;
    blockTime?: number | null;
    explorerUrl?: string;
  };

  if (!verifyRes.ok || !verifyData.verified) {
    throw new Error(verifyData.error || 'İşlem ağ üzerinde doğrulanamadı.');
  }

  const network = verifyData.network ?? params.config.network;
  const explorerCluster = network === 'devnet' ? '?cluster=devnet' : '';

  return {
    trickId: params.trickId,
    signature,
    walletAddress: senderStr,
    amountSol: verifyData.amountSol ?? params.priceSol,
    network,
    slot: verifyData.slot,
    blockTime: verifyData.blockTime ?? null,
    memo: memoText,
    explorerUrl:
      verifyData.explorerUrl ??
      `https://explorer.solana.com/tx/${signature}${explorerCluster}`,
  };
}
