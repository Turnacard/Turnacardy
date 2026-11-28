import type { Technique } from '../types';

export const DIFFICULTY_LABELS: Record<Technique['difficulty'], string> = {
  Başlangıç: 'Kolay',
  Orta: 'Orta',
  İleri: 'Zor',
};

export const DIFFICULTY_ORDER: Record<Technique['difficulty'], number> = {
  Başlangıç: 1,
  Orta: 2,
  İleri: 3,
};

export function getPointsRank(points: number): {
  title: string;
  nextThreshold: number | null;
} {
  if (points >= 1000) return { title: 'Grandmaster', nextThreshold: null };
  if (points >= 500) return { title: 'Sihir Ustası', nextThreshold: 1000 };
  if (points >= 200) return { title: 'Kart Kalfası', nextThreshold: 500 };
  return { title: 'Çırak', nextThreshold: 200 };
}

export const MECHANICS_GRIP_PRIMER = {
  title: 'Mekanik Tutuş (Mechanic’s Grip) Nedir?',
  summary:
    'Kart sihirbazlığına sıfırdan başlayan herkesin ilk öğrendiği temel deste tutuşudur. Desteyi sol elin (baskın olmayan el) avuç içinde güvenli, dengeli ve diğer parmakların gizli hareketler yapmasına izin verecek şekilde tutmayı sağlar.',
  points: [
    'Sol başparmak destenin sol uzun kenarının üstünde rahatça uzanır.',
    'İşaret parmağı destenin ön kısa kenarını hafifçe sarar; kartların öne kaymasını önler.',
    'Orta, yüzük ve serçe parmaklar sağ uzun kenarı tutar; serçe parmak gerektiğinde kart altına gizli boşluk (Break) açar.',
  ],
};

