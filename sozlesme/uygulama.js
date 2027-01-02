// Q Kira Sözleşmesi · müşteri ön bilgi formu ve ofis modu.
// Bilgiler yalnızca bu cihazda (localStorage) tutulur; site bir sunucuya göndermez. Müşteri isterse onaylayıp WhatsApp ile kendisi yollar.
(function () {
  "use strict";
  var S = window.QSABLON, Q = window.QAYAR || {}, WA = "905393002407";
  var $ = function (s, k) { return (k || document).querySelector(s); };
  var ekran = $("#ekran"), cubuk = $("#cubukIc"), belge = $("#belge");
  var OFIS = /(^|[#&])ofis\b/.test(location.hash);
  var MKEY = Q.anahtar || "qsoz1", ANAHTAR = OFIS ? (Q.ofisAnahtar || "qsoz-ofis") : MKEY;
  var ROL = (/[#&]r=(\w+)/.exec(location.hash) || [])[1] || "";
  if (!Q.roller || !Q.roller[ROL]) ROL = "";

  // --- Alanlar ---------------------------------------------------------
  var MUSTERI_GRUP = { A2: 1, A3: 1 };
  var MUSTERI_EK = { kisi_sayisi: 1, oturacak_kisiler: 1, evcil_hayvan: 1 };
  var MUSTERI_HARIC = { kefil_azami_tutar: 1 };
  // Ofisin müşteri bağlantısına koyabileceği, kimlik ve banka bilgisi içermeyen alanlar.
  var BAGLANTI_GRUP = { A4: 1, A5: 1, A6: 1, A7: 1 };
  var BAGLANTI_HARIC = { iban: 1, iban_sahibi: 1, depozito_hesap: 1 };
  var BAGLANTI_EK = { sozlesme_no: 1, sozlesme_tarihi: 1 };
  var ZORUNLU = { kiraci_ad: 1, kiraci_tc: 1, kiraci_telefon: 1, kiraci_adres: 1, kiraci_es_ad: 1, kiraci_baska_konut: 1,
    kefil_ad: 1, kefil_tc: 1, kefil_telefon: 1, kefil_adres: 1, kefil_es_ad: 1, kisi_sayisi: 1, oturacak_kisiler: 1, evcil_hayvan: 1 };
  var ETIKET = { sozlesme_no: "Sözleşme no", sozlesme_tarihi: "Sözleşme düzenleme tarihi", teslim_tarihi: "Kiralananın teslim tarihi (teslim tutanağına göre)",
    senet_sayisi: "Kira bedeline karşılık senet sayısı", senet_tutari: "Her senedin tutarı (TL)",
    kiraci_es_ad: "Medeni durum / eşinizin adı soyadı", kefil_es_ad: "Kefilin medeni durumu / eşinin adı soyadı" };
  var IPUCU = { kiraci_es_ad: "Bekârsanız “Bekâr” yazmanız yeterli.", kefil_es_ad: "Kefil bekârsa “Bekâr” yazın.",
    kiraci_es_tc: "Evliyseniz doldurun.", kefil_es_tc: "Kefil evliyse doldurun.",
    kiraci_baska_konut: "Kanuni bir soru: aynı belediye sınırında size ya da eşinize ait oturulabilir konut var mı?",
    kisi_sayisi: "Siz dâhil toplam kişi sayısı. Örnek: 3", oturacak_kisiler: "Örnek: Ali Yılmaz (ben), Ayşe Yılmaz (eşim), Elif Yılmaz (kızım)", evcil_hayvan: "Yoksa “Yok” yazın; varsa türü ve sayısı." };
  var GRUPAD = {};
  var SECENEK = Q.secenek || { kiraci_baska_konut: ["Hayır", "Evet"] };
  if (Q.zorunlu) ZORUNLU = Q.zorunlu;
  if (Q.etiket) ETIKET = Q.etiket;
  if (Q.ipucu) IPUCU = Q.ipucu;

  // Özel madde istekleri: müşteri yalnız ister. Belgeye girmez; ofiste taraflar kabul edince özel şartlara eklenir.
  var ISTEK = Q.istek || [
    { k: "kiraci_ozel_istek", grup: "A6", grupAd: "Kullanım", etiket: "Kiracının özel madde isteği", musteri: "Sözleşmeye eklenmesini istediğiniz özel madde" },
    { k: "kiraya_veren_ozel_istek", grup: "A6", grupAd: "Kullanım", etiket: "Mal sahibinin özel madde isteği" }
  ];
  var ISTEK_IPUCU = "İstediğiniz özel bir şart varsa yazın. İki taraf da kabul ederse ve kanuna uygunsa sözleşmeye eklenir.";
  var istekK = {}; ISTEK.forEach(function (x) { istekK[x.k] = x; BAGLANTI_HARIC[x.k] = 1; if (!Q.roller && x.musteri) MUSTERI_EK[x.k] = 1; });

  var alanlar = S.alanlar.concat(ISTEK).map(function (f) {
    var e = ETIKET[f.k] || f.etiket.replace(/\s*\((ofisle|imza bölümüne)[^)]*\)/g, "").replace(/\s*\(rakamla\)/, "");
    if (f.k === "senet_tutari" || f.k === "senet_sayisi") e = ETIKET[f.k];
    if (f.musteri && !OFIS) e = f.musteri;
    return { k: f.k, grup: f.grup, grupAd: GRUPAD[f.grup] || f.grupAd, belge: f.belge || [], etiket: e, ornek: f.ornek, ipucu: istekK[f.k] ? (OFIS ? "" : ISTEK_IPUCU) : IPUCU[f.k] || "" };
  });
  var alanK = {}; alanlar.forEach(function (f) { alanK[f.k] = f; });
  function musteriMi(f) { if (Q.roller) return ROL && Q.roller[ROL].adimlar.some(function (a) { return a.k.indexOf(f.k) >= 0; }); return (MUSTERI_GRUP[f.grup] && !MUSTERI_HARIC[f.k]) || MUSTERI_EK[f.k]; }
  function baglantiMi(k) { if (Q.baglanti) return Q.baglanti.indexOf(k) >= 0; var f = alanK[k]; return f && ((BAGLANTI_GRUP[f.grup] && !BAGLANTI_HARIC[k]) || BAGLANTI_EK[k]); }

  // --- Veri ------------------------------------------------------------
  var V = {};
  try { V = JSON.parse(localStorage.getItem(ANAHTAR) || "{}"); } catch (e) { V = {}; }
  var HAZIR = {}; // ofisin bağlantıyla gönderdiği daire bilgileri (müşteri değiştiremez)
  (function () {
    var m = location.hash.match(/[#&]d=([A-Za-z0-9_-]+)/);
    if (!m) return;
    try {
      var b = atob(m[1].replace(/-/g, "+").replace(/_/g, "/"));
      var o = JSON.parse(decodeURIComponent(escape(b)));
      Object.keys(o).forEach(function (k) { if (baglantiMi(k)) HAZIR[k] = String(o[k]); });
    } catch (e) {}
  })();
  if (Q.roller && !ROL && Q.roller[V._rol]) ROL = V._rol;
  function kaydet() { try { localStorage.setItem(ANAHTAR, JSON.stringify(V)); } catch (e) {} }
  // Ofiste hiç dokunulmamış alana hazır değer gelir; silinirse boş kalır.
  function deger(k) { return (HAZIR[k] != null ? HAZIR[k] : V[k] == null && OFIS && Q.varsayilan ? Q.varsayilan[k] : V[k]) || ""; }

  // --- Sayıyı yazıya çevir ----------------------------------------------
  function yazi(n) {
    n = Math.floor(n); if (!n) return "sıfır";
    var b = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"],
        o = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"],
        g = ["", "bin", "milyon", "milyar"], s = [], i = 0;
    while (n > 0) {
      var u = n % 1000, w = [];
      var y = Math.floor(u / 100), on = Math.floor(u % 100 / 10), bi = u % 10;
      if (y) { if (y > 1) w.push(b[y]); w.push("yüz"); }
      if (on) w.push(o[on]);
      if (bi && !(i === 1 && u === 1)) w.push(b[bi]);
      if (u && g[i]) w.push(g[i]);
      if (u) s.unshift(w.join(" "));
      n = Math.floor(n / 1000); i++;
    }
    return s.join(" ");
  }
  function sayi(v) { var x = String(v || "").replace(/\./g, "").replace(",", ".").replace(/[^\d.]/g, ""); return x ? parseFloat(x) : 0; }
  function tl(n) { return n.toLocaleString("tr-TR"); }
  function turet() {
    if (Q.turet) return Q.turet({ d: deger, sayi: sayi, yazi: yazi, tl: tl });
    var d = {};
    var ay = sayi(deger("aylik_kira")), dep = sayi(deger("depozito"));
    if (ay && !deger("kira_yazi")) d.kira_yazi = yazi(ay);
    if (ay && !deger("yillik_kira")) d.yillik_kira = tl(ay * 12);
    if (ay && sayi(deger("senet_sayisi")) && !deger("senet_tutari")) d.senet_tutari = tl(ay);
    if (dep && !deger("depozito_yazi")) d.depozito_yazi = yazi(dep);
    return d;
  }

  // --- Doğrulama -------------------------------------------------------
  function tcGecerli(t) {
    if (!/^[1-9]\d{10}$/.test(t)) return false;
    var a = t.split("").map(Number);
    var t10 = ((a[0] + a[2] + a[4] + a[6] + a[8]) * 7 - (a[1] + a[3] + a[5] + a[7])) % 10;
    if ((t10 + 10) % 10 !== a[9]) return false;
    return a.slice(0, 10).reduce(function (x, y) { return x + y; }, 0) % 10 === a[10];
  }
  function tur(k) {
    if (SECENEK[k]) return "evethayir";
    if (Q.tur && Q.tur(k)) return Q.tur(k);
    if (/_tc$/.test(k)) return "tc";
    if (/telefon$/.test(k)) return "tel";
    if (/eposta$/.test(k)) return "email";
    if (/tarih/.test(k) || /_odeme$/.test(k)) return "date";
    if (/_saati$/.test(k)) return "time";
    if (SECENEK[k]) return "evethayir";
    if (/adres|isyeri|ozel_sartlar|ozel_istek|demirbaslar|eklentiler|tapu_malik|kusurlar/.test(k)) return "uzun";
    return "metin";
  }
  function hataBul(k, v) {
    v = (v || "").trim();
    if (!v) return ZORUNLU[k] && !OFIS ? "Bu alan gerekli." : "";
    var t = tur(k);
    if (t === "tc" && Q.vergiNo && /^\d{10}$/.test(v)) return "";
    if (t === "tc" && !tcGecerli(v)) return "T.C. kimlik numarası 11 haneli ve geçerli olmalı.";
    if (t === "tel" && v.replace(/\D/g, "").length < 10) return "Telefon numarasını alan koduyla yazın.";
    if (t === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return "E-posta adresi geçerli görünmüyor.";
    return "";
  }

  // --- Görünüm yardımcıları ----------------------------------------------
  function el(tag, at, ic) {
    var e = document.createElement(tag);
    if (at) Object.keys(at).forEach(function (k) {
      if (k === "on") Object.keys(at.on).forEach(function (o) { e.addEventListener(o, at.on[o]); });
      else if (k === "text") e.textContent = at[k];
      else if (k === "html") e.innerHTML = at[k];
      else e.setAttribute(k, at[k]);
    });
    (ic || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function tarihGoster(v) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ""); return m ? m[3] + "." + m[2] + "." + m[1] : v; }
  function alanCiz(f) {
    var t = tur(f.k), v = deger(f.k), kilit = HAZIR[f.k] != null && !OFIS;
    var lab = el("label", { "class": "alan", "data-k": f.k }, [el("span", { text: f.etiket + (ZORUNLU[f.k] && !OFIS ? "" : (OFIS ? "" : " (isteğe bağlı)")) })]);
    var inp;
    if (t === "evethayir") {
      inp = el("div", { "class": "secim" }, SECENEK[f.k].map(function (s) {
        return el("button", { type: "button", "class": "btn sec" + (v === s ? " on" : ""), on: { click: function () {
          V[f.k] = s; kaydet(); [].forEach.call(inp.children, function (b) { b.classList.toggle("on", b.textContent === s); }); temizleHata(lab);
        } } }, [s]);
      }));
    } else {
      inp = el(t === "uzun" ? "textarea" : "input", { name: f.k, autocomplete: "off" });
      if (t === "tc") { inp.inputMode = "numeric"; inp.maxLength = 11; inp.pattern = "\\d*"; }
      else if (t === "tel") { inp.type = "tel"; inp.autocomplete = "tel"; }
      else if (t === "email") { inp.type = "email"; inp.autocomplete = "email"; }
      else if (t === "date") { inp.type = "date"; }
      else if (t === "time") { inp.type = "time"; }
      if (f.k === "kiraci_ad") inp.autocomplete = "name";
      var orn = (f.ornek || "").replace(/_+/g, "").replace(/TR$/, "").trim();
      if (!orn && OFIS && Q.roller) orn = turet()[f.k] || "";
      if (orn && t !== "date") inp.placeholder = orn;
      inp.value = v;
      if (kilit) inp.readOnly = true;
      inp.addEventListener("input", function () { V[f.k] = inp.value; kaydet(); temizleHata(lab); });
    }
    lab.appendChild(inp);
    if (f.ipucu) lab.appendChild(el("small", { text: f.ipucu }));
    if (OFIS && istekK[f.k]) return el("div", null, [lab, el("button", { type: "button", "class": "btn sade", style: "width:100%;margin:-4px 0 18px", on: { click: function () { istekEkle(f); } } }, ["Kabul edildi, özel şartlara ekle"])]);
    return lab;
  }
  function istekEkle(f) {
    var v = deger(f.k).trim().replace(/[.\s]+$/, ""), h = V._belge === "yetki" ? "yetki_ozel_sartlar" : "ozel_sartlar", o = (V[h] || "").trim().replace(/[.\s]+$/, "");
    if (/^yok(tur)?$/i.test(o)) o = "";
    if (!v) { alert("Önce isteği yazın."); return; }
    if (o.indexOf(v) >= 0) { alert("Bu istek özel şartlarda zaten var."); return; }
    if (!confirm("Bu istek özel şartlara eklenecek:\n\n" + v + "\n\nİki taraf da kabul etti mi? Kanuna uygun olduğunu kontrol ettiniz mi?")) return;
    V[h] = (o ? o + "; " : "") + v; kaydet(); ciz(); alert("Özel şartlara eklendi. Belgeyi açınca görünür, oradan düzeltebilirsiniz.");
  }
  function temizleHata(lab) { lab.classList.remove("hata"); var h = $("small.h", lab); if (h) h.remove(); }
  function denetle(liste) {
    var ilk = null;
    liste.forEach(function (f) {
      var lab = $('label[data-k="' + f.k + '"]', ekran); if (!lab) return;
      temizleHata(lab);
      var h = hataBul(f.k, deger(f.k));
      if (h) { lab.classList.add("hata"); lab.appendChild(el("small", { "class": "h", text: h })); ilk = ilk || lab; }
    });
    if (ilk) { ilk.scrollIntoView({ behavior: "smooth", block: "center" }); var i = $("input,textarea,button", ilk); if (i) i.focus({ preventScroll: true }); }
    return !ilk;
  }
  function ust(baslik, alt) {
    return el("header", { "class": "ust" }, [
      el("img", { src: "../img/logo.png", alt: "Qtahya Platinum Gayrimenkul", width: "1400", height: "775" }),
      el("h1", { text: baslik }), alt ? el("p", { "class": "alt", text: alt }) : null
    ]);
  }
  function butonlar(liste) {
    cubuk.innerHTML = "";
    $("#cubuk").hidden = !liste.length;
    liste.forEach(function (b) { cubuk.appendChild(el("button", { type: "button", "class": "btn " + (b.c || ""), on: { click: b.f } }, [b.t])); });
  }
  function ozetKart() {
    var k = ["tasinmaz_adres", "tasinmaz_il_ilce_mahalle", "nitelik", "baslangic_tarihi", "sure", "aylik_kira", "depozito"];
    var ad = { tasinmaz_adres: "Adres", tasinmaz_il_ilce_mahalle: "Mahalle", nitelik: "Daire", baslangic_tarihi: "Başlangıç", sure: "Süre", aylik_kira: "Aylık kira", depozito: "Depozito" };
    var satir = k.filter(function (x) { return HAZIR[x]; }).map(function (x) {
      var v = x === "baslangic_tarihi" ? tarihGoster(HAZIR[x]) : HAZIR[x];
      if (x === "aylik_kira" || x === "depozito") v += " TL";
      return el("div", null, [el("span", { text: ad[x] }), el("b", { text: v })]);
    });
    return satir.length ? el("div", { "class": "kart ozet" }, [el("p", { "class": "adimad", text: "KİRALAYACAĞINIZ DAİRE" })].concat(satir)) : null;
  }

  // --- Müşteri akışı -----------------------------------------------------
  var KIRA_ADIM = [
    { id: "hos" },
    { id: "kiraci", ad: "Kiracı bilgileri", alt: "Sözleşmede adınıza yazılacak bilgiler.", f: function (x) { return x.grup === "A2"; } },
    { id: "kefil", ad: "Müteselsil kefil", alt: "Kefilinizin bilgileri. Kefil, ofiste kefalet cümlesini kendi el yazısıyla yazar.", f: function (x) { return x.grup === "A3" && musteriMi(x); } },
    { id: "kullanim", ad: "Dairenin kullanımı", alt: "Evde kimlerin oturacağı, evcil hayvan bilgisi ve varsa özel isteğiniz.", f: function (x) { return MUSTERI_EK[x.k]; } },
    { id: "kontrol" },
    { id: "bitti" }
  ];
  var ADIMLAR, KON, BIT;
  function adimKur() {
    ADIMLAR = !Q.roller ? KIRA_ADIM : [{ id: "hos" }].concat(ROL ? Q.roller[ROL].adimlar.map(function (a) {
      return { id: a.id, ad: a.ad, alt: a.alt, f: function (x) { return a.k.indexOf(x.k) >= 0; } };
    }) : [], [{ id: "kontrol" }, { id: "bitti" }]);
    BIT = ADIMLAR.length - 1; KON = BIT - 1;
  }
  adimKur();
  var adim = 0;
  function ilerleme(i) {
    return el("div", { "class": "ilerleme", "aria-hidden": "true" }, ADIMLAR.slice(1, BIT).map(function (_, j) { var n = j + 1; return el("i", { "class": n <= i ? "on" : "" }); }));
  }
  function git(i) { adim = i; V._adim = i; kaydet(); ciz(); window.scrollTo(0, 0); }
  function ciz() {
    document.body.classList.remove("onizleme");
    ekran.innerHTML = "";
    if (OFIS) return ofisCiz();
    var A = ADIMLAR[adim];
    var R = Q.roller && ROL ? Q.roller[ROL] : null;
    if (A.id === "hos" && Q.roller && !ROL) {
      ekran.append(ust(Q.baslik, "Qtahya Platinum Gayrimenkul"), el("div", { "class": "kart" }, [
        el("p", { "class": "adimad", text: "SİZİ TANIYALIM" }), el("p", { text: "Hangi işlem için bilgi veriyorsunuz?" }),
        el("div", { "class": "bitti sutun", style: "display:flex;flex-direction:column;gap:12px;padding:8px 0 0" }, Object.keys(Q.roller).map(function (k) {
          return el("button", { type: "button", "class": "btn ikincil", on: { click: function () { ROL = V._rol = k; V._adim = 0; delete V._bitti; adimKur(); git(0); } } }, [Q.roller[k].dugme]);
        }))]));
      butonlar([]); return;
    }
    if (A.id === "hos") {
      ekran.append(ust(R ? R.baslik : "Q Kira Sözleşmesi", "Qtahya Platinum Gayrimenkul"));
      var oz = ozetKart(); if (oz) ekran.append(oz);
      ekran.append(el("div", { "class": "kart" }, [
        el("p", { html: R ? R.giris : "Kira sözleşmenizi hazırlamak için birkaç bilgiye ihtiyacımız var. Formu <b>yaklaşık 5 dakikada</b> doldurabilirsiniz." }),
        el("ul", { "class": "liste" }, (R ? R.maddeler : ["Kendi bilgileriniz ve kefilinizin bilgileri", "Evde oturacak kişiler", "Islak imzalar, senetler ve kimlik fotokopileri ofisimizde tamamlanır"]).map(function (x) { return el("li", { text: x }); }))
      ]));
      var kv = el("input", { type: "checkbox", id: "kvkk" }); kv.checked = !!V._kvkk;
      kv.addEventListener("change", function () { V._kvkk = kv.checked; kaydet(); });
      ekran.append(el("div", { "class": "kart kvkk" }, [
        el("p", { "class": "adimad", text: "KİŞİSEL VERİLERİNİZ" }),
        el("p", { text: "Veri sorumlusu QTAHYA PLATINUM GAYRİMENKUL'dür (Gaybi Efendi Mah. Gaybi Efendi Cad. No:39 Merkez/Kütahya). Bu formdaki bilgiler " + (R ? R.amac : "yalnızca kira sözleşmesinin kurulması ve yürütülmesi amacıyla") + " işlenir (KVKK md. 5/2-c)." }),
        el("p", { text: "Yazdıklarınız siz göndermedikçe yalnızca bu cihazda tutulur. Form bitince isterseniz ayrıca onay vererek WhatsApp ile gönderirsiniz ya da PDF olarak ofisimize getirirsiniz. " + (R ? R.ucuncu : "Kefilinizin bilgilerini girmeden önce ona haber verin.") + " KVKK md. 11'deki haklarınız için 0539 300 24 07." }),
        el("label", { "class": "onay", "for": "kvkk" }, [kv, el("span", { text: "Bilgilendirme metnini okudum. Bilgilerimin sözleşme amacıyla kullanılmasını kabul ediyorum." })])
      ]));
      butonlar([{ t: V._adim > 0 ? "Kaldığım yerden devam et" : "Başlayalım", f: function () {
        if (!kv.checked) { kv.focus(); kv.closest(".kart").scrollIntoView({ behavior: "smooth", block: "center" }); kv.parentNode.style.color = "#ff8a7a"; return; }
        git(V._adim > 0 && V._adim < BIT ? V._adim : 1);
      } }]);
      return;
    }
    if (A.f) {
      var liste = alanlar.filter(A.f);
      ekran.append(ilerleme(adim), el("p", { "class": "adimad", text: "ADIM " + adim + " / " + KON }), el("h2", { text: A.ad }), el("p", { "class": "alt", text: A.alt }));
      var kart = el("div", { "class": "kart" }); liste.forEach(function (f) { kart.append(alanCiz(f)); }); ekran.append(kart);
      butonlar([{ t: "Geri", c: "sade", f: function () { git(adim - 1); } }, { t: "Devam", f: function () { if (denetle(liste)) git(adim + 1); } }]);
      return;
    }
    if (A.id === "kontrol") {
      ekran.append(ilerleme(KON), el("p", { "class": "adimad", text: "ADIM " + KON + " / " + KON }), el("h2", { text: "Bilgilerinizi kontrol edin" }));
      ADIMLAR.filter(function (a) { return a.f; }).forEach(function (a, i) {
        var k = el("div", { "class": "kart ozet" }, [el("p", { "class": "adimad", text: a.ad.toUpperCase() })]);
        alanlar.filter(a.f).forEach(function (f) {
          var v = deger(f.k); if (!v) return;
          k.append(el("div", null, [el("span", { text: f.etiket }), el("b", { text: tur(f.k) === "date" ? tarihGoster(v) : v })]));
        });
        k.append(el("button", { type: "button", "class": "btn sade", style: "margin-top:10px;width:100%", on: { click: function () { git(i + 1); } } }, ["Düzenle"]));
        ekran.append(k);
      });
      butonlar([{ t: "Geri", c: "sade", f: function () { git(adim - 1); } }, { t: "Onayla ve bitir", f: function () {
        var eksik = alanlar.filter(musteriMi).filter(function (f) { return hataBul(f.k, deger(f.k)); });
        if (eksik.length) { var i = ADIMLAR.findIndex(function (a) { return a.f && a.f(eksik[0]); }); git(i); setTimeout(function () { denetle(alanlar.filter(ADIMLAR[i].f)); }, 50); return; }
        V._bitti = new Date().toISOString(); git(BIT);
      } }]);
      return;
    }
    // bitti
    butonlar([]);
    var mesaj = R ? "Merhaba, " + R.mesaj + " Ad soyad: " + deger(R.adAlani) + ". İmza için ofisinizden randevu almak istiyorum." : "Merhaba, Q Kira Sözleşmesi ön bilgilerimi doldurdum. Ad soyad: " + deger("kiraci_ad") +
      (deger("tasinmaz_adres") ? ". Daire: " + deger("tasinmaz_adres") : "") + ". İmza için ofisinizden randevu almak istiyorum.";
    ekran.append(el("section", { "class": "bitti" }, [
      el("img", { "class": "q", src: "../img/q.png", alt: "", width: "640", height: "620" }),
      deger(R ? R.adAlani : "kiraci_ad") ? el("p", { "class": "alt", style: "font-size:15px", text: "Sayın " + deger(R ? R.adAlani : "kiraci_ad") + "," }) : null,
      el("h1", { text: R ? R.bitis : "Sözleşmenizin ilk adımı bitti." }),
      el("p", { "class": "serif", style: "font-size:21px;color:var(--a);margin:6px 0 0", text: "Geri kalanı sizleri ofisimizde bekliyor." }),
      el("div", { "class": "kart", style: "text-align:left;margin-top:24px" }, [
        el("p", { "class": "adimad", text: "OFİSE GELİRKEN" }),
        el("ul", { "class": "liste" }, (R ? R.getir : ["Kimliğiniz (eşinizin de, evliyseniz)", "Kefiliniz kimliğiyle birlikte; kefil evliyse eşinin de imzası gerekir", "İlk ay kirası ve depozito için banka bilgileriniz"]).map(function (x) { return el("li", { text: x }); })),
        el("p", { "class": "not", text: R ? R.not : "Sözleşme ofisimizde birlikte okunur; senetler ve ıslak imzalar orada tamamlanır. Tahliye taahhütnamesi daireyi teslim aldıktan sonra ayrı bir günde imzalanır." })
      ]),
      gonderKart(R),
      el("div", { "class": "sutun" }, [
        el("a", { "class": "btn ikincil", href: "https://wa.me/" + WA + "?text=" + encodeURIComponent(mesaj), target: "_blank", rel: "noopener" }, ["Bilgi göndermeden randevu al"]),
        el("button", { type: "button", "class": "btn ikincil", on: { click: function () { onizle(R ? R.belge : "sozlesme"); } } }, [R ? "Belgemi görüntüle / PDF kaydet" : "Sözleşmemi görüntüle / PDF kaydet"]),
        el("button", { type: "button", "class": "btn sade", on: { click: function () { git(KON); } } }, ["Bilgilerimi düzelt"]),
        el("button", { type: "button", "class": "btn sade", on: { click: function () {
          if (confirm("Bu cihazdaki bilgileriniz silinsin mi?")) { localStorage.removeItem(ANAHTAR); V = {}; if (Q.roller) { ROL = /[#&]r=/.test(location.hash) ? ROL : ""; adimKur(); } git(0); }
        } } }, ["Bilgilerimi bu cihazdan sil"])
      ]),
      el("p", { "class": "not", html: "QTAHYA PLATINUM GAYRİMENKUL · Gaybi Efendi Mah. Gaybi Efendi Cad. No:39 Merkez/Kütahya<br>0539 300 24 07 · Yetki belgesi no 4300268" })
    ]));
  }

  // --- Müşteri bilgisinin WhatsApp mesajı -----------------------------------
  // Kimlik bilgisi web adresine konmaz: uygulama doğrudan açılır (whatsapp://), olmazsa metin kopyalanır.
  function formAdi(rol) { return "Q FORM · " + (rol ? { satici: "SATICI", alici: "ALICI" }[rol] : "KİRACI"); }
  // Kiracı ve kefilde aynı adlı alanlar var ("Ad soyad"); mesajda karışmasın.
  function mesajEtiket(f) { return istekK[f.k] ? istekK[f.k].etiket : (/^kefil_/.test(f.k) ? "Kefil · " : "") + f.etiket; }
  function rolAlanlari(rol) {
    return alanlar.filter(function (f) { return rol ? Q.roller[rol].adimlar.some(function (a) { return a.k.indexOf(f.k) >= 0; }) : musteriMi(f); });
  }
  function bilgiMesaji() {
    var s = [formAdi(ROL), "Merhaba, ön bilgilerim aşağıda. İmza için ofisinizden randevu almak istiyorum."];
    if (!Q.roller && deger("tasinmaz_adres")) s.push("Daire: " + deger("tasinmaz_adres"));
    s.push("");
    rolAlanlari(ROL).forEach(function (f) {
      var v = deger(f.k).trim().replace(/\s*\n\s*/g, ", "); if (!v) return;
      s.push("• " + mesajEtiket(f) + ": " + (tur(f.k) === "date" ? tarihGoster(v) : v));
    });
    s.push("", "Bu bilgileri sözleşmemin hazırlanması için WhatsApp ile göndermeyi kabul ettim.");
    return s.join("\n");
  }
  // Ofis: yapıştırılan mesajdan yalnız müşterinin doldurabildiği alanları okur; fiyat, komisyon gibi alanlar değişmez.
  function mesajOku(metin) {
    var roller = Q.roller ? Object.keys(Q.roller) : [""], rol = null;
    roller.forEach(function (r) { if (metin.indexOf(formAdi(r)) >= 0) rol = r; });
    if (rol === null) return null;
    var o = {}, liste = rolAlanlari(rol);
    metin.split(/\r?\n/).forEach(function (l) {
      l = l.replace(/^[\s•*-]+/, "");
      liste.forEach(function (f) {
        var bas = mesajEtiket(f) + ":"; if (l.indexOf(bas) !== 0) return;
        var v = l.slice(bas.length).trim(), m = tur(f.k) === "date" && /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(v);
        if (v) o[f.k] = m ? m[3] + "-" + m[2] + "-" + m[1] : v;
      });
    });
    return o;
  }
  function gonderKart(R) {
    var on = el("input", { type: "checkbox", id: "gonderOnay" }), durum = el("p", { "class": "not", role: "status" });
    var lab = el("label", { "class": "onay", "for": "gonderOnay" }, [on, el("span", { text: "Yukarıda doldurduğum bilgilerin, T.C. kimlik numaraları dâhil, WhatsApp üzerinden Qtahya Platinum'a gönderilmesini kabul ediyorum. " + (R ? "Bilgisini yazdığım başka biri varsa ona haber verdim." : "Kefilime ve bilgisini yazdığım diğer kişilere haber verdim.") })]);
    on.addEventListener("change", function () { if (on.checked) { lab.style.color = ""; durum.textContent = ""; } });
    function onayli() {
      if (on.checked) return true;
      lab.style.color = "#ff8a7a"; durum.textContent = "Göndermek için önce onay kutusunu işaretleyin."; on.focus(); return false;
    }
    return el("div", { "class": "kart", style: "text-align:left;margin-top:24px" }, [
      el("p", { "class": "adimad", text: "BİLGİLERİNİZİ OFİSE GÖNDERİN" }),
      el("p", { "class": "alt", text: "Siz gelmeden belgelerinizi hazırlayalım. WhatsApp açılınca mesajı kontrol edip “Gönder”e basın." }),
      lab,
      el("button", { type: "button", "class": "btn", style: "width:100%;margin-top:14px", on: { click: function () {
        if (!onayli()) return;
        durum.textContent = "WhatsApp açılınca “Gönder”e basın. Açılmadıysa aşağıdaki düğmeyi kullanın.";
        el("a", { href: "whatsapp://send?phone=" + WA + "&text=" + encodeURIComponent(bilgiMesaji()) }).click();
      } } }, ["Bilgilerimi ofise gönder"]),
      el("button", { type: "button", "class": "btn sade", style: "width:100%;margin-top:10px", on: { click: function () {
        if (!onayli()) return;
        var git = function () { durum.innerHTML = ""; durum.append("Metin kopyalandı. ", el("a", { href: "https://wa.me/" + WA, target: "_blank", rel: "noopener", style: "color:var(--a)" }, ["Ofisin WhatsApp sohbetini açın"]), ", yapıştırıp gönderin."); };
        var olmadi = function () { durum.textContent = "Metin kopyalanamadı. Belgenizi PDF olarak kaydedip gönderebilirsiniz."; };
        if (navigator.clipboard) navigator.clipboard.writeText(bilgiMesaji()).then(git, olmadi); else olmadi();
      } } }, ["WhatsApp açılmadı mı? Metni kopyala"]),
      durum
    ]);
  }

  // --- Ofis modu ---------------------------------------------------------
  function ofisCiz() {
    ekran.append(ust(Q.baslik || "Q Kira Sözleşmesi", "Ofis modu"));
    ekran.append(el("nav", { "class": "sekme" }, [el("a", { href: "index.html#ofis", "class": Q.roller ? "" : "on" }, ["Kiralık"]), el("a", { href: "satis.html#ofis", "class": Q.roller ? "on" : "" }, ["Satılık"])]));
    if (Q.belgeler) ekran.append(el("p", { "class": "grup-baslik", text: "Hangi belgeyi hazırlıyorsunuz?" }), el("div", { "class": "izgara" }, Q.belgeler.map(function (b) {
      return el("button", { type: "button", "class": "btn sec" + (V._belge === b[0] ? " on" : ""), on: { click: function () { V._belge = b[0]; kaydet(); ciz(); } } }, [b[1]]);
    })), el("p", { "class": "not", text: V._belge ? "Aşağıda yalnız bu belgede geçen bilgiler var. Bir belgede yazdığınız bilgi diğerlerine de geçer." : "Bir belge seçin; yalnız o belgenin bilgileri açılır." }));
    ekran.append(el("div", { "class": "ofis-bar", text: "Ofis modu: bilgiler yalnız bu bilgisayarda tutulur. Müşteri bağlantısına kimlik, IBAN ve depozito hesabı konmaz." }));
    var gruplar = [];
    var gorunen = !Q.belgeler ? alanlar : alanlar.filter(function (f) { return f.belge.indexOf(V._belge) >= 0; });
    if (Q.belgeler && !V._belge) { butonlar([]); return; }
    gorunen.forEach(function (f) { if (gruplar.indexOf(f.grup) < 0) gruplar.push(f.grup); });
    gruplar.sort().forEach(function (g) {
      var ilk = gorunen.filter(function (f) { return f.grup === g; });
      var kart = el("div", { "class": "kart" }); ilk.forEach(function (f) { kart.append(alanCiz(f)); });
      if (g === "A9") {
        ekran.append(el("details", { "class": "katla" }, [el("summary", { "class": "grup-baslik", text: g + " · " + ilk[0].grupAd }), kart]));
      } else ekran.append(el("p", { "class": "grup-baslik", text: g + " · " + ilk[0].grupAd }), kart);
    });
    var bag = el("input", { readonly: "readonly", placeholder: "Bağlantı burada görünür" });
    ekran.append(el("p", { "class": "grup-baslik", text: "Müşteri bağlantısı" }), el("div", { "class": "kart" }, [
      el("p", { "class": "alt", text: Q.roller ? "Kime göndereceğinizi seçin; bağlantı kopyalanır. Bağlantıya yalnız daire adresi, niteliği ve ilan fiyatı konur." : "Daire, kira ve süre bilgilerini doldurup bağlantıyı oluşturun; müşteri yalnız kendi ve kefil bilgilerini girer." }),
      el("div", { style: "display:flex;gap:10px;margin-top:12px" }, (Q.roller ? Object.keys(Q.roller) : [""]).map(function (rk) {
        return el("button", { type: "button", "class": "btn ikincil", on: { click: function () {
          var o = {}; alanlar.forEach(function (f) { if (baglantiMi(f.k) && V[f.k]) o[f.k] = V[f.k]; });
          var b = btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
          bag.value = location.href.split("#")[0] + "#" + (rk ? "r=" + rk + "&" : "") + "d=" + b; bag.select();
          if (navigator.clipboard) navigator.clipboard.writeText(bag.value).catch(function () {});
        } } }, [rk ? Q.roller[rk].baglantiAd : "Oluştur ve kopyala"]);
      })), el("div", { style: "margin-top:10px" }, [bag])
    ]));
    var gelen = el("textarea", { rows: "5", "aria-label": "Müşteriden gelen mesaj", placeholder: "Mesajı buraya yapıştırın", style: "width:100%;margin-top:10px" });
    ekran.append(el("p", { "class": "grup-baslik", text: "Müşteriden gelen bilgiler" }), el("div", { "class": "kart" }, [
      el("p", { "class": "alt", text: "WhatsApp'tan gelen “Q FORM” mesajının tamamını kopyalayıp buraya yapıştırın; alanlar kendiliğinden dolar." }),
      gelen,
      el("button", { type: "button", "class": "btn ikincil", style: "margin:10px 0 22px;width:100%", on: { click: function () {
        var o = mesajOku(gelen.value);
        if (!o) { alert(gelen.value.indexOf("Q FORM") >= 0 ? "Bu mesaj diğer forma ait. Üstteki Kiralık / Satılık sekmesinden doğru ekranı açın." : "Mesajda “Q FORM” başlığı bulunamadı. Mesajın tamamını kopyalayın."); return; }
        var k = Object.keys(o), fark = k.filter(function (x) { return V[x] && V[x] !== o[x]; });
        if (!k.length) { alert("Mesajda okunabilen bilgi bulunamadı."); return; }
        if (fark.length && !confirm("Şu alanlarda farklı bilgi var, üzerine yazılsın mı?\n• " + fark.map(function (x) { return alanK[x].etiket; }).join("\n• "))) return;
        k.forEach(function (x) { V[x] = o[x]; }); kaydet(); ciz(); alert(k.length + " alan dolduruldu. Kimlikle karşılaştırıp kontrol edin.");
      } } }, ["Mesajdaki bilgileri forma aktar"]),
      el("p", { "class": "alt", text: "Müşteri aynı cihazda doldurduysa bilgilerini buraya aktarabilirsiniz." }),
      el("button", { type: "button", "class": "btn sade", style: "margin-top:10px;width:100%", on: { click: function () {
        try { var m = JSON.parse(localStorage.getItem(MKEY) || "{}"); var n = 0;
          Object.keys(m).forEach(function (k) { if (alanK[k] && m[k]) { V[k] = m[k]; n++; } }); kaydet(); ciz(); alert(n + " alan aktarıldı."); } catch (e) {}
      } } }, ["Bu cihazdaki müşteri formunu aktar"])
    ]));
    var temizle = { t: "Temizle", c: "sade", f: function () { if (confirm("Ofis formundaki tüm bilgiler silinsin mi?")) { localStorage.removeItem(ANAHTAR); V = {}; ciz(); } } };
    if (Q.belgeler) { butonlar([{ t: "Belgeyi hazırla", f: function () { onizle(V._belge); } }, temizle]); return; }
    ekran.append(el("p", { "class": "grup-baslik", text: "Belgeleri yazdır" }), el("div", { "class": "kart" }, [
      el("div", { "class": "izgara" }, [
        ["sozlesme", "Kira sözleşmesi"], ["senet", "Senetler"], ["teslim", "Teslim tutanağı"], ["tahliye", "Tahliye taahhüdü"]
      ].map(function (b) { return el("button", { type: "button", "class": "btn ikincil", on: { click: function () { onizle(b[0]); } } }, [b[1]]); })),
      el("p", { "class": "not", text: "İmza sırası: sözleşme ve senetler aynı gün; teslim tutanağı teslim günü; tahliye taahhüdü teslimden sonraki bir günde, tarihleri kiracının el yazısıyla." })
    ]));
    butonlar([
      { t: "Sözleşme", c: "ikincil", f: function () { onizle("sozlesme"); } },
      { t: "Senetler", c: "ikincil", f: function () { onizle("senet"); } },
      temizle
    ]);
  }

  // --- Belge önizleme ve baskı ---------------------------------------------
  function kagit(html, ilk) {
    var k = el("article", { "class": "kagit" + (ilk ? "" : " ayrac") });
    k.append(el("div", { "class": "bas" }, [
      el("img", { src: "../img/logo.png", alt: "Qtahya Platinum Gayrimenkul" }),
      el("div", { html: "QTAHYA PLATINUM GAYRİMENKUL<br>Gaybi Efendi Mah. Gaybi Efendi Cad. No:39 Merkez/Kütahya<br>Yetki Belgesi No 4300268 · 0539 300 24 07" })
    ]));
    var g = el("div", { html: html }); k.append(g);
    k.append(el("p", { "class": "alt-not", text: "Bu belge QTAHYA PLATINUM GAYRİMENKUL aracılığıyla hazırlanmıştır; ofiste taraflarca birlikte okunup ıslak imza ile tamamlanır. İmzasız nüsha geçerli değildir." }));
    var t = turet();
    [].forEach.call(k.querySelectorAll(".f"), function (s) {
      var key = s.getAttribute("data-k"), v = deger(key) || t[key] || "";
      if (tur(key) === "date") v = tarihGoster(v);
      if ((Q.para || /^(aylik_kira|yillik_kira|depozito|senet_tutari|aidat_tutari|kefil_azami_tutar)$/).test(key) && /^\d{4,}$/.test(v)) v = tl(+v);
      if (v) { s.textContent = v; s.classList.remove("bos"); } else { s.textContent = ""; s.classList.add("bos"); }
    });
    return k;
  }
  // --- Senetler (sözleşme md. 8) ------------------------------------------
  var AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  function isoTarih(v) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ""); return m ? [+m[1], +m[2] - 1, +m[3]] : null; }
  function ayEkle(y, a, g, n) {
    var t = a + n, yy = y + Math.floor(t / 12), aa = ((t % 12) + 12) % 12;
    var son = new Date(yy, aa + 1, 0).getDate();
    return [yy, aa, Math.min(g, son)];
  }
  function iki(n) { return (n < 10 ? "0" : "") + n; }
  function senetBilgi() {
    var gerek = ["kiraya_veren_ad", "kiraci_ad", "kiraci_tc", "kiraci_adres", "tasinmaz_adres", "sozlesme_tarihi", "baslangic_tarihi", "senet_sayisi"];
    var eksik = gerek.filter(function (k) { return !deger(k); }).map(function (k) { return alanK[k] ? alanK[k].etiket : k; });
    var tutar = sayi(deger("senet_tutari")) || sayi(deger("aylik_kira"));
    if (!tutar) eksik.push("Her senedin tutarı veya aylık kira");
    var bas = isoTarih(deger("baslangic_tarihi")), duz = isoTarih(deger("sozlesme_tarihi"));
    var n = parseInt(deger("senet_sayisi"), 10);
    if (deger("senet_sayisi") && !(n > 0 && n <= 60)) eksik.push("Senet sayısı (1 ile 60 arası bir sayı)");
    return { eksik: eksik, tutar: tutar, bas: bas, duz: duz, n: n, gun: parseInt(deger("odeme_gunu"), 10) || (bas && bas[2]) };
  }
  function senetSayfalari() {
    var b = senetBilgi();
    if (b.eksik.length) { alert("Senetler eksik bilgiyle düzenlenmez (sözleşme md. 8.2). Eksik:\n• " + b.eksik.join("\n• ")); return null; }
    var tutarYazi = b.tutar.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    var yaziyla = yazi(b.tutar) + " Türk lirası" + (Math.round(b.tutar * 100) % 100 ? " " + yazi(Math.round(b.tutar * 100) % 100) + " kuruş" : "");
    var duzenleme = iki(b.duz[2]) + "." + iki(b.duz[1] + 1) + "." + b.duz[0];
    var sayfalar = [], sayfa;
    for (var i = 1; i <= b.n; i++) {
      if ((i - 1) % 3 === 0) { sayfa = el("article", { "class": "kagit senet-sayfa" + (i > 1 ? " ayrac" : "") }); sayfalar.push(sayfa); }
      var donem = ayEkle(b.bas[0], b.bas[1], b.bas[2], i), vade = ayEkle(b.bas[0], b.bas[1], b.gun, i);
      var vadeKisa = iki(vade[2]) + "." + iki(vade[1] + 1) + "." + vade[0];
      var s = el("section", { "class": "senet" }, [
        el("div", { "class": "sn-ust" }, [el("b", { text: "BONO" }), el("span", { text: "Emre muharrer senet" }), el("span", { "class": "sn-no", text: "Sıra no: " + i + " / " + b.n })]),
        el("div", { "class": "sn-kutular" }, [
          el("div", null, [el("small", { text: "Düzenleme yeri ve tarihi" }), el("b", { text: "Kütahya, " + duzenleme })]),
          el("div", null, [el("small", { text: "Vade" }), el("b", { text: vadeKisa })]),
          el("div", { "class": "sn-tutar" }, [el("small", { text: "Tutar" }), el("b", { text: "#" + tutarYazi + " TL#" })])
        ]),
        el("p", { html: "İşbu bononun vadesi olan <b>" + vade[2] + " " + AYLAR[vade[1]] + " " + vade[0] + "</b> tarihinde Sayın <b></b> veya emrine, yukarıda yazılı <b>#" + tutarYazi + "#</b> (yalnız <b>" + yaziyla + "</b>) tutarı kayıtsız şartsız ödeyeceğim. Ödeme yeri: <b>Kütahya</b>." }),
        el("p", { "class": "sn-bedel", text: "Bedeli: " + deger("tasinmaz_adres") + " adresindeki taşınmazın " + AYLAR[donem[1]] + " " + donem[0] + " dönemi kira bedeli karşılığıdır." }),
        el("div", { "class": "sn-alt" }, [
          el("div", null, [el("small", { text: "Düzenleyen (borçlu)" }), el("b", { text: deger("kiraci_ad") + " · T.C. " + deger("kiraci_tc") }), el("span", { text: deger("kiraci_adres") })]),
          el("div", { "class": "sn-imza" }, [el("small", { text: "İmza" })])
        ])
      ]);
      s.querySelector("p b:nth-of-type(2)").textContent = deger("kiraya_veren_ad");
      sayfa.append(s);
    }
    return sayfalar;
  }

  function onizle(hangi) {
    if (OFIS && Q.kontrol) {
      var u = Q.kontrol(hangi, { d: deger, sayi: sayi });
      if (u.dur) { alert(u.dur); return; }
      if (u.uyar.length && !confirm("Bu belgede eksik veya dikkat edilecek noktalar var:\n• " + u.uyar.join("\n• ") + "\n\nBelge yine de açılsın mı?")) return;
    }
    belge.innerHTML = "";
    if (Q.roller) belge.append(kagit(S[hangi], true));
    else if (hangi === "senet") { var ss = senetSayfalari(); if (!ss) return; ss.forEach(function (x) { belge.append(x); }); }
    else if (hangi === "tahliye") belge.append(kagit(S.tahliye, true));
    else if (hangi === "teslim") belge.append(kagit(S.teslim, true));
    else belge.append(kagit(S.sozlesme, true));
    var bar = el("div", { "class": "onizleme-bar" }, [
      el("button", { type: "button", "class": "btn sade", on: { click: function () { document.body.classList.remove("onizleme"); window.scrollTo(0, 0); } } }, ["Geri"]),
      el("button", { type: "button", "class": "btn", on: { click: function () { window.print(); } } }, ["Yazdır / PDF kaydet"])
    ]);
    belge.append(bar);
    document.body.classList.add("onizleme");
    window.scrollTo(0, 0);
  }

  if (!OFIS) {
    adim = V._bitti && (!Q.roller || ROL) ? BIT : 0;
    // Ofisin bağlantısı yeni bir daireyi gösteriyorsa ve daha önce bitmiş bir form varsa yeniden başlatma, yalnız özeti güncelle.
  }
  window.addEventListener("hashchange", function () { location.reload(); });
  ciz();
})();
