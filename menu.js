// 2026-12-09 çekimi: c01–c19 ürünlerinin adları GEÇİCİDİR (fotoğraf dosya adından yazıldı).
// Gerçek ad ve fiyat Alican'dan (Yuba Cafe'den) gelecek; fiyat uydurulmaz, null kalır.
// Yuba Cafe QR menü verisi (TASLAK).
// ad: fotoğraftan tahmin edildi, Yuba Cafe onaylayacak.
// fiyat: null = işletmeden bekleniyor. Uydurma fiyat yazılmaz.
// model: yemeğin 3D dosyası (.glb). null = çekim sonrası eklenecek.
// ios: aynı modelin .usdz dosyası (iPhone Quick Look için).
// boyut_cm: tabak/kap çapı (gerçek ölçü). Ölçülmeden yazılmaz, null kalır.
// olcu_dogrulandi: false = boyut_cm geçici (örnek 32 cm), Yuba Cafe'nin gerçek tabağı ölçülmedi.
// ad_dogrulandi:false = adı Alican doğrulayacak (fotoğraftan tahmin edilen ad).
window.YUBA_MENU = {
  kategoriler: [
    { id: "pizza", ad: "Pizzalar" },
    { id: "ana", ad: "Ana yemekler" },
    { id: "salata", ad: "Salatalar" },
    { id: "tatli", ad: "Tatlılar" }
  ],
  urunler: [
    { id: "karisik-pizza-ahsap", kategori: "pizza", ad: "Karışık Pizza", ad_dogrulandi: false, foto: "img/11-karisik-pizza-ahsap.jpg", fiyat: null, model: "modeller/karisik-pizza-ahsap.glb", ios: "modeller/karisik-pizza-ahsap.usdz", boyut_cm: 32, olcu_dogrulandi: false },
    { id: "ton-balikli-pizza", kategori: "pizza", ad: "Ton Balıklı Pizza", foto: "img/04-ton-balikli-pizza.jpg", fiyat: null, model: "modeller/ton-balikli-pizza.glb", ios: "modeller/ton-balikli-pizza.usdz", boyut_cm: 32, olcu_dogrulandi: false },
    { id: "durum-patates", kategori: "ana", ad: "Dürüm + Patates", ad_dogrulandi: false, foto: "img/12-durum-patates.jpg", fiyat: null, model: "modeller/durum-patates.glb", ios: "modeller/durum-patates.usdz", boyut_cm: 27, olcu_dogrulandi: false },
    { id: "sac-et", kategori: "ana", ad: "Sac Tavada Et", foto: "img/03-sac-et.jpg", fiyat: null, model: null, boyut_cm: null },
    { id: "biftekli-salata", kategori: "salata", ad: "Biftekli Salata", foto: "img/06-biftekli-salata.jpg", fiyat: null, model: null, boyut_cm: null },
    { id: "sufle", kategori: "tatli", ad: "Sufle", foto: "img/05-sufle.jpg", fiyat: null, model: null, boyut_cm: null },
    { id: "sutlac", kategori: "tatli", ad: "Fırın Sütlaç", foto: "img/02-sutlac.jpg", fiyat: null, model: null, boyut_cm: null },
    { id: "ekler", kategori: "tatli", ad: "Ekler", foto: "img/07-ekler.jpg", fiyat: null, model: null, boyut_cm: null },
    { id: "meyveli-pasta", kategori: "tatli", ad: "Meyveli Pasta", foto: "img/01-meyveli-pasta.jpg", fiyat: null, model: null, boyut_cm: null },
    { id: "cilekli-kavanoz", kategori: "tatli", ad: "Çilekli Kavanoz Tatlı", foto: "img/08-cilekli-kavanoz.jpg", fiyat: null, model: null, boyut_cm: null },
    { id: "biskuvili-kavanoz", kategori: "tatli", ad: "Bisküvili Kavanoz Tatlı", foto: "img/09-biskuvili-kavanoz.jpg", fiyat: null, model: null, boyut_cm: null },
    { id: "c01-kirmizi-meyveli-cheesecake", kategori: "tatli", ad: "Kırmızı Meyveli Cheesecake", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c01-kirmizi-meyveli-cheesecake.jpg", fiyat: null, model: null, ios: null },
    { id: "c02-sari-cheesecake", kategori: "tatli", ad: "Sarı Cheesecake", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c02-sari-cheesecake.jpg", fiyat: null, model: null, ios: null },
    { id: "c03-meyveli-kremali-dilim", kategori: "tatli", ad: "Meyveli Kremalı Dilim", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c03-meyveli-kremali-dilim.jpg", fiyat: null, model: null, ios: null },
    { id: "c04-kavanoz-cikolata-kirinti", kategori: "tatli", ad: "Çikolata Kırıntılı Kavanoz Tatlı", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c04-kavanoz-cikolata-kirinti.jpg", fiyat: null, model: null, ios: null },
    { id: "c05-kavanoz-lotus-cilek", kategori: "tatli", ad: "Lotus Çilekli Kavanoz Tatlı", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c05-kavanoz-lotus-cilek.jpg", fiyat: null, model: null, ios: null },
    { id: "c06-kavanoz-cikolata-muz-oreo", kategori: "tatli", ad: "Çikolatalı Muzlu Oreo Kavanoz Tatlı", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c06-kavanoz-cikolata-muz-oreo.jpg", fiyat: null, model: null, ios: null },
    { id: "c07-kavanoz-cikolata", kategori: "tatli", ad: "Çikolatalı Kavanoz Tatlı", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c07-kavanoz-cikolata.jpg", fiyat: null, model: null, ios: null },
    { id: "c08-kavanoz-cilek-krema", kategori: "tatli", ad: "Çilekli Kremalı Kavanoz Tatlı", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c08-kavanoz-cilek-krema.jpg", fiyat: null, model: null, ios: null },
    { id: "c09-kavanoz-cikolata-draje", kategori: "tatli", ad: "Çikolata Drajeli Kavanoz Tatlı", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c09-kavanoz-cikolata-draje.jpg", fiyat: null, model: null, ios: null },
    { id: "c10-kavanoz-kirmizi-meyve", kategori: "tatli", ad: "Kırmızı Meyveli Kavanoz Tatlı", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c10-kavanoz-kirmizi-meyve.jpg", fiyat: null, model: null, ios: null },
    { id: "c11-kavanoz-oreo-badem", kategori: "tatli", ad: "Oreolu Bademli Kavanoz Tatlı", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c11-kavanoz-oreo-badem.jpg", fiyat: null, model: null, ios: null },
    { id: "c12-silindir-cikolata", kategori: "tatli", ad: "Çikolatalı Silindir Pasta", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c12-silindir-cikolata.jpg", fiyat: null, model: null, ios: null },
    { id: "c13-silindir-cikolata-fistik", kategori: "tatli", ad: "Çikolatalı Fıstıklı Silindir Pasta", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c13-silindir-cikolata-fistik.jpg", fiyat: null, model: null, ios: null },
    { id: "c14-pizza-sucuklu", kategori: "pizza", ad: "Sucuklu Pizza", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c14-pizza-sucuklu.jpg", fiyat: null, model: null, ios: null, model_kapali: "arsiv: kaynak/model-arsiv/c14-pizza-sucuklu.glb", ios_kapali: "arsiv: kaynak/model-arsiv/c14-pizza-sucuklu.usdz", boyut_cm_kapali: 32, kapali_neden: "Alican 2026-12-10: düz kaplama bu şekilde olmasın" },
    { id: "c15-kofte-tabagi", kategori: "ana", ad: "Köfte Tabağı", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c15-kofte-tabagi.jpg", fiyat: null, model: null, ios: null, model_kapali: "arsiv: kaynak/model-arsiv/c15-kofte-tabagi.glb", ios_kapali: "arsiv: kaynak/model-arsiv/c15-kofte-tabagi.usdz", boyut_cm_kapali: 26, kapali_neden: "Alican 2026-12-10: düz kaplama bu şekilde olmasın" },
    { id: "c16-butun-pasta-cilekli", kategori: "tatli", ad: "Çilekli Bütün Pasta", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c16-butun-pasta-cilekli.jpg", fiyat: null, model: null, ios: null },
    { id: "c17-dilim-red-velvet", kategori: "tatli", ad: "Red Velvet Dilim", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c17-dilim-red-velvet.jpg", fiyat: null, model: null, ios: null },
    { id: "c18-yarim-ay-cikolata-fistik", kategori: "tatli", ad: "Çikolata Fıstıklı Yarım Ay", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c18-yarim-ay-cikolata-fistik.jpg", fiyat: null, model: null, ios: null },
    { id: "c19-rulo-beyaz-fistikli", kategori: "tatli", ad: "Beyaz Fıstıklı Rulo", ad_dogrulandi: false, ad_durumu: "ONAY BEKLİYOR", foto: "img/c19-rulo-beyaz-fistikli.jpg", fiyat: null, model: null, ios: null }
  ]
};