export const PRESET_TECHNIQUES: Technique[] = [
  // ========================
  // 3 ÜCRETSİZ TEKNİK (Kolay, Orta, Zor)
  // ========================
  {
    id: 'mechanics-grip',
    name: 'Mekanik Tutuş',
    title: 'Mekanik Tutuş (Mechanic’s Grip) Nasıl Yapılır?',
    summary:
      'Sıfırdan başlayanlar için tüm kart sihirbazlığı tekniklerinin temeli olan doğal, dengeli ve gizli hamlelere uygun deste tutuşu.',
    difficulty: 'Başlangıç',
    tier: 'free',
    steps: [
      {
        number: 1,
        title: 'Avuç İçi Yerleşimi',
        detail:
          'Desteyi baskın olmayan elinin (genellikle sol el) avuç içine çapraz değil, parmak köklerine paralel olacak şekilde yerleştir; avuç içinde hafif nefes payı bırak.',
        visualCue: 'Deste sol elin orta kısmında düz duruyor, avuç içi çok sıkılmamış.',
      },
      {
        number: 2,
        title: 'İşaret Parmağı Ön Kilidi',
        detail:
          'Sol işaret parmağını bükerek destenin sana uzak olan ön kısa kenarının önüne koy. Bu parmak kartların öne kaymasını engeller ve desteyi çerçeveler.',
        visualCue: 'İşaret parmağı destenin ön kısa kenarına hafifçe temas ediyor.',
      },
      {
        number: 3,
        title: 'Başparmak Sol Kenar Kontrolü',
        detail:
          'Sol başparmağını destenin sol uzun kenarı boyunca üst yüzeye doğru rahatça uzat; kartları dağıtırken veya hizalarken başparmak buradan yön verecektir.',
        visualCue: 'Başparmak üst kartın sol kenarında doğal açıyla dinleniyor.',
      },
      {
        number: 4,
        title: 'Üç Parmak Sağ Kenar Desteği',
        detail:
          'Orta, yüzük ve serçe parmaklarını destenin sağ uzun kenarına eşit aralıklarla yasla. Parmak uçların kartların kenarından sadece birkaç milimetre taşmalıdır.',
        visualCue: 'Orta, yüzük ve serçe parmaklar sağ uzun kenarı düzgünce sarıyor.',
      },
      {
        number: 5,
        title: 'Gevşeklik ve Bilek Açısı',
        detail:
          'Desteyi sıkmadan tut ki kartlar birbirine yapışmasın. Bileğini yere paralel veya çok hafif içe dönük tutarak tüm hareketlere hazır başlangıç duruşunu sabitle.',
        visualCue: 'Bilek düz, parmaklar rahat ve deste tek parça halinde dengede duruyor.',
      },
    ],
  },
  {
    id: 'double-lift',
    name: 'Double Lift',
    title: 'Double Lift Nasıl Yapılır?',
    summary:
      'Destenin en üstündeki iki kartı tek bir kartmış gibi doğal şekilde kaldırıp çevirme ve gizlice geri bırakma tekniği.',
    difficulty: 'Orta',
    tier: 'free',
    steps: [
      {
        number: 1,
        title: 'Mekanik Tutuş ve Pinky Break',
        detail:
          'Desteyi baskın olmayan elinde Mekanik Tutuşa (Mechanic’s Grip) al. Sağ başparmakla üstten iki kartı hafifçe yokla veya serçe parmak ucuyla iki kartın altında görünmez bir boşluk (Pinky Break) oluştur.',
        visualCue: 'Deste avuç içinde düz, serçe parmak ucu üstteki 2 kartın altında hafif kırık oluşturuyor.',
      },
      {
        number: 2,
        title: 'İki Kartı Tek Blokta Hizalama',
        detail:
          'Kaldırmadan önce başparmak ve orta parmağınla üstteki iki kartın kenarlarını desteye nazikçe bastırarak sıfır taşma olacak şekilde hizala; tek kart kalınlığı illüzyonu burada başlar.',
        visualCue: 'Üstteki iki kartın kenarları tamamen bitişik, arada boşluk veya kayma görünmüyor.',
      },
      {
        number: 3,
        title: 'Çift Kartı Sağdan Kavrama',
        detail:
          'Sağ elinin başparmağını alt kenara, orta ve yüzük parmaklarını üst sağ köşeye yerleştir. İki kartı destenin üzerinden yukarı değil, hafifçe sağa ve yatay yay çizerek tek parça gibi kaldır.',
        visualCue: 'Sağ el üst 2 kartı köşelerden tutmuş, iki kart ayrılmadan tek bir blok halinde kalkıyor.',
      },
      {
        number: 4,
        title: 'Doğal Çevirme ve Gösterme',
        detail:
          'Kartı izleyiciye göstermek için kitabın sayfasını çevirir gibi destenin sol kenarını destek alarak yüzü yukarı çevir. Parmaklarını sıkmadan gevşek tut ki iki kart arasında aralık açılmasın.',
        visualCue: 'Çift kart destenin üstüne yüzü dönük yatırılmış ve kenarları hala tek kart gibi hizalı.',
      },
      {
        number: 5,
        title: 'İz Bırakmadan Geri Bırakma',
        detail:
          'Kartı tekrar yüzü aşağı çevirirken destenin sol kenarına yasla, iki kartı aynı hizada bırak ve en üstteki tek kartı sanki gösterdiğin kartmış gibi masaya veya seyirciye uzat.',
        visualCue: 'Kartlar desteye sıfır taşma ile geri oturmuş, üst tek kart doğal biçimde ileri sürülmeye hazır.',
      },
    ],
  },
  {
    id: 'classic-pass',
    name: 'Classic Pass',
    title: 'Classic Pass Nasıl Yapılır?',
    summary:
      'İki elin görünmez bir koordinasyonuyla destenin alt ve üst yarısının yerini sessizce değiştiren zor seviye kart kontrolü.',
    difficulty: 'İleri',
    tier: 'free',
    steps: [
      {
        number: 1,
        title: 'Derin Pinky Break Kurulumu',
        detail:
          'Desteyi Mekanik Tutuşa al ve kesme noktasında serçe parmağın iç kısmını iki paket arasına normalden biraz daha derin yerleştir.',
        visualCue: 'Sol el Mekanik Tutuşta, serçe parmak iki yarıyı net şekilde ayırıyor.',
      },
      {
        number: 2,
        title: 'Sağ El Örtü Kavraması',
        detail:
          'Sağ elini destenin üzerine tamamen kapatacak şekilde yerleştir; başparmak arka sol köşeyi, orta ve yüzük parmaklar ön sağ köşeyi tutsun.',
        visualCue: 'Sağ el üst paketi bütünüyle örtüyor, ön açı tamamen kapalı.',
      },
      {
        number: 3,
        title: 'Alt Paketi Yana Çekme',
        detail:
          'Sol serçe ve yüzük parmaklarını hafifçe açarak üst paketi sol avuç içine doğru aşağı çevirirken sağ el alt paketi dikey olarak yukarı kaldırır.',
        visualCue: 'İki paket sağ elin gölgesinde çarpışmadan birbirinin yanından geçiyor.',
      },
      {
        number: 4,
        title: 'Sessiz Kapanış ve Değişim',
        detail:
          'Alt paket üste geçip üst paket sol avuca oturduğunda parmakları sıkmadan ses çıkarmadan birleştir.',
        visualCue: 'Üst ve alt paket yer değiştirmiş, deste tek blok halinde kapanmış.',
      },
      {
        number: 5,
        title: 'Doğal Düzeltme ve Tempo',
        detail:
          'Hamle bittikten sonra sağ elinle destenin kenarlarını hafifçe okşayarak düzelt; hareketi tek bir nefes anında ve bakış yönlendirmesiyle tamamla.',
        visualCue: 'Deste dört kenardan tamamen hizalı ve doğal tutuşa dönmüş.',
      },
    ],
  },

  // ========================
  // 3 SOLANA ÜCRETLİ TEKNİK (Kolay, Orta, Zor)
  // ========================
  {
    id: 'charlier-cut',
    name: 'Charlier Cut',
    title: 'Charlier Cut (Tek El Kesme) Nasıl Yapılır?',
    summary:
      'Tek elle desteyi ikiye bölüp alt paketi başparmak yardımıyla üste geçiren görsel ve akıcı tek el kesme tekniği.',
    difficulty: 'Başlangıç',
    tier: 'paid',
    priceSol: 0.01,
    steps: [
      {
        number: 1,
        title: 'Yüksek Tek El Tutuşu',
        detail:
          'Desteyi sol elinin parmak uçlarına yakın, normal Mekanik Tutuştan biraz daha yüksekte tut; avuç içi altında paketlerin dönebileceği bir boşluk oluşsun.',
        visualCue: 'Deste parmak uçlarına yakın yükselmiş, avuç içinde rahat dönme boşluğu var.',
      },
      {
        number: 2,
        title: 'Alt Paketi Serbest Bırakma',
        detail:
          'Başparmağın baskısını hafifçe azaltarak destenin alt yarısının yerçekimiyle avuç içine düşmesine izin ver; üst yarı başparmak ile parmaklar arasında sabit kalsın.',
        visualCue: 'Deste iki net pakete ayrılmış, alt paket avuç içine yaslanmış.',
      },
      {
        number: 3,
        title: 'İşaret Parmağı İtişi',
        detail:
          'Sol işaret parmağını alt paketin altına yerleştir ve alt paketin dış kenarını yukarı, başparmağın hizasına doğru nazikçe it.',
        visualCue: 'İşaret parmağı alt paketi yukarı kaldırırken iki paket üçgen açı oluşturuyor.',
      },
      {
        number: 4,
        title: 'Paketlerin Geçiş Anı',
        detail:
          'Alt paketin üst kenarı üst paketin yanından kurtulduğu anda başparmağını hafifçe gevşeterek üst paketin alta kaymasını sağla.',
        visualCue: 'Üstteki eski paket aşağı kayıyor, itilen paket üst konuma geçiyor.',
      },
      {
        number: 5,
        title: 'Tek Elde Hizalama',
        detail:
          'İşaret parmağını çekip orta, yüzük ve serçe parmaklarla iki paketi tek blok halinde kapat; dört kenarı başparmakla hafifçe düzelt.',
        visualCue: 'Deste tek elde düzgünce kapanmış ve tam hizaya oturmuş.',
      },
    ],
  },
  {
    id: 'elmsley-count',
    name: 'Elmsley Count',
    title: 'Elmsley Count (Hayalet Sayım) Nasıl Yapılır?',
    summary:
      'Eldeki 4 kartı dört kart gibi sayarken üçüncü kartı görünmez biçimde gizleyen klasik ve en çok kullanılan paket numarası sayımı.',
    difficulty: 'Orta',
    tier: 'paid',
    priceSol: 0.025,
    steps: [
      {
        number: 1,
        title: 'Üç Parmak Köşe Tutuşu',
        detail:
          'Dört kartı sol elinin başparmağı üstte, orta ve yüzük parmakları altta olacak şekilde kısa arka kenarından hafifçe tut.',
        visualCue: '4 kart sol el parmak uçlarında yatay ve tamamen hizalı duruyor.',
      },
      {
        number: 2,
        title: 'İlk Kartı Sağa Alma',
        detail:
          'Sağ başparmağınla en üstteki 1. kartı doğrudan sağ elin tutuşuna kaydırarak al ve "Bir" diye say.',
        visualCue: 'Üstteki ilk kart sağ ele geçmiş, kalan 3 kart sol elde hizalı.',
      },
      {
        number: 3,
        title: 'Çift Bloğu İtme ve Takas',
        detail:
          'Sol başparmak ile ortadaki iki kartı tek bir blok halinde sağa it. Sağ parmaklar bu bloğu alırken alttaki ilk kartı sol el parmaklarının altına gizlice geri bırak.',
        visualCue: 'İki kartlık blok sağa geçerken alt kart sol ele geri alınıyor.',
      },
      {
        number: 4,
        title: 'Üçüncü Kartı Üstten Çekme',
        detail:
          'Sağ eldeki bloğun üstüne sol başparmağınla kalan kartı aynı ritimde çekerek "Üç" sayımını bozmadan tamamla.',
        visualCue: 'Kartlar aynı tempoda sağ elde üst üste biniyor, kenar kayması yok.',
      },
      {
        number: 5,
        title: 'Son Kartı Üste Yerleştirme',
        detail:
          'Sol elde kalan son kartı da ritmi hiç değiştirmeden en üste koyarak "Dört" say; tüm kartlar eşit görünmelidir.',
        visualCue: 'Tüm paket tek elde toplanmış ve 4 kart ritmi eşit tamamlanmış.',
      },
    ],
  },
  {
    id: 'erdnase-color-change',
    name: 'Erdnase Color Change',
    title: 'Erdnase Color Change Nasıl Yapılır?',
    summary:
      'Avuç içi destenin üzerinden sürtünerek geçerken en üstteki kartı izleyici gözü önünde anında başka bir karta dönüştürme tekniği.',
    difficulty: 'İleri',
    tier: 'paid',
    priceSol: 0.05,
    steps: [
      {
        number: 1,
        title: 'Açık Yüzlü Mekanik Tutuş',
        detail:
          'Desteyi sol elde yüzü yukarı bakacak şekilde Mekanik Tutuşta tut; üstteki iki kart tam hizalı ve ön açı seyirciye temiz görünür olsun.',
        visualCue: 'Deste yüzü yukarı açık, dört kenar kusursuz hizalanmış duruyor.',
      },
      {
        number: 2,
        title: 'Sağ Avuç Örtüsü ve İleri Kaydırma',
        detail:
          'Sağ elini parmaklar bitişik şekilde destenin üzerine düz kapat ve avuç içi tabanıyla (etli kısım) üst kartı ileriye, yaklaşık 2 cm öne kaydır.',
        visualCue: 'Sağ el desteyi tamamen örtüyor, üst kart öne doğru hafifçe sürülüyor.',
      },
      {
        number: 3,
        title: 'İkinci Kartı Avuç Altında Tutma',
        detail:
          'Öne ittiğin kartın açığa çıkardığı ikinci kartı sağ avuç içi hafifçe kavrayarak sabit tutarken, sol elinle alttaki desteyi biraz geri çek.',
        visualCue: 'Sağ avuç yeni kartı örterken alt deste kısa anlığına geriye ayrılıyor.',
      },
      {
        number: 4,
        title: 'Öne Sürülen Kartı Alta Alma',
        detail:
          'Sol elin parmaklarıyla öne çıkmış olan eski kartı alttan çekip sağdaki gizli yeni kartın altına kaydırmaya başla.',
        visualCue: 'Sağ el tek akıcı ileri-geri hareketi koruyor, yan kenarlar kapalı.',
      },
      {
        number: 5,
        title: 'Dönüşüm Anı ve Temiz Açılış',
        detail:
          'Sağ elin geri çekilirken yeni kartı tam destenin üzerine oturt ve parmakları nazikçe kenarlardan çekerek değişmiş kartı seyirciye sergile.',
        visualCue: 'Yeni kart destenin üstünde sıfır taşmayla duruyor, eller rahat ve açık.',
      },
    ],
  },
];
