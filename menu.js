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
    { id: "biskuvili-kavanoz", kategori: "tatli", ad: "Bisküvili Kavanoz Tatlı", foto: "img/09-biskuvili-kavanoz.jpg", fiyat: null, model: null, boyut_cm: null }
  ]
};
