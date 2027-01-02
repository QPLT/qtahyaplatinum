// Q Satış Belgeleri ayarları. Ortak kod uygulama.js'te; burada yalnız satışa özel alanlar ve metinler var.
(function () {
  "use strict";
  var EH = ["Evet", "Hayır"], OTO = "Boş bırakın; otomatik hesaplanır.";
  var TASINMAZ = ["tasinmaz_il_ilce_mahalle", "tasinmaz_adres", "nitelik", "metrekare", "kat_bilgisi", "yapi_yasi", "ozellikler", "eklentiler", "kullanim_durumu", "kiraci_bilgisi", "aidat_tutari", "aidat_borcu", "takyidat"];
  function oran(v) { v = String(v || "").replace(",", ".").replace(/[^\d.]/g, ""); return v ? parseFloat(v) : 0; }
  window.QAYAR = {
    baslik: "Q Satış Belgeleri", anahtar: "qsat1", ofisAnahtar: "qsat-ofis", vergiNo: true,
    belgeler: [["yetki", "Satış yetki sözleşmesi"], ["gosterme", "Yer gösterme belgesi"], ["kapora", "Kapora protokolü"], ["teslim", "Teslim tutanağı"]],
    para: /^(ilan_fiyati|satis_bedeli|kapora|kalan_bedel|kredi_tutari|hizmet_bedeli_(satici|alici|toplam)|cayma_bedeli|(teslim_)?aidat_tutari|gosterim_\d_fiyat)$/,
    varsayilan: { hizmet_bedeli_orani_satici: "2", hizmet_bedeli_orani_alici: "2" },
    // Bağlantıya yalnız bunlar konur: kimlik, IBAN ve karşı tarafın bilgisi konmaz.
    baglanti: ["tasinmaz_il_ilce_mahalle", "tasinmaz_adres", "nitelik", "ilan_fiyati"],
    secenek: {
      aile_konutu: EH, satici_ticari: EH, hizmet_ortakligi_izni: EH, ilan_izni: EH, foto_izni: EH, video_izni: EH, uc_b_tur_izni: EH, dron_izni: EH,
      pankart_izni: EH, adres_gizleme: EH, anahtar_teslim: EH, kredi_sarti: EH, noter_vaadi: EH, teslim_kullanim_durumu: ["Boş", "Kiracılı"], satici_medeni_hal: ["Evli", "Bekâr"],
      yetki_turu: ["Münhasır", "Münhasır olmayan"], gosterme_sekli: ["Yerinde", "Elektronik"], kapora_niteligi: ["Bağlanma parası", "Cayma parası"],
      kullanim_durumu: ["Boş", "Malik oturuyor", "Kiracılı"], kalan_odeme_sekli: ["Güvenli Ödeme Sistemi", "Banka havalesi", "Konut kredisi ve banka havalesi"],
      doner_sermaye_kim: ["Alıcı", "Satıcı", "Alıcı ve Satıcı (yarı yarıya)"]
    },
    tur: function (k) {
      if (k === "yetki_baslangic" || k === "yetki_bitis") return "date";
      if (/^gosterim_\d_saat$/.test(k)) return "time";
      if (/^(ozellikler|konum_bilgisi|(protokol_)?takyidat|hisse_durumu|satici_goturdugu|teslim_belgeler|yetki_ozel_sartlar|kdv_durumu)$/.test(k)) return "uzun";
    },
    etiket: {},
    // Belgeye girmez; ofiste taraflar kabul edince özel şartlara eklenir.
    istek: [
      { k: "satici_ozel_istek", grup: "S7", grupAd: "Ofis doldurur", etiket: "Satıcının özel madde isteği", musteri: "Sözleşmeye eklenmesini istediğiniz özel madde", belge: ["yetki", "kapora"] },
      { k: "alici_ozel_istek", grup: "S7", grupAd: "Ofis doldurur", etiket: "Alıcının özel madde isteği", musteri: "Sözleşmeye eklenmesini istediğiniz özel madde", belge: ["kapora"] }
    ],
    ipucu: {
      ilan_fiyati_yazi: OTO, satis_bedeli_yazi: OTO, kapora_yazi: OTO, kalan_bedel: OTO, hizmet_bedeli_toplam_oran: OTO,
      hizmet_bedeli_satici: "Boş bırakın; orandan hesaplanır.", hizmet_bedeli_alici: "Boş bırakın; orandan hesaplanır.", hizmet_bedeli_toplam: OTO,
      hizmet_bedeli_orani_satici: "Yalnız sayı, örnek: 2. Satıcı ve alıcı toplamı en fazla 4.", hizmet_bedeli_orani_alici: "Yalnız sayı, örnek: 2. Satıcı ve alıcı toplamı en fazla 4.",
      hisse_durumu: "Tek malikse “Tek malik” yazın.", satici_es_ad: "Evliyseniz doldurun.", satici_es_tc: "Evliyseniz doldurun.",
      aile_konutu: "Ailenizle oturduğunuz ev ise “Evet”. Satışta eşin imzası gerekir.", takyidat: "Bilmiyorsanız boş bırakın; ofiste tapu kaydından bakılır.",
      kiraci_bilgisi: "Yalnız kiracılıysa doldurun.", gosterim_1_adres: "Boş bırakırsanız 1. satıra yetki sözleşmesindeki taşınmaz yazılır.",
      satici_iban_sahibi: "Boş bırakırsanız satıcının adı yazılır.", ozel_sartlar: "Boş bırakırsanız “Yoktur” yazılır.", yetki_ozel_sartlar: "Boş bırakırsanız “Yoktur” yazılır.", gosteren_ad: "Boş bırakırsanız sorumlu danışman yazılır.", kapora_niteligi: "Cayma parası: alıcı cayarsa kapora satıcıda kalır, satıcı cayarsa iki katını öder. Protokol noterde yapılmadığı için mahkemede geçerli sayılmayabilir.",
      yetki_turu: "Münhasır: süre içinde yalnız Qtahya Platinum satar."
    },
    zorunlu: { satici_ad: 1, satici_tc: 1, satici_telefon: 1, satici_adres: 1, satici_medeni_hal: 1, aile_konutu: 1, tasinmaz_il_ilce_mahalle: 1, tasinmaz_adres: 1, nitelik: 1, kullanim_durumu: 1,
      ilan_izni: 1, foto_izni: 1, video_izni: 1, uc_b_tur_izni: 1, alici_ad: 1, alici_tc: 1, alici_telefon: 1, alici_adres: 1, kredi_sarti: 1 },
    turet: function (o) {
      var r = {}, d = o.d, b = o.sayi(d("satis_bedeli")), k = o.sayi(d("kapora")), f = o.sayi(d("ilan_fiyati"));
      var os = oran(d("hizmet_bedeli_orani_satici")), oa = oran(d("hizmet_bedeli_orani_alici"));
      function koy(a, v) { if (v && !d(a)) r[a] = v; }
      koy("ilan_fiyati_yazi", f && o.yazi(f)); koy("satis_bedeli_yazi", b && o.yazi(b)); koy("kapora_yazi", k && o.yazi(k));
      koy("kalan_bedel", b && k && b > k && o.tl(b - k));
      koy("hizmet_bedeli_toplam_oran", (os || oa) && o.tl(os + oa));
      var ts = o.sayi(d("hizmet_bedeli_satici")) || b * os / 100, ta = o.sayi(d("hizmet_bedeli_alici")) || b * oa / 100;
      koy("hizmet_bedeli_satici", ts && o.tl(ts)); koy("hizmet_bedeli_alici", ta && o.tl(ta)); koy("hizmet_bedeli_toplam", (ts || ta) && o.tl(ts + ta));
      if (d("kredi_sarti") === "Hayır") ["kredi_tutari", "kredi_banka", "kredi_son_tarih"].forEach(function (x) { koy(x, "—"); });
      if (d("noter_vaadi") === "Hayır") koy("noter_vaadi_tarihi", "—");
      if (d("yetki_turu") === "Münhasır olmayan") koy("cayma_bedeli", "—");
      if (d("anahtar_teslim") === "Hayır") koy("anahtar_adet", "—");
      if (d("satici_ad") && !d("satici_vekil_ad")) ["satici_vekil_ad", "satici_vekil_tc", "vekaletname_bilgi"].forEach(function (x) { koy(x, "yok"); });
      if (d("satici_medeni_hal") === "Bekâr") ["satici_es_ad", "satici_es_tc"].forEach(function (x) { koy(x, "—"); });
      koy("ozel_sartlar", "Yoktur"); koy("yetki_ozel_sartlar", "Yoktur");
      koy("satici_iban_sahibi", d("satici_ad")); koy("gosteren_ad", d("danisman_ad"));
      if (!d("gosterim_1_adres") && d("tasinmaz_adres")) {
        koy("gosterim_1_adres", [d("tasinmaz_il_ilce_mahalle"), d("tasinmaz_adres")].filter(Boolean).join(" · "));
        koy("gosterim_1_ada", d("ada")); koy("gosterim_1_parsel", d("parsel")); koy("gosterim_1_bb", d("bagimsiz_bolum")); koy("gosterim_1_nitelik", d("nitelik"));
        koy("gosterim_1_fiyat", f && o.tl(f));
      }
      return r;
    },
    // Ofiste belge açılmadan önce: kanuna aykırıysa durdurur, kritik alan boşsa uyarır.
    kontrol: function (belge, o) {
      var d = o.d, os = oran(d("hizmet_bedeli_orani_satici")), oa = oran(d("hizmet_bedeli_orani_alici")), b = o.sayi(d("satis_bedeli")), k = o.sayi(d("kapora"));
      if (belge !== "teslim" && os + oa > 4) return { dur: "Satıcı ve alıcı hizmet bedeli oranlarının toplamı %" + String(os + oa).replace(".", ",") + ". Yönetmelik md. 20'ye göre toplam en fazla %4 + KDV olabilir." };
      if (belge === "kapora" && b && o.sayi(d("hizmet_bedeli_satici")) + o.sayi(d("hizmet_bedeli_alici")) > b * 0.04) return { dur: "Yazılan hizmet bedeli tutarları satış bedelinin %4'ünü aşıyor (Yönetmelik md. 20)." };
      if (belge === "kapora" && b && k >= b) return { dur: "Kapora satış bedelinden küçük olmalı." };
      var G = {
        yetki: { satici_ad: "Satıcı adı", tasinmaz_adres: "Taşınmaz adresi", yetki_turu: "Yetki türü", yetki_baslangic: "Yetki başlangıcı", yetki_bitis: "Yetki bitişi", ilan_fiyati: "İlan fiyatı", hizmet_bedeli_orani_satici: "Satıcı hizmet bedeli oranı", hizmet_bedeli_orani_alici: "Alıcı hizmet bedeli oranı" },
        gosterme: { alici_ad: "Alıcı adı", gosterme_tarihi: "Gösterim tarihi", hizmet_bedeli_orani_alici: "Alıcı hizmet bedeli oranı" },
        kapora: { satici_ad: "Satıcı adı", alici_ad: "Alıcı adı", satis_bedeli: "Satış bedeli", kapora: "Kapora", kapora_niteligi: "Kaporanın niteliği", tapu_devir_tarihi: "Tapu devir tarihi", iade_suresi: "Kapora iade süresi", kredi_sarti: "Kredi şartı", satici_iban: "Satıcı IBAN" },
        teslim: { satici_ad: "Satıcı adı", alici_ad: "Alıcı adı", gercek_teslim_tarihi: "Teslim tarihi" }
      }[belge];
      var u = Object.keys(G).filter(function (x) { return !d(x); }).map(function (x) { return G[x]; });
      if (belge === "gosterme" && !d("gosterim_1_adres") && !d("tasinmaz_adres")) u.push("Gösterilen taşınmaz");
      if (belge === "gosterme" && d("yetki_bitis") && d("gosterme_tarihi") > d("yetki_bitis")) u.push("Dikkat: gösterim tarihinde yetki sözleşmesinin süresi dolmuş görünüyor");
      if (belge === "kapora" && d("yetki_bitis") && d("tapu_devir_tarihi") > d("yetki_bitis")) u.push("Dikkat: yetki sözleşmesi tapu gününden önce bitiyor; yazılı olarak uzatın");
      if (belge === "kapora" && d("satici_ticari") === "Evet") u.push("Dikkat: satıcı müteahhit veya şirket. Projeden ya da ön ödemeli satışta bu protokolü avukat görüşü olmadan kullanmayın");
      if (belge === "yetki" && d("yetki_turu") === "Münhasır" && !d("cayma_bedeli")) u.push("Cayma bedeli");
      return { uyar: u };
    },
    roller: {
      satici: {
        dugme: "Evimi satmak istiyorum", baglantiAd: "Satıcıya", baslik: "Q Satış Yetki Sözleşmesi", belge: "yetki", adAlani: "satici_ad",
        giris: "Evinizi satışa çıkarmak için birkaç bilgiye ihtiyacımız var. Formu <b>yaklaşık 5 dakikada</b> doldurabilirsiniz.",
        maddeler: ["Kendi bilgileriniz", "Satılacak taşınmaz", "İlan ve çekim izinleriniz", "Fiyat, süre ve ıslak imzalar ofisimizde tamamlanır"],
        amac: "yalnızca satış yetki sözleşmesinin kurulması ve yürütülmesi amacıyla", ucuncu: "Eşinizin bilgilerini girmeden önce ona haber verin.",
        mesaj: "satış yetki sözleşmesi ön bilgilerimi doldurdum.", bitis: "Satış yolculuğunuzun ilk adımı bitti.",
        getir: ["Kimliğiniz", "Tapu fotokopisi", "Ailenizle oturduğunuz ev ise eşiniz de kimliğiyle", "Vekâletle geliyorsanız vekâletnamenin aslı"],
        not: "Sözleşme ofisimizde birlikte okunur; fiyat, yetki süresi ve hizmet bedeli orada kararlaştırılır, ıslak imza ile tamamlanır.",
        adimlar: [
          { id: "bilgi", ad: "Satıcı bilgileri", alt: "Sözleşmede adınıza yazılacak bilgiler.", k: ["satici_ad", "satici_tc", "satici_adres", "satici_telefon", "satici_eposta", "satici_medeni_hal", "satici_es_ad", "satici_es_tc", "aile_konutu", "hisse_durumu"] },
          { id: "tasinmaz", ad: "Satılacak taşınmaz", alt: "Bildiklerinizi yazın; kalanını tapu kaydından biz tamamlarız.", k: TASINMAZ },
          { id: "izin", ad: "İlan ve çekim izinleri", alt: "Yalnız “Evet” dediğiniz kanalları kullanırız.", k: ["ilan_izni", "foto_izni", "video_izni", "uc_b_tur_izni", "dron_izni", "pankart_izni", "adres_gizleme", "anahtar_teslim", "gosterim_saatleri", "satici_ozel_istek"] }
        ]
      },
      alici: {
        dugme: "Ev satın almak istiyorum", baglantiAd: "Alıcıya", baslik: "Q Satış · Alıcı Bilgileri", belge: "gosterme", adAlani: "alici_ad",
        giris: "Yer gösterme belgenizi ve satış protokolünüzü hazırlamak için birkaç bilgiye ihtiyacımız var. Formu <b>yaklaşık 3 dakikada</b> doldurabilirsiniz.",
        maddeler: ["Kendi bilgileriniz", "Kredi kullanıp kullanmayacağınız", "Islak imzalar ofisimizde tamamlanır"],
        amac: "yalnızca yer gösterme belgesi ve satış ön protokolünün hazırlanması ve yürütülmesi amacıyla", ucuncu: "Başka birinin bilgisini girmeden önce ona haber verin.",
        mesaj: "satın alma ön bilgilerimi doldurdum.", bitis: "Ev yolculuğunuzun ilk adımı bitti.",
        getir: ["Kimliğiniz", "Kredi kullanacaksanız bankanızla yaptığınız ön görüşmenin bilgisi", "Vekâletle geliyorsanız vekâletnamenin aslı"],
        not: "Belgeler ofisimizde birlikte okunur ve ıslak imza ile tamamlanır. Taşınmaz gösterimi ücretsizdir.",
        adimlar: [
          { id: "bilgi", ad: "Alıcı bilgileri", alt: "Belgelerde adınıza yazılacak bilgiler.", k: ["alici_ad", "alici_tc", "alici_adres", "alici_telefon", "alici_eposta", "alici_uyruk"] },
          { id: "plan", ad: "Satın alma planı", alt: "Protokole doğru şartları yazabilmemiz için.", k: ["kredi_sarti", "kredi_banka", "alici_paylar", "alici_refakatci", "alici_ozel_istek"] }
        ]
      }
    }
  };
})();
