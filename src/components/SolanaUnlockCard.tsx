import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Coins,
  Crown,
  ExternalLink,
  Link2,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { DIFFICULTY_LABELS } from '../data/techniques';
import type { SolanaConfig, SolanaWalletState, Technique } from '../types';

interface SolanaUnlockCardProps {
  technique: Technique;
  solanaConfig: SolanaConfig | null;
  wallet: SolanaWalletState;
  hasProvider: boolean;
  latestSlot: number | null;
  onConnectWallet: () => Promise<void>;
  onRefreshBalance: () => Promise<void>;
  onSyncFromChain: () => Promise<number>;
  onDisconnectWallet: () => Promise<void>;
  onPurchaseTrick: (technique: Technique) => Promise<void>;
}

function shortenAddress(address: string): string {
  if (address.length <= 12) return address;
  return `${address.slice(0, 5)}...${address.slice(-4)}`;
}

export function SolanaUnlockCard({
  technique,
  solanaConfig,
  wallet,
  hasProvider,
  latestSlot,
  onConnectWallet,
  onRefreshBalance,
  onSyncFromChain,
  onDisconnectWallet,
  onPurchaseTrick,
}: SolanaUnlockCardProps) {
  const [connecting, setConnecting] = useState(false);
  const [purchasing, setPurchasing] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [syncingChain, setSyncingChain] = useState(false);
  const [chainNote, setChainNote] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const priceSol = technique.priceSol ?? 0.01;
  const networkLabel =
    solanaConfig?.network === 'mainnet-beta' ? 'Solana Mainnet' : 'Solana Devnet';

  async function handleConnect() {
    setConnecting(true);
    setError(null);
    setChainNote(null);
    try {
      await onConnectWallet();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Cüzdan bağlanamadı.');
    } finally {
      setConnecting(false);
    }
  }

  async function handleBuy() {
    setPurchasing(true);
    setError(null);
    setChainNote(null);
    try {
      await onPurchaseTrick(technique);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'SOL ödemesi tamamlanamadı.');
    } finally {
      setPurchasing(false);
    }
  }

  async function handleRefresh() {
    setRefreshing(true);
    setError(null);
    try {
      await onRefreshBalance();
    } catch {
      // ignore
    } finally {
      setRefreshing(false);
    }
  }

  async function handleSyncChain() {
    setSyncingChain(true);
    setError(null);
    setChainNote(null);
    try {
      const foundCount = await onSyncFromChain();
      setChainNote(
        foundCount > 0
          ? `Solana zincirinde ${foundCount} Pro kilit açma kaydı doğrulandı.`
          : 'Bu cüzdanda henüz onaylı Pro kilit açma işlemi bulunamadı.'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Zincir taraması başarısız.');
    } finally {
      setSyncingChain(false);
    }
  }

  return (
    <section
      aria-labelledby="pro-unlock-heading"
      className="rounded-2xl bg-[#0D382B]/95 border border-amber-200/25 p-5 sm:p-7 space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-amber-200 font-medium">
            <span className="inline-flex items-center gap-1">
              <Crown className="w-3.5 h-3.5" />
              <span>Pro Teknik</span>
            </span>
            <span aria-hidden="true" className="text-emerald-200/40">·</span>
            <span>Seviye: {DIFFICULTY_LABELS[technique.difficulty]}</span>
            <span aria-hidden="true" className="text-emerald-200/40">·</span>
            <span className="font-mono-num text-teal-300">{networkLabel}</span>
          </div>

          <h1
            id="pro-unlock-heading"
            className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
          >
            {technique.name}
          </h1>

          <p className="text-sm text-emerald-100/80 leading-relaxed">
            {technique.summary}
          </p>
        </div>

        <div className="rounded-xl bg-[#07231A] border border-amber-200/25 px-4 py-3 text-right shrink-0">
          <span className="block text-[11px] text-emerald-100/70">Pro Erişim Ücreti</span>
          <span className="font-mono-num text-xl font-bold text-amber-200 inline-flex items-center gap-1.5 mt-0.5">
            <Coins className="w-4 h-4 text-fuchsia-300" />
            {priceSol} SOL
          </span>
        </div>
      </div>

      {/* Included full training suite */}
      <div className="rounded-xl bg-[#07231A] border border-white/[0.08] p-4 space-y-2.5">
        <p className="text-xs font-semibold text-white">
          Pro kilit SOL ile açıldığında tüm eğitim modülü kalıcı olarak açılır:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-emerald-100/80">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>5 Adımda detaylı kart &amp; parmak rehberi</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Fotoğraf çek/yükle 5 başlıklı Gemini analizi</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Duolingo tarzı canlı kamera kas hafızası koçu</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>AI mentor sohbeti, canlı ses &amp; Puan kazanımı</span>
          </li>
        </ul>
      </div>

      {/* On-chain Blockchain Verification Metadata */}
      <div className="rounded-xl bg-[#07231A]/85 border border-teal-400/20 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-teal-200">
          <ShieldCheck className="w-4 h-4 text-teal-300 shrink-0" />
          <span>
            Blockchain Kanıtı: Ödeme işlemi içine <span className="font-mono-num text-white">SPL Memo</span> işlenir; cüzdan bağladığında sahiplik zincirden otomatik doğrulanır.
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono-num text-[11px] text-emerald-100/75 shrink-0">
          {solanaConfig?.treasuryAddress && (
            <span>Hazine: {shortenAddress(solanaConfig.treasuryAddress)}</span>
          )}
          {latestSlot !== null && (
            <>
              <span aria-hidden="true">·</span>
              <span>Blok #{latestSlot.toLocaleString('tr-TR')}</span>
            </>
          )}
        </div>
      </div>

      {/* Wallet Connection & Payment Bar */}
      <div className="rounded-xl bg-[#07231A] border border-emerald-200/[0.14] p-4 space-y-4">
        {!hasProvider ? (
          <div className="space-y-3">
            <div className="flex items-start gap-2.5 text-xs text-emerald-100/85 leading-relaxed">
              <Wallet className="w-4 h-4 text-fuchsia-300 shrink-0 mt-0.5" />
              <p>
                Bu Pro tekniği <strong className="text-white">SOL</strong> ile açmak ve blokzincir üzerinde sahipliğini doğrulamak için tarayıcında{' '}
                <strong className="text-white">Phantom</strong> veya{' '}
                <strong className="text-white">Solflare</strong> cüzdan eklentisi bulunmalıdır.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://phantom.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#124938] hover:bg-[#175945] text-xs font-semibold text-white border border-white/[0.1] inline-flex items-center gap-1.5"
              >
                <span>Phantom Kur</span>
                <ExternalLink className="w-3.5 h-3.5 text-fuchsia-300" />
              </a>
              <a
                href="https://solflare.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#124938] hover:bg-[#175945] text-xs font-semibold text-white border border-white/[0.1] inline-flex items-center gap-1.5"
              >
                <span>Solflare Kur</span>
                <ExternalLink className="w-3.5 h-3.5 text-teal-300" />
              </a>
            </div>
          </div>
        ) : !wallet.connected || !wallet.address ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-white">Cüzdan Bağla &amp; Zinciri Tara</p>
              <p className="text-xs text-emerald-100/75">
                {networkLabel} üzerinden SOL ile ödeme yap veya daha önce açtığın Pro teknikleri zincirden geri yükle.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleConnect()}
              disabled={connecting || !solanaConfig}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-fuchsia-400 hover:bg-fuchsia-300 disabled:opacity-50 text-zinc-950 font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {connecting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Bağlanıyor</span>
                </>
              ) : (
                <>
                  <Wallet className="w-4 h-4" />
                  <span>Cüzdanı Bağla</span>
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-xs text-emerald-100/75">
                  Bağlı Cüzdan ({wallet.providerName ?? 'Web3'})
                </p>
                <div className="flex items-center gap-2 font-mono-num text-sm text-white">
                  <span className="font-semibold text-teal-300">
                    {shortenAddress(wallet.address)}
                  </span>
                  <span aria-hidden="true" className="text-emerald-200/40">·</span>
                  <span>
                    {wallet.balanceSol !== null
                      ? `${wallet.balanceSol.toFixed(4)} SOL`
                      : 'Bakiye yükleniyor'}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleRefresh()}
                    aria-label="Bakiyeyi yenile"
                    className="p-1 rounded-md text-emerald-100/70 hover:text-white cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleSyncChain()}
                  disabled={syncingChain}
                  className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#124938] hover:bg-[#175945] text-xs font-medium text-teal-200 border border-teal-400/25 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {syncingChain ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Link2 className="w-3.5 h-3.5" />
                  )}
                  <span>Zincirden Doğrula</span>
                </button>
                <button
                  type="button"
                  onClick={() => void onDisconnectWallet()}
                  className="min-h-[36px] px-3 py-1.5 rounded-lg text-xs text-emerald-100/75 hover:text-white hover:bg-white/[0.06] cursor-pointer"
                >
                  Kes
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/[0.08]">
              {solanaConfig?.network === 'devnet' ? (
                <a
                  href="https://faucet.solana.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-amber-200 hover:text-amber-100 inline-flex items-center gap-1"
                >
                  <span>Devnet test SOL için Faucet&apos;e git</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <span className="text-xs text-emerald-100/70">
                  İşlem blokzincirde anlık onaylanır.
                </span>
              )}

              <button
                type="button"
                onClick={() => void handleBuy()}
                disabled={purchasing}
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-amber-200 hover:bg-amber-100 disabled:opacity-50 text-zinc-950 font-bold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {purchasing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Blokzincirde Onaylanıyor...</span>
                  </>
                ) : (
                  <>
                    <Coins className="w-4 h-4" />
                    <span>{priceSol} SOL ile Pro Aç (+50 Puan)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {chainNote && (
          <div className="rounded-lg bg-teal-500/12 border border-teal-400/25 p-3 flex items-start gap-2 text-xs text-teal-200">
            <ShieldCheck className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
            <span>{chainNote}</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-lg bg-red-500/12 border border-red-500/30 p-3 flex items-start gap-2 text-xs text-red-200"
          >
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
      </div>
    </section>
  );
}
