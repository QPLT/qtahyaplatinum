// Qtahya Platinum Gayrimenkul ana site verisi.
// Yalnız kullanıcının kendi metni, katalog ya da kullanıcının onayladığı bilgiler yazılır.
// tur: proje | villa | daire | ticari | arsa
// gorsel: img/p/<ad>.jpg (yoksa boş bırakılır, kart yazıyla gösterilir)
// link: [etiket, adres]  ·  video: ileride eklenecek mp4 ya da Instagram adresleri
window.FIRMA = {
  ad: "Qtahya Platinum Gayrimenkul",
  whatsapp: "905393002407",
  telefon: "0539 300 24 07",
  instagram: "kutahyaemlakciniz",
  adres: "Gaybi Efendi Mah. Gaybi Efendi Cad. No: 39, Merkez / Kütahya",
  yetki: "4300268",
  sahibinden: "https://qtahyaplatinumgayrimenkul.sahibinden.com",
  google: "https://g.page/r/CdNZ11ne0RtmEBM/review",
  portfoy: 140, // Sahibinden mağazasındaki toplam ilan sayısı
};

window.PROJELER = [
  { id: "pera", fon: true, ad: "Metropol Pera", tur: "proje", yer: "Yıldırım Beyazıt Mah.", gorsel: "pera",
    etiket: "İskân alındı · hemen teslim",
    slogan: "İşte doğru adres.",
    ozet: "İstanbul–Antalya yolu üzerinde, çevre yoluna sıfır prestijli konumda; iskânı alınmış, yaşamın başladığı binada satılık ve kiralık full eşyalı 1+1 ve 2+0 daireler. Teta Mühendislik yapımı.",
    madde: [
      "1+1 ve 2+0, 49,5–65,5 m²; tüm daireler hazır, hemen teslim",
      "Her gün 38.000 araç geçişinin merkezinde, çevre yoluna sıfır konum",
      "Full eşyalı daireler: ankastre set ve beyaz eşyalar, özel tasarım iç mimari",
      "Isıcamlı giyotin balkon, yerden ısıtma",
      "Kira getirisi: 1+1 aylık 30.000 TL, 2+0 aylık 35.000 TL",
      "Daireleri plan üzerinde, 3B turla ve gerçek fotoğraflarla inceleyin"
    ],
    video: "video/pera.mp4", poster: "img/pera/poster.jpg",
    galeri: ["bina","gece","salon","mutfak","salon2","banyo","yatak","dolap","balkon"].map(x => "img/pera/" + x + ".jpg"),
    link: [
      ["3B binayı gezin", "https://pera.qtahyaplatinum.com/#bina"],
      ["Sahibinden: satılık", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-kutahya-nin-en-iyisi-metropol-pera-satista-1324244191/detay"],
      ["Sahibinden: kiralık daire", "https://www.sahibinden.com/ilan/emlak-konut-kiralik-qtahya-platinum-perada-giyotin-camli-somineli-klimali-daire-1356835881/detay"],
      ["Sahibinden: kiralık daire 2", "https://www.sahibinden.com/ilan/emlak-konut-kiralik-qtahya-platinum-perada-giyotin-camli-somineli-klimali-kiralik-1335719166/detay"],
      ["Sahibinden: kiralık daire 3", "https://www.sahibinden.com/ilan/emlak-konut-kiralik-qtahya-platinum-perada-giyotin-camli-somineli-klimali-kiralik-1346956995/detay"],
      ["Sahibinden: kiralık 1+1 (daire ya da ofis)", "https://www.sahibinden.com/ilan/emlak-konut-kiralik-qtahya-platinum-cevre-yolunda-ister-daire-ister-ofis-1-plus1-1346975094/detay"]
    ], one: true },

  { id: "crystal", fon: true, ad: "Crystal Palace", tur: "villa", yer: "Hacıazizler", gorsel: "crystal",
    etiket: "12 villa · örnek villa hazır", slogan: "Anlatılmaz. Gezilir.",
    ozet: "İlk etapta 12 villa. Her villada ısıtmalı özel havuz ve bağımsız bahçe.",
    madde: ["515 m² arsa payı, 320 m² kapalı alan", "5 oda 2 salon, salonlardan biri açık konsept", "Isıtmalı özel havuz, geniş bağımsız bahçe", "Tam akıllı ev (perdeler dâhil), her odada klima", "Güneş enerjisi sistemi (GES)"], one: true ,
    video: "video/crystal.mp4", poster: "img/crystal/poster.jpg",
    galeri: ["villa","cephe","havuz","salon","mutfak","ic","banyo2","manzara"].map(x => "img/crystal/" + x + ".jpg") },

  { id: "alberello", ad: "Alberello Prime", tur: "villa", yer: "Hacıazizler", gorsel: "alberello", one: true,
    etiket: "Çok yakında satışta · 12 villa",
    slogan: "Sadece 12 aileye özel.",
    ozet: "Kütahya Hacıazizler'de yalnızca 12 villadan oluşan, özel olarak tasarlanmış yepyeni bir yaşam alanı. Çok yakında satışta; bu projeyi ilk görenlerden olmak için yerinizi şimdiden ayırtın.",
    madde: [
      "Her villaya özel peyzajlı bahçe",
      "Çift mutfak",
      "LED aydınlatmalı kemerli giriş kapısı, ışıklı merdivenler",
      "Panoramik pencereli geniş salon, gizli LED tavan aydınlatmaları",
      "Cam korkuluklu, manzaralı geniş teras",
      "Anlaşmalı bankamızla 5 milyon TL'ye varan kredi imkânı, %1,99 faiz oranıyla",
      "İlk görmek isteyenlere özel tanıtım günü; tanıtım gününe ücretsiz VIP transfer ile sizi biz götürüyoruz"
    ],
    video: "video/alberello.mp4", poster: "img/alberello/poster.jpg",
    galeri: ["dis","kapi","bahce","mutfak","salon","ic","teras"].map(x => "img/alberello/" + x + ".jpg") },


  { id: "sera", ad: "Sera Palas", tur: "proje", yer: "Sera AVM'nin yanı", gorsel: "sera",
    etiket: "2 blok · 40 konut · 2+1",
    ozet: "Sera AVM'ye yürüme mesafesinde, havuzlu ve gölet çevreli butik site. Tüm daireler 2+1.",
    madde: ["Net 110 m² / brüt 140 m²", "Ayrı mutfak, kış bahçesi, iki balkon, ebeveyn banyosu", "Açık havuz ve pool bar, gölet çevresinde kafe terası", "Pilates ve fitness salonu, spor sahası, çocuk parkı", "Her blokta konuk evi"], video: "video/sera.mp4", poster: "img/sera/poster.jpg",
    galeri: ["kus","cephe","havuz","yuruyus","bar","salon","yemek","yatak","ic","banyo"].map(x => "img/sera/" + x + ".jpg"), link: [["Sahibinden: Sera Palas 2+1", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-sera-palas-2-plus1-ultra-luks-daireler-1347077846/detay"]], one: true },

  { id: "fortis", fon: true, ad: "Dumankaya Fortis", tur: "proje", yer: "Sporkent", gorsel: "fortis",
    etiket: "8 blok · yaşam başladı",
    ozet: "2+1, 3+1 ve 4+1 daireler; kat ve cephe seçenekleri. Bazı bloklarda yaşam başladı, örnek daire gezilebilir.",
    madde: ["Kapalı yüzme havuzu, spor salonu, kafeterya, mescit", "2 adet misafir konaklama dairesi, siteye ait depolama alanı", "Basketbol ve futbol sahası, kapalı çocuk oyun alanı, kamelya", "Yerden ısıtma, ısıtmalı balkon, LED/spot aydınlatma", "Dresuar, portmanto, kahve köşesi", "Özel tasarım duvar kâğıtları, kaliteli malzeme ve üst düzey işçilik"],
    video: "video/fortis.mp4", poster: "img/fortis/poster.jpg",
    galeri: ["hava","hava2","koridor","salon","mutfak","kahve","banyo","dus","dolap","tablo"].map(x => "img/fortis/" + x + ".jpg"),
    link: [["Sahibinden: Fortis 4+1 daire", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-dumankaya-fortis-projesinde-4-plus1-daire-1346303571/detay"], ["Sahibinden: Sporkent'in gözdesi Fortis", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-sporkentin-gozdesi-dumankaya-fortis-1329828451/detay"], ["Sahibinden: Fortis fırsat daire", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-sporkentin-gozdesi-dumankaya-fortis-firsat-daire-1356340403/detay"]] },

  { id: "vitrin", ad: "Vitrin 7", tur: "daire", yer: "Sporkent", gorsel: "vitrin",
    etiket: "G Blok · 3+1",
    slogan: "Her adres bir hikâye. En özeli sizin olsun.",
    ozet: "Sporkent'te, A'dan G'ye 7 bloktan oluşan Vitrin 7 projesinde portföyümüzde G Blok'ta bir adet 3+1 daire var.",
    madde: [
      "7 blok (A–G) yerleşimli proje",
      "Ödeme kolaylığı için bize ulaşın"
    ],
    video: "video/vitrin.mp4", poster: "img/vitrin/poster.jpg",
    galeri: ["cephe","aksam","gunduz","bahce","gece"].map(x => "img/vitrin/" + x + ".jpg") },


  { id: "asmali", fon: true, ad: "TETA Asmalı", tur: "proje", yer: "Sporkent", gorsel: "asmali",
    etiket: "3+1 · Teta Mühendislik",
    ozet: "Teta Mühendislik imzalı, şahsi otoparklı 3+1 daireler.",
    madde: ["Şahsi otopark", "Giyinme odası ve ebeveyn banyosu", "Lake kapılar, LED aydınlatma"],
    video: "video/asmali.mp4", poster: "img/asmali/poster.jpg",
    galeri: ["on","aksam","cephe","cephe2","drone","salon","salon2","yemek","mutfak","yatak","banyo"].map(x => "img/asmali/" + x + ".jpg"),
    link: [["Sahibinden: Sporkent'te Asmalı 3+1", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-sporkentte-ozel-proje-asmali-3-plus1-daire-1341337622/detay"]] },

  { id: "lavista", ad: "Lavista Park", tur: "proje", yer: "Sporkent", gorsel: "lavista",
    etiket: "Bilgi için arayın", slogan: "Gördüğünüz kalite, yaşayacağınız standart.",
    ozet: "Sporkent'te Lavista Park. Bazı projeler tamamlanır, bazıları iz bırakır. Daire seçenekleri için bize ulaşın.",
    madde: [
      "Site içinde çocuk parkı ve kamelyalı oturma alanı",
      "Geniş pencereli, aydınlık salon ve odalar; parke zemin",
      "Modern mutfak, siyah çerçeveli duşakabinli banyolar",
      "Cam korkuluklu balkonlar"
    ],
    video: "video/lavista.mp4", poster: "img/lavista/poster.jpg",
    galeri: ["site","giris","park","kamelya","bina","mutfak","salon","balkon","oda","banyo","oda2","banyo2"].map(x => "img/lavista/" + x + ".jpg"),
    link: [["Sahibinden: Lavista Park'ta yaşam başlıyor", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-sporkent-te-la-vista-park-te-yasam-basliyor-1341869619/detay"]] },

  { id: "koru", ad: "Koru Elitpark", tur: "proje", yer: "Yunus Emre Mah. · Kent Ormanı yanı", gorsel: "koru", one: true,
    etiket: "İskân alındı · yaşam başladı",
    slogan: "Kent Ormanı'nın hemen dibinde.",
    ozet: "İskânı alınmış, kat mülkiyetli tapulu, yaşamın başladığı site. Eşsiz şehir ve doğa manzarası. 3+1 ve 4+1 daireler.",
    madde: [
      "Site içinde 70 m² kapalı havuz, bay-bayan spor salonu, çocuk parkı, peyzajlı bahçe ve kamelya",
      "Mutfakta kiler dolabı ve kahve köşesi; Siemens ankastre, Teka granit eviye ve davlumbaz, Grado Quartz çizilmez tezgâh",
      "Ebeveyn banyosunda VitrA asma klozet ve lavabo",
      "Multitek akıllı ev: kapıda alarm, doğal gaz sensörü, çevre kamera görüntüleme, doğal gaz, su ve elektriğe uzaktan müdahale"
    ],
    video: "video/koru.mp4", poster: "img/koru/poster.jpg",
    galeri: ["bina","orman","hava2","park","salon","mutfak","yemek","yatak","banyo","balkon"].map(x => "img/koru/" + x + ".jpg"),
    link: [
      ["3B siteyi gezin", "https://koruelitpark.qtahyaplatinum.com"],
      ["Sahibinden: Kent Ormanı yanında daire", "https://www.sahibinden.com/ilan/emlak-konut-satilik-kent-ormani-yaninda-sehir-manzarali-daire-essiz-manzara-1248835710/detay"],
      ["Sahibinden: Koru Elitpark", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-sehrin-gozdesi-koru-elitpark-yasam-basliyor-1295990594/detay"],
      ["Sahibinden: Hayallerinizdeki ev", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-hayallerinizdeki-ev-koru-elitpark-1295995231/detay"]
    ] },

  { id: "sabanli", ad: "Sabanlı Prestige", tur: "proje", yer: "Kütahya", gorsel: "sabanli",
    etiket: "Yeni proje · lansmana özel",
    ozet: "Yeni proje Sabanlı Prestige'de lansmana özel 2+1 ve 3+1 daire seçenekleri. Proje kaba sıva aşamasında; güncel durum için bize ulaşın.",
    madde: ["2+1 ve 3+1 daire seçenekleri", "Kaba sıva aşamasında", "Lansmana özel satış"],
    video: "video/sabanli.mp4", poster: "img/sabanli/poster.jpg",
    galeri: ["bina","cephe","mutfak","banyo","giris"].map(x => "img/sabanli/" + x + ".jpg"),
    link: [["Sahibinden: Sabanlı Prestige 3+1 daireler", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-sabanli-prestige-satilik-3-plus1-daireler-1335719117/detay"]] },

  { id: "towncenter", ad: "Town Center", tur: "proje", yer: "Valilik arkası", gorsel: "towncenter",
    etiket: "2+1 · konut ya da ofis",
    slogan: "Şehrin merkezinde, değerin merkezinde.",
    ozet: "Eski Hotaş Oteli'nin yerinde, Valilik'in hemen arkasında, Vazo'ya yakın. Satılık 2+1 daireler ve ofisler; konut ya da ofis olarak kullanılabilir.",
    madde: ["2+1, Amerikan ya da ayrı mutfak", "Yerden ısıtma", "Kapalı otopark", "Gizli LED aydınlatmalı tavanlar, parke zemin", "Pencerelerden şehir merkezi manzarası"],
    video: "video/towncenter.mp4", poster: "img/towncenter/poster.jpg",
    galeri: ["bina","cephe","giris","mutfak","oda","oda2","banyo","manzara","manzara2"].map(x => "img/towncenter/" + x + ".jpg"),
    link: [["Sahibinden: Town Center'da 2+1 daire ve ofisler", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-town-center-da-satilik-2-plus1-daire-ve-ofisler-1341337413/detay"]] },

  { id: "insula", ad: "Insula", tur: "proje", yer: "Meydan", gorsel: "insula",
    etiket: "Eşyalı 1+1", slogan: "Şehrin ruhuna yakışan ayrıcalık.",
    ozet: "Şehrin merkezinde, Insula'da 1+1 eşyalı daireler. Bilgi için bize ulaşın.",
    madde: [
      "1+1 eşyalı daireler",
      "Açık mutfak ve bar tezgâhlı yaşam alanı",
      "Duşakabinli banyo, çamaşır makinesi",
      "Raylı spot aydınlatma, özel tasarım duvar kaplamaları"
    ],
    video: "video/insula.mp4", poster: "img/insula/poster.jpg",
    galeri: ["bina","salon","salon2","mutfak","salon3","salon4","yatak","yatak2","banyo","banyo2","manzara"].map(x => "img/insula/" + x + ".jpg"),
    link: [["Sahibinden: Hisar manzaralı 1+1 konsept daire", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-hisar-manzarali-1-plus1konsept-daire-1337182212/detay"]] },

  { id: "altievler", ad: "Altı Evler", tur: "villa", yer: "Hacıazizler", gorsel: "altievler",
    etiket: "6 villa · 250 m² bahçe",
    ozet: "Doğayla iç içe, gelişmekte olan Hacıazizler bölgesinde altı villalık butik proje. Hem konforlu bir yaşam hem de yatırım açısından güçlü bir avantaj sunuyor.",
    madde: [
      "Her villada 250 m² yaşam alanı",
      "250 m² özel bahçe",
      "Kütahya merkezine 10 km",
      "Satış ve detaylı bilgi için bize ulaşın"
    ],
    video: "video/altievler.mp4", poster: "img/altievler/poster.jpg",
    galeri: ["aksam","cephe","hava"].map(x => "img/altievler/" + x + ".jpg"),
    link: [["Sahibinden: Hacıazizler'de site içi satılık villa", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-haciazizler-bolgesinde-siteici-satilik-villa-1346977363/detay"]] },

  // Portföy: tek daireler

  { id: "orduevi", ad: "Orduevi Karşısı 3+1", tur: "daire", yer: "Orduevi karşısı · Vazo'ya 2 dk", gorsel: "orduevi",
    etiket: "3+1 · geniş daire",
    ozet: "Orduevi'nin karşısında, Vazo'ya 2 dakika mesafede geniş 3+1 daire. Bilgi için bize ulaşın.",
    madde: [
      "Geniş salon ve ayrı yemek alanı",
      "Cam balkon ve şehir manzarası",
      "Modern mutfak, iki banyo",
      "Spot ve gizli LED aydınlatmalı tavanlar"
    ],
    video: "video/orduevi.mp4", poster: "img/orduevi/poster.jpg",
    galeri: ["bina","salon","yemek","oturma","giris","mutfak2","koridor","yatak","cocuk","yatak2","banyo","banyo2","manzara"].map(x => "img/orduevi/" + x + ".jpg"),
    link: [["Sahibinden: Vazo'ya 2 dk geniş 3+1", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-vazoya-2-dk-mesafede-genis-3-plus1-daire-1343024789/detay"]] },

  { id: "bolcek1", ad: "Bölcek 3+1 daireler", tur: "daire", yer: "Bölcek Mahallesi", gorsel: "bolcek1",
    etiket: "Sıfır · ultra lüks 3+1",
    slogan: "Ayrıcalık her detayda.",
    ozet: "Bölcek Mahallesi'nde ultra lüks, sıfır 3+1 daireler. Tenzile Erdoğan İlk ve Ortaokulu'nun hemen yanında; çocuklu aileler için avantajlı konum. En geç 1 ay içinde anahtar teslim planlanmaktadır.",
    madde: [
      "3+1 geniş ve ferah yaşam alanları",
      "Yerden ısıtma sistemi",
      "Her daireye ait şahsi kapalı garaj",
      "Farklı kat ve cephe seçenekleri",
      "Mutfakta çift taraflı dolap sistemi",
      "Salonda LED tavan aydınlatması",
      "Mutfak, salon ve yatak odasında özel duvar kâğıdı uygulaması",
      "Modern banyo, üst düzey işçilik ve estetik detaylar"
    ],
    video: "video/bolcek1.mp4", poster: "img/bolcek1/poster.jpg",
    galeri: ["salon","mutfak","yatak","banyo","giris","manzara"].map(x => "img/bolcek1/" + x + ".jpg"),
    link: [["Sahibinden: Bölcek'te sıfır 3+1 arakat", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-bolcekte-sifir-3-plus1-arakat-daire-1355601408/detay"]] },

{ id: "bolcek6", ad: "Bölcek 6+1 daire", tur: "daire", yer: "Bölcek", gorsel: "bolcek6",
    etiket: "6+1 · bakımlı ve lüks",
    slogan: "Lüks bir tercih değil, standarttır.",
    ozet: "Lokasyonun en bakımlı ve lüks 6+1 dairesi. İç merdivenli, cam balkonlu ve teraslı geniş yaşam alanı.",
    video: "video/bolcek6.mp4", poster: "img/bolcek6/poster.jpg",
    galeri: ["salon","mutfak","balkon","merdiven","yatak","teras","salon2","dis"].map(x => "img/bolcek6/" + x + ".jpg"),
    link: [["Sahibinden ilanı", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-lokasyonun-en-bakimli-ve-luks-6-plus1-dairesi-1346976668/detay"]] },

  { id: "toki", ad: "TOKİ 3+1 lüks modern daireler", tur: "daire", yer: "TOKİ bölgesi", gorsel: "toki",
    etiket: "3+1 · net 136 m²",
    slogan: "Lüks · modern · geniş.",
    ozet: "TOKİ'nin en iyi lokasyonlarından birinde, net 136 m² geniş yaşam alanlı 3+1 daireler. Projede 2+1 daire seçenekleri de mevcut.",
    madde: [
      "2 adet geniş balkon, mutfak balkonu kapalı cam",
      "LED çizgi aydınlatmalı mutfak, Belenco tezgâh",
      "Geniş ve ferah salon, modern mimari",
      "Ebeveyn banyolu; NG Seramik ve Artema banyolar",
      "Birinci kalite malzemeler: Artema batarya, Floorpan laminat parke, MDF mutfak ve mobilya, özel tasarım kapılar",
      "Radye temel sistemi, çift duvar uygulamasıyla ses yalıtımı",
      "Her daireye şahsi garaj",
      "Sera AVM ve yeni Adliye binasına çok yakın, Şehzadeler Parkı'na yakın mesafede"
    ],
    video: "video/toki.mp4", poster: "img/toki/poster.jpg",
    galeri: ["cephe","bina","salon","mutfak","yatak","manzara"].map(x => "img/toki/" + x + ".jpg"),
    link: [["Sahibinden: TOKİ 3+1 lüks modern", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-toki-nin-en-iyi-konumu-3-plus1-luks-modern-daireler-1355604904/detay"]] },

  { id: "icon", ad: "Icon 1+1 yatırımlık eşyalı daire", tur: "daire", yer: "Fuatpaşa Mah. · Şehir Hastanesi'ne 5 dk", gorsel: "icon",
    etiket: "1+1 · eşyalı · krediye uygun",
    slogan: "Oturuma hazır.",
    ozet: "Icon projesinde, Şehir Hastanesi'ne 5 dakika mesafede yatırımlık, eşyalı 1+1 daire. Tüm eşyalar sıfır; projede sınırlı sayıda 1+1 seçeneği kaldı.",
    madde: [
      "Net 40 m², brüt 52 m²; 4 katlı binanın 2. katı",
      "Sıfır bina, asansör, kapalı otopark",
      "Komple yerden ısıtma",
      "LED aydınlatmalı salon, tüm eşyalar sıfır",
      "Açık Amerikan mutfak: ocak, davlumbaz, airfryer, kahve makinesi",
      "Siyah çerçeveli duşakabin, modern banyo",
      "Kapı ve dolaplarda özel tasarım, 1. sınıf işçilik",
      "Kira getirisi seçeneği: aylık 17.500–20.000 TL; krediye uygun"
    ],
    video: "video/icon.mp4", poster: "img/icon/poster.jpg",
    galeri: ["salon","salon2","mutfak","yatak","banyo","dus","giris"].map(x => "img/icon/" + x + ".jpg"),
    link: [["Sahibinden: Şehir Hastanesi'ne 5 dk 1+1 eşyalı", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-sehir-hast-5-dakika-mesafede-1-plus1-esyali-daire-1352760459/detay"], ["Sahibinden: Fuatpaşa Mah. Icon 1+1", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-fuatpasa-mah-proje-icon-1-plus1-ozel-daire-1352780023/detay"]] },

  { id: "icon2", ad: "Fuatpaşa 1+1 eşyasız daire", tur: "daire", yer: "Fuatpaşa Mah.", gorsel: "",
    etiket: "1+1 · eşyasız",
    ozet: "Fuatpaşa Mahallesi'nde, Icon projesinde eşyasız 1+1 daire. Ayrıntılar ve güncel fotoğraflar için ilana bakabilir ya da bize yazabilirsiniz.",
    link: [["Sahibinden: Fuatpaşa 1+1 eşyasız", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-fuat-pasa-mah.1-plus1-esyasiz-kacirilmayacak-daire-1352812574/detay"]] },

  { id: "qatro", ad: "Qatro Kafe üzeri arakat", tur: "daire", yer: "Şehir merkezi · Qatro Kafe üzeri", gorsel: "qatro",
    etiket: "Satılık arakat · 55 m² net",
    slogan: "Kütahya'nın tam kalbinde.",
    ozet: "Kütahya'nın tam kalbinde, kafeler sokağının girişinde, Qatro Kafe'nin üzerinde satılık arakat. Sıfır boya badana, hemen kullanıma hazır; ev ya da ofis olarak kullanılabilir.",
    madde: [
      "Net 55 m², 2 ayrı oda",
      "Mutfaklı yaşam alanı",
      "Duşakabinli banyo, geniş dolaplı oda",
      "Sıfır boya badana, hemen kullanıma hazır",
      "Konut ya da ofis olarak kullanıma uygun",
      "Pencereden şehir manzarası; kafeler sokağına yürüme mesafesinde"
    ],
    video: "video/qatro.mp4", poster: "img/qatro/poster.jpg",
    galeri: ["bina","sokak","manzara","salon","mutfak","oda","oda2","banyo","ofis"].map(x => "img/qatro/" + x + ".jpg"),
    link: [["Sahibinden: Şehrin merkezinde 1+1", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-sehrin-merkezinde-3-odali-1-plus1-luks-daire-1357022355/detay"]] },

  { id: "bolcek3", ad: "Elit Park 3+1 dubleks", tur: "daire", yer: "Bölcek · Elit Park", gorsel: "bolcek3",
    etiket: "Dubleks · 30 m² teras",
    slogan: "Premium yaşamın tüm ayrıcalıkları.",
    ozet: "Bölcek Elit Park'ta, 5 katlı binanın 4. ve 5. katında, yaklaşık 30 m² kapalı teraslı dubleks. Hemen taşınmaya hazır.",
    madde: [
      "Kapalı şahsi otopark, asansör",
      "Yerden ısıtma, akıllı ev",
      "Teka ankastre",
      "İç merdivenli iki katlı yaşam, cam balkon",
      "Gizli LED aydınlatmalı tavanlar, parke zemin"
    ],
    video: "video/bolcek3.mp4", poster: "img/bolcek3/poster.jpg",
    galeri: ["balkon","bina","salon","mutfak","mutfak2","merdiven","ust","oturma","yatak","banyo","teras"].map(x => "img/bolcek3/" + x + ".jpg"),
    link: [["Sahibinden: Bölcek Elit Park'ta satılık 3+1", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-bolcek-elitparkta-limitsiz-satilik-3-plus1-daire-1331060995/detay"], ["Sahibinden ilanı", "https://shbd.io/s/7VetERkA"]] },


  { id: "yb-esyali", ad: "Yıldırım Beyazıt sıfır daire", tur: "daire", yer: "Yıldırım Beyazıt Mah.", gorsel: "yb",
    etiket: "Sıfır daire",
    ozet: "Yıldırım Beyazıt Mahallesi'nde, trafik pistinin bir alt sokağında sıfır daire.",
    madde: [
      "Ankastre ocak ve fırınlı mutfak, ahşap tezgâh",
      "Gizli LED aydınlatmalı tavanlar, raylı spotlar",
      "Parke zemin, panel radyatörler",
      "Duşakabinli banyo, havlupan",
      "Girişte ışıklı vestiyer"
    ],
    video: "video/yb.mp4", poster: "img/yb/poster.jpg",
    galeri: ["salon","mutfak","mutfak2","vestiyer","banyo","dus","oda2","oda3","koridor"].map(x => "img/yb/" + x + ".jpg"),
    link: [["Sahibinden ilanı", "https://shbd.io/s/6ucHaq4R"]] },

  { id: "spbahce", ad: "Sporkent bahçeli 2+1", tur: "daire", yer: "Sporkent", gorsel: "spbahce",
    etiket: "2+1 · şahsi bahçeli",
    slogan: "Lüks bir tercih değil, standarttır.",
    ozet: "Sporkent'te şahsi bahçeli, ebeveyn banyolu 2+1 lüks daire.",
    madde: [
      "Şahsi bahçe, salondan doğrudan bahçeye çıkış",
      "Ebeveyn banyosu",
      "Modern mutfak, raylı spot aydınlatma",
      "Parke zemin, gizli LED aydınlatmalı tavanlar",
      "Girişte aynalı vestiyer"
    ],
    video: "video/spbahce.mp4", poster: "img/spbahce/poster.jpg",
    galeri: ["bina","bahce","bahcekapi","salon2","mutfak","vestiyer","oda","oda2","banyo","banyo2"].map(x => "img/spbahce/" + x + ".jpg"),
    link: [["Sahibinden: Şahsi bahçeli 2+1 lüks daire", "https://www.sahibinden.com/ilan/emlak-konut-satilik-qtahya-platinum-sahsi-bahceli-ebeveyn-banyolu-2-plus1-luks-daire-1341325812/detay"]] },

  // Ticari ve arsa


];
