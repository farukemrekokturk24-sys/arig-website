

   // BU DİZİYİ EN ÜSTE, FONKSİYONLARIN DIŞINA TAŞI:
const allProductsDB = [
   { 
        id: 1, 
        name: "Pronot Kakaolu Kurabiye", 
        brand: "Eti", 
        
        rating: 4.5,
        reviews: 120,

        price: 35.00, 
        unit: "85 GR",
        img: "img/pronot1.png",
        desc: "Glutensiz beslenenlerin güvenle tüketebilmesi için üretilen ETİ Pronot, oldukça lezzetlidir. Kurabiye şeklinde tatlı bir bisküvi olan ETİ Pronot'un içinde limon lifi, portakal kabuğu püresi ve portakal aroması bulunuyor.",
        ingredients: "Nişasta (Mısır, Patates), Bitkisel Yağ (Palm, Ayçiçek, Pamuk, Kanola), Şeker, Glukoz- Fruktoz Şurubu, Portakal Kabuğu Püresi %0,9 [Glukoz Şurubu, Portakal Kabuğu, Portakal Kabuğu Yağı, Asitliği Düzenleyici (Sitrik Asit), Pektin, Tokoferol], Tuz, Limon Lifi, Doğal Portakal Aroma Vericisi, Aroma Verici, Kabartıcı (Amonyum Hidrojen Karbonat), Emülgatörler (Yağ Asitlerinin Mono ve Digliseridlerinin Mono ve Diasetil Tartarik Asit Esterleri)",
        risk: "dusuk",
        
        // --- GÜNCELLENEN TABLO KISMI ---
        nutritionHTML: `
            <table class="custom-nutrition-table">
                <thead>
                    <tr>
                        <th>Besin Değeri</th>
                        <th>100 g / ml</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>Enerji (kcal)</td><td>530.0</td></tr>
                    <tr><td>Enerji (kJ)</td><td>2217.0</td></tr>
                    <tr><td>Yağ (g)</td><td>29.5</td></tr>
                    <tr><td>Doymuş yağ (g)</td><td>16.0</td></tr>
                    <tr><td>Karbonhidrat (g)</td><td>65.8</td></tr>
                    <tr><td>Şeker (g)</td><td>21.1</td></tr>
                    <tr><td>Lif (g)</td><td>0.2</td></tr>
                    <tr><td>Protein (g)</td><td>0.3</td></tr>
                    <tr><td>Tuz (g)</td><td>0.3</td></tr>
                </tbody>
            </table>
        `
    },
    { 
        id: 2, 
        name: "Sinangil Glutensiz Un", 
        brand: "Sinangil", 
        
        rating: 4.8,       // Tahmini puan
        reviews: 214,      // Tahmini yorum sayısı

        price: 79.90,      // Güncel piyasa fiyatı (değiştirebilirsin)
        unit: "500 GR",
        img: "img/sinangil.png",
        
        // Görseldeki açıklama metni:
        desc: "Her çeşit hamur işlerinin yapımına uygun, tamamen tecrit edilmiş bir alanda üretilen, ham madde alımından paketlenen ürüne kadar bütün aşamaların titizlikle takip edildiği ve her aşamada alınan numunelerin laboratuvarlarda analizlerinin yapıldığı güvenle kullanabileceğiniz özel bir karışımdır.",
        
        // Görseldeki içindekiler listesi:
        ingredients: "Mısır nişastası, Pirinç unu, Şeker, Kıvam arttırıcılar (pektin, ksantan gum), Kabartıcılar (sodyum bikarbonat, sodyum asit pirofosfat).",
        
        risk: "dusuk", // Glutensiz ürün olduğu için risk düşük
        
        // Görseldeki tablo verileri (Birebir aktarıldı):
        nutritionHTML: `
            <table class="custom-nutrition-table">
                <thead>
                    <tr>
                        <th>Besin Öğeleri</th>
                        <th>100 g için</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>Enerji (kcal)</td><td>350</td></tr>
                    <tr><td>Enerji (kJ)</td><td>1465</td></tr>
                    <tr><td>Yağ (g)</td><td>0.5</td></tr>
                    <tr><td>Doymuş Yağ (g)</td><td>0.1</td></tr>
                    <tr><td>Karbonhidrat (g)</td><td>86.1</td></tr>
                    <tr><td>Şekerler (g)</td><td>3.0</td></tr>
                    <tr><td>Lif (g)</td><td>3.7</td></tr>
                    <tr><td>Protein (g)</td><td>2.1</td></tr>
                    <tr><td>Tuz (g)</td><td>0.8</td></tr>
                    <tr><td>B1 Vitamini (mg)</td><td>0.5</td></tr>
                    <tr><td>B6 Vitamini (mg)</td><td>0.5</td></tr>
                    <tr><td>Niasin (mg)</td><td>5.3</td></tr>
                    <tr><td>Çinko (mg)</td><td>5.6</td></tr>
                    <tr><td>Demir (mg)</td><td>4.8</td></tr>
                </tbody>
            </table>
        `
    },
    { 
        id: 3, 
        name: "Schär Glutensiz Spaghetti", 
        brand: "Schar", 
        
        rating: 4.9,       // Tahmini puan
        reviews: 85,       // Tahmini yorum sayısı

        price: 144.95,     // Görseldeki fiyat
        unit: "250 G",     // Görseldeki gramaj
        img: "img/scharspagetti.png",
        
        // Görselde açıklama metni görünmediği için ürünün standart açıklamasını ekledim:
        desc: "İtalyan mutfağının vazgeçilmezi spaghetti, şimdi glutensiz! Schär uzmanlığıyla hazırlanan bu makarna, mükemmel kıvamı ve lezzetiyle klasik makarnaları aratmaz. Soslarla harika uyum sağlar.",
        
        // Görselde "İçindekiler" sekmesi kapalı olduğu için ürünün standart içeriğini ekledim:
        ingredients: "Mısır unu, pirinç unu, emülgatör: yağ asitlerinin mono- ve digliseritleri. Eser miktarda soya içerebilir. LAKTOZSUZ, BUĞDAYSIZ.",
        
        risk: "dusuk", // "GLUTENSİZ" ibaresi mevcut
        
        // Görseldeki "Besin Değerleri" tablosunun birebir aktarımı:
        nutritionHTML: `
            <table class="custom-nutrition-table">
                <thead>
                    <tr>
                        <th>Besin Değeri</th>
                        <th>100 g / ml</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>Enerji (kcal)</td><td>357.0</td></tr>
                    <tr><td>Enerji (kJ)</td><td>1513.0</td></tr>
                    <tr><td>Yağ (g)</td><td>1.9</td></tr>
                    <tr><td>Doymuş yağ (g)</td><td>0.4</td></tr>
                    <tr><td>Karbonhidrat (g)</td><td>77.0</td></tr>
                    <tr><td>Şeker (g)</td><td>0.5</td></tr>
                    <tr><td>Protein (g)</td><td>7.3</td></tr>
                    <tr><td>Tuz (g)</td><td>0.0</td></tr>
                </tbody>
            </table>
        `
    },
    { 
        id: 4, 
        name: "Schar Glutensiz Kalem Makarna", 
        brand: "Schar", 
        
        rating: 4.7,       // Tahmini puan
        reviews: 156,      // Tahmini yorum sayısı

        price: 144.95,     // Görseldeki fiyat
        unit: "250 G",     // Görseldeki gramaj
        img: "img/scharpenne.png",
        
        // Görselde açıklama metni olmadığı için ürünün standart açıklamasını yazdım:
        desc: "İtalyanların vazgeçilmezi 'Penne', Schär kalitesiyle glutensiz sofralarınızda. Özel sosları içine hapseden yapısı sayesinde, domatesli veya kremalı soslarla mükemmel bir uyum yakalar. Haşlanma süresi kısadır ve formunu korur.",
        
        // Görselde "İçindekiler" sekmesi kapalı olduğu için standart içerik bilgisini ekledim:
        ingredients: "Mısır unu, pirinç unu, emülgatör: yağ asitlerinin mono ve digliseritleri. Eser miktarda soya içerebilir. LAKTOZSUZ, BUĞDAYSIZ.",
        
        risk: "dusuk", // "GLUTENSİZ" ibaresi mevcut
        
        // Görseldeki "Besin Değerleri" tablosunun birebir aktarımı:
        nutritionHTML: `
            <table class="custom-nutrition-table">
                <thead>
                    <tr>
                        <th>Besin Değeri</th>
                        <th>100 g / ml</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>Enerji (kcal)</td><td>357.0</td></tr>
                    <tr><td>Enerji (kJ)</td><td>1513.0</td></tr>
                    <tr><td>Yağ (g)</td><td>1.9</td></tr>
                    <tr><td>Doymuş yağ (g)</td><td>0.4</td></tr>
                    <tr><td>Karbonhidrat (g)</td><td>77.0</td></tr>
                    <tr><td>Şeker (g)</td><td>0.5</td></tr>
                    <tr><td>Protein (g)</td><td>7.3</td></tr>
                    <tr><td>Tuz (g)</td><td>0.0</td></tr>
                </tbody>
            </table>
        `
    },
    { 
        id: 5, 
        name: "Glutensiz Ada Kahveli Kurabiye", 
        brand: "Glutensiz Ada", 
        
        rating: 4.6,       // Tahmini puan
        reviews: 94,       // Tahmini yorum sayısı

        price: 145.95,     // Görseldeki fiyat
        unit: "108 G",     // Görseldeki gramaj
        img: "img/adakurabiye.png",
        
        // Görselde açıklama metni olmadığı için ürüne uygun açıklama:
        desc: "Kahve tutkunları için özel olarak üretilen Glutensiz Ada Kahveli Kurabiye, damakta dağılan yapısı ve yoğun kahve aromasıyla çay saatlerinize eşlik eder. Glutensiz beslenenler için güvenli ve lezzetli bir atıştırmalıktır.",
        
        // Görselde içerik kısmı kapalı olduğu için standart içerik (tahmini/standart):
        ingredients: "Glutensiz un karışımı (mısır nişastası, pirinç unu), bitkisel yağ, şeker, kahve (%1.5), kabartıcılar, aroma vericiler. Eser miktarda fındık veya yer fıstığı içerebilir.",
        
        risk: "dusuk", // "GLUTENSİZ" ibaresi ve logosu mevcut
        
        // Görseldeki tablonun birebir aktarımı:
        nutritionHTML: `
            <table class="custom-nutrition-table">
                <thead>
                    <tr>
                        <th>Besin Değeri</th>
                        <th>100 g / ml</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>Enerji (kcal)</td><td>535.0</td></tr>
                    <tr><td>Enerji (kJ)</td><td>2240.0</td></tr>
                    <tr><td>Yağ (g)</td><td>28.1</td></tr>
                    <tr><td>Doymuş yağ (g)</td><td>14.8</td></tr>
                    <tr><td>Karbonhidrat (g)</td><td>67.0</td></tr>
                    <tr><td>Şeker (g)</td><td>20.1</td></tr>
                    <tr><td>Protein (g)</td><td>2.3</td></tr>
                    <tr><td>Tuz (g)</td><td>0.0</td></tr>
                </tbody>
            </table>
        `
    },
    { 
        id: 6, 
        name: "Tada Glutensiz Biscotti", 
        brand: "Tada", 
        
        rating: 4.5,       // Tahmini puan
        reviews: 78,       // Tahmini yorum sayısı

        price: 126.50,     // Görseldeki fiyat
        unit: "110 G",     // Görseldeki gramaj
        img: "img/tada.png",
        
        // Görselde açıklama yok, ürüne uygun açıklama:
        desc: "İtalyan mutfağının kıtır lezzeti Biscotti, Tada güvencesiyle glutensiz olarak sofralarınızda. Badem parçacıkları ve özel aromasıyla kahve yanına en çok yakışan atıştırmalıklardan biridir.",
        
        // Görselde içerik kapalı, standart Tada Biscotti içeriği (tahmini):
        ingredients: "Glutensiz un karışımı, şeker, yumurta, badem (%15), bitkisel yağ, kabartıcılar, aroma vericiler. Koruyucu ve katkı maddesi içermez.",
        
        risk: "dusuk", // "GLUTENSİZ" logosu mevcut
        
        // Görseldeki tablonun birebir aktarımı:
        nutritionHTML: `
            <table class="custom-nutrition-table">
                <thead>
                    <tr>
                        <th>Besin Değeri</th>
                        <th>100 g / ml</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>Enerji (kcal)</td><td>441.0</td></tr>
                    <tr><td>Enerji (kJ)</td><td>1843.0</td></tr>
                    <tr><td>Yağ (g)</td><td>14.9</td></tr>
                    <tr><td>Doymuş yağ (g)</td><td>4.96</td></tr>
                    <tr><td>Karbonhidrat (g)</td><td>68.7</td></tr>
                    <tr><td>Şeker (g)</td><td>35.9</td></tr>
                    <tr><td>Şeker Alkolü (g)</td><td>3.8</td></tr>
                    <tr><td>Lif (g)</td><td>3.8</td></tr>
                    <tr><td>Protein (g)</td><td>6.1</td></tr>
                    <tr><td>Tuz (g)</td><td>0.67</td></tr>
                </tbody>
            </table>
        `
    },
    { 
        id: 7, 
        name: "Glutensiz Mısır Nişastası", 
        brand: "Ege", 
        
        rating: 4.8,       // Tahmini puan
        reviews: 45,       // Tahmini yorum sayısı

        price: 64.95,      // Görseldeki fiyat
        unit: "400 GR",    // Görseldeki gramaj
        img: "img/egenisasta.png",
        
        // Görselde açıklama yok, ürüne uygun açıklama:
        desc: "Hamur işlerinde, sütlü tatlılarda ve soslarda ideal kıvamı yakalamak için Ege Glutensiz Mısır Nişastası mutfağınızın vazgeçilmezi. Topaklanma yapmayan özel formülüyle tariflerinizde mükemmel sonuç verir.",
        
        // Standart içerik:
        ingredients: "%100 Mısır Nişastası.",
        
        risk: "dusuk", // "GLUTENSİZ" logosu mevcut
        
        // Görseldeki tablonun birebir aktarımı:
        nutritionHTML: `
            <table class="custom-nutrition-table">
                <thead>
                    <tr>
                        <th>Besin Değeri</th>
                        <th>100 g / ml</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>Enerji (kcal)</td><td>350.0</td></tr>
                    <tr><td>Enerji (kJ)</td><td>1500.0</td></tr>
                    <tr><td>Yağ (g)</td><td>0.0</td></tr>
                    <tr><td>Doymuş yağ (g)</td><td>0.0</td></tr>
                    <tr><td>Karbonhidrat (g)</td><td>86.0</td></tr>
                    <tr><td>Şeker (g)</td><td>0.0</td></tr>
                    <tr><td>Protein (g)</td><td>0.0</td></tr>
                    <tr><td>Tuz (g)</td><td>0.0</td></tr>
                </tbody>
            </table>
        `
    },
    { 
        id: 8, 
        name: "Glutensiz Fabrika Sade Karabuğday Patlağı", 
        brand: "Glutensiz Fabrika", 
        
        rating: 4.9,       // Tahmini puan
        reviews: 62,       // Tahmini yorum sayısı

        price: 49.95,      // Görseldeki fiyat
        unit: "100 G",     // Görseldeki gramaj
        img: "img/karabugday.png",
        
        // Görseldeki logolardan yola çıkarak (Vegan, Vejetaryen):
        desc: "%100 Karabuğdaydan üretilen bu gevrek patlaklar; vegan ve vejetaryen beslenmeye uygundur. Ekmek yerine tüketebileceğiniz, üzerine reçel, fıstık ezmesi veya peynir sürerek keyifle yiyebileceğiniz hafif bir atıştırmalıktır.",
        
        // Ürün adından ("Sade") yola çıkarak standart içerik:
        ingredients: "%100 Karabuğday.",
        
        risk: "dusuk", // "GLUTENSİZ", "VEGAN", "VEJETARYEN" logoları mevcut
        
        // Görseldeki tablonun birebir aktarımı:
        nutritionHTML: `
            <table class="custom-nutrition-table">
                <thead>
                    <tr>
                        <th>Besin Değeri</th>
                        <th>100 g / ml</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>Enerji (kcal)</td><td>1665.3</td></tr>
                    <tr><td>Enerji (kJ)</td><td>398.4</td></tr>
                    <tr><td>Yağ (g)</td><td>3.64</td></tr>
                    <tr><td>Doymuş yağ (g)</td><td>1.04</td></tr>
                    <tr><td>Karbonhidrat (g)</td><td>73.98</td></tr>
                    <tr><td>Şeker (g)</td><td>0.0</td></tr>
                    <tr><td>Lif (g)</td><td>9.46</td></tr>
                    <tr><td>Protein (g)</td><td>17.43</td></tr>
                    <tr><td>Tuz (g)</td><td>0.0</td></tr>
                    <tr><td>Sodyum (g)</td><td>0.34</td></tr>
                </tbody>
            </table>
        `
    },
    
    // ... Diğer ürünleri buraya eklemeye devam et (ID'leri market.html ile aynı olsun!)
    // Önemli: market.html'deki ürünlerin ID'leri ile buradakiler eşleşmeli.
];



    // ... Geri kalan kodlar burada kalabilir ...
    // 2. GLOBAL SEPET DEĞİŞKENİ (Her yerden erişilebilir)
let cart = JSON.parse(localStorage.getItem('arigCart')) || [];

/* =========================================
   GLOBAL FONKSİYONLAR (HTML onclick için)
   ========================================= */

   window.toggleCart = function() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    if (sidebar && overlay) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }
};



// Sepeti Kaydet
function saveCart() {
    localStorage.setItem('arigCart', JSON.stringify(cart));
    updateCartUI();
}

// Sepete Ekle (Ana Fonksiyon)
function addToCart(product) {
    // Ürün zaten var mı kontrol et
    const existingItem = cart.find(item => item.name === product.name);

    if (existingItem) {
        existingItem.quantity += (product.quantity || 1);
    } else {
        cart.push({
            name: product.name,
            price: parseFloat(product.price),
            image: product.image || product.img || 'img/favicon.png',
            quantity: product.quantity || 1
        });
    }

    saveCart();
    
    // Kullanıcıya bildirim ver (Toast)
    showToast(`${product.name} sepete eklendi!`);
    
    // Sepeti otomatik aç (İsteğe bağlı, istersen bu satırı sil)
    const sidebar = document.getElementById('cartSidebar');
    if (sidebar && !sidebar.classList.contains('active')) {
        toggleCart();
    }
}

// Sepetten Çıkar
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
}

// Miktar Değiştir (+/- butonları için)
function changeQuantity(index, change) {
    if (cart[index].quantity + change > 0) {
        cart[index].quantity += change;
        saveCart();
    }
}

// Sepet Arayüzünü Güncelle
function updateCartUI() {
    const container = document.getElementById('cartItemsContainer');
    const totalSpan = document.getElementById('cartTotalPrice');
    const countBadge = document.querySelector('.cart-count');

    if (!container) return; // Sepet HTML'de yoksa dur

    let totalPrice = 0;
    let totalCount = 0;

    if (cart.length === 0) {
        container.innerHTML = `<div class="empty-cart-msg" style="text-align:center; padding:20px; color:#999;"><i class="fa-solid fa-basket-shopping" style="font-size:30px; margin-bottom:10px;"></i><p>Sepetiniz boş.</p></div>`;
    } else {
        container.innerHTML = '';
        cart.forEach((item, index) => {
            totalPrice += item.price * item.quantity;
            totalCount += item.quantity;

            const html = `
            <div class="cart-item" style="display:flex; gap:10px; margin-bottom:15px; border-bottom:1px solid #eee; padding-bottom:10px;">
                <img src="${item.image}" style="width:50px; height:50px; object-fit:cover; border-radius:8px;">
                <div class="cart-info" style="flex:1;">
                    <h4 style="font-size:14px; margin:0;">${item.name}</h4>
                    <span style="font-size:13px; color:#666;">${item.price.toFixed(2)}₺</span>
                </div>
                <div class="cart-controls" style="display:flex; align-items:center; gap:5px;">
                    <button onclick="changeQuantity(${index}, -1)" style="width:25px; height:25px; border:1px solid #ddd; background:#fff;">-</button>
                    <span style="font-size:13px;">${item.quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)" style="width:25px; height:25px; border:1px solid #ddd; background:#fff;">+</button>
                    <button onclick="removeFromCart(${index})" style="background:none; border:none; color:red; margin-left:5px;"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>`;
            container.innerHTML += html;
        });
    }

    if(totalSpan) totalSpan.innerText = totalPrice.toFixed(2) + '₺';
    if(countBadge) countBadge.innerText = totalCount;
}

// Bildirim Göster (Toast)
function showToast(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.cssText = "background:#333; color:#fff; padding:12px 20px; margin-top:10px; border-radius:5px; animation: fadeIn 0.5s;";
    toast.innerText = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

document.addEventListener('DOMContentLoaded', () => {

    /* ----------------------------------------------------------------
       1. GLOBAL DEĞİŞKENLER & PRELOADER
       ---------------------------------------------------------------- */
    let cart = JSON.parse(localStorage.getItem('arigCart')) || [];
    let wishlist = JSON.parse(localStorage.getItem('arigWishlist')) || [];
    
    // Preloader (Yükleme Ekranı)
    const preloaderEl = document.getElementById('preloader');
    function hidePreloader() {
        if (preloaderEl) {
            preloaderEl.style.opacity = '0';
            setTimeout(() => { preloaderEl.style.display = 'none'; }, 500);
        }
    }
    window.addEventListener('load', () => setTimeout(hidePreloader, 500));
    setTimeout(hidePreloader, 2000); // 2.5 sn sonra zorla kapat

    // Çerez Uyarısı
    const cookieBox = document.getElementById('cookieBanner');
    const acceptBtn = document.getElementById('acceptCookie');
    const declineBtn = document.getElementById('declineCookie');

    if (cookieBox && !localStorage.getItem('cookieChoice')) {
        setTimeout(() => cookieBox.classList.add('show'), 3000);
    }
    if (acceptBtn) {
        acceptBtn.addEventListener('click', () => {
            cookieBox.classList.remove('show');
            localStorage.setItem('cookieChoice', 'accepted');
        });
    }
    if (declineBtn) {
        declineBtn.addEventListener('click', () => {
            cookieBox.classList.remove('show');
            localStorage.setItem('cookieChoice', 'declined');
        });
    }

    // Mobil Menü
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    /* ----------------------------------------------------------------
       2. SEPET SİSTEMİ (GÜÇLENDİRİLMİŞ)
       ---------------------------------------------------------------- */
    const cartOverlay = document.getElementById('cartOverlay');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartTotalCountSpan = document.getElementById('cartTotalCount');
    const cartIconCountSpan = document.querySelector('.cart-count');
    const cartTotalPriceSpan = document.getElementById('cartTotalPrice');

    

    // Global Tıklama Dinleyicisi
    document.body.addEventListener('click', function(e) {

        const cartTrigger = e.target.closest('.cart-icon') || e.target.closest('.cart-btn');
        if (cartTrigger) {
            e.preventDefault();
            toggleCart();
        }
        
       if (e.target.closest('.btn-checkout')) {
            // HATA DÜZELTMESİ: Değişken yerine direkt hafızadan kontrol et
            const currentCart = JSON.parse(localStorage.getItem('arigCart')) || [];
            
            if (currentCart.length > 0) {
                window.location.href = 'checkout.html'; // Ödeme sayfasına git
            } else {
                showToast('Sepetiniz boş! Lütfen ürün ekleyin.', 'error');
            }
        }
        const btnAdd = e.target.closest('.btn-add') || e.target.closest('.btn-add-sprout') || e.target.closest('.quick-add-btn');
        if (btnAdd) {
            const card = btnAdd.closest('.product-card') || btnAdd.closest('.card-3d') || btnAdd.closest('.sprout-card');
            if (card) {
                const img = card.querySelector('img').src;
                const name = card.querySelector('h3, h4').innerText;
                let priceText = card.querySelector('.price') ? card.querySelector('.price').innerText : '100';
                if(priceText === '0' || priceText === '') priceText = "100";
                let price = parseFloat(priceText.replace('₺','').replace(',','.'));
                addToCart({ name, image: img, price: price || 100.00 });
                const originalText = btnAdd.innerHTML;
                btnAdd.innerHTML = '<i class="fa-solid fa-check"></i>';
                btnAdd.classList.add('btn-added');
                setTimeout(() => {
                    btnAdd.classList.remove('btn-added');
                    btnAdd.innerHTML = originalText;
                }, 1000);
            }
        }
        const btnRemove = e.target.closest('.remove-item-btn');
        if (btnRemove) {
            const index = btnRemove.getAttribute('data-index');
            removeFromCart(index);
        }
    });

    function addToCart(product) {
        const existingItem = cart.find(item => item.name === product.name);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        saveCart();
        updateCartUI();
        toggleCart();
        showToast(`${product.name} eklendi!`);
    }

    function removeFromCart(index) {
        cart.splice(index, 1);
        saveCart();
        updateCartUI();
    }

    window.changeQuantity = function(index, change) {
        if (cart[index].quantity + change > 0) {
            cart[index].quantity += change;
            saveCart();
            updateCartUI();
        }
    }

    function saveCart() { localStorage.setItem('arigCart', JSON.stringify(cart)); }

    function updateCartUI() {
        if(!cartItemsContainer) return;
        cartItemsContainer.innerHTML = '';
        let totalPrice = 0;
        let totalCount = 0;
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<div class="empty-cart-msg"><i class="fa-solid fa-basket-shopping"></i><p>Sepetiniz boş.</p></div>`;
        } else {
            cart.forEach((item, index) => {
                totalPrice += item.price * item.quantity;
                totalCount += item.quantity;
                const html = `
                <div class="cart-item">
                    <img src="${item.image}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">${item.price.toFixed(2)}₺</div>
                    </div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="changeQuantity(${index}, -1)">-</button>
                        <span class="item-qty">${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
                        <button class="remove-item-btn" data-index="${index}"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>`;
                cartItemsContainer.insertAdjacentHTML('beforeend', html);
            });
        }
        if(cartTotalPriceSpan) cartTotalPriceSpan.innerText = totalPrice.toFixed(2) + '₺';
        if(cartTotalCountSpan) cartTotalCountSpan.innerText = totalCount;
        if(cartIconCountSpan) cartIconCountSpan.innerText = totalCount;
    }
    updateCartUI();


    /* ----------------------------------------------------------------
       3. ANASAYFA SLIDER & 3D VİTRİN
       ---------------------------------------------------------------- */
   

    function changeSlide(n) {
        if(mainSlides.length === 0) return;
        for (let i = 0; i < mainSlides.length; i++) mainSlides[i].style.display = "none";
        for (let i = 0; i < mainDots.length; i++) mainDots[i].className = mainDots[i].className.replace(" active", "");
        mainSlideIndex += n;
        if (mainSlideIndex >= mainSlides.length) mainSlideIndex = 0;
        if (mainSlideIndex < 0) mainSlideIndex = mainSlides.length - 1;
        mainSlides[mainSlideIndex].style.display = "flex";
        if(mainDots.length > 0) mainDots[mainSlideIndex].className += " active";
    }

    const cards3d = document.querySelectorAll('.card-3d');
    const sliderScene = document.getElementById('sliderScene');
    let current3dIndex = 1;
    let auto3d;

    if (cards3d.length > 0) {
        update3DSlider();
        start3DAuto();
        const leftArr3d = document.querySelector('.slider-scene .nav-arrow.left');
        const rightArr3d = document.querySelector('.slider-scene .nav-arrow.right');
        if(leftArr3d) leftArr3d.addEventListener('click', () => move3D(-1));
        if(rightArr3d) rightArr3d.addEventListener('click', () => move3D(1));
        if(sliderScene) {
            sliderScene.addEventListener('mouseenter', () => clearInterval(auto3d));
            sliderScene.addEventListener('mouseleave', start3DAuto);
        }
    }

    function update3DSlider() {
        const total = cards3d.length;
        const prev = (current3dIndex - 1 + total) % total;
        const next = (current3dIndex + 1) % total;
        cards3d.forEach((card, index) => {
            card.className = 'card-3d'; 
            if (index === current3dIndex) card.classList.add('active');
            else if (index === prev) card.classList.add('prev');
            else if (index === next) card.classList.add('next');
        });
    }
    
    function move3D(dir) {
        const total = cards3d.length;
        if (dir === 1) current3dIndex = (current3dIndex + 1) % total;
        else current3dIndex = (current3dIndex - 1 + total) % total;
        update3DSlider();
    }
    
    function start3DAuto() {
        if(auto3d) clearInterval(auto3d);
        auto3d = setInterval(() => move3D(1), 3000);
    }


    

/*
    if(riskList) {
        riskList.innerHTML = analysis.logs.map(log => 
            `<li class="${log.type}"><i class="fa-solid ${log.icon}"></i> ${log.msg}</li>`
        ).join('');
    }
*/

window.closeResult = function() {
    const popup = document.getElementById('resultState');
    if(popup) {
        popup.classList.remove('active');
        setTimeout(() => popup.style.display = 'none', 300);
    }
    // Hangi sayfadaysak onun inputunu temizle
    const inputAnaliz = document.getElementById('analysisInput');
    const inputHome = document.getElementById('homeSearchInput');
    
    if(inputAnaliz) inputAnaliz.value = '';
    if(inputHome) inputHome.value = '';
};
/* Tab Geçişi */
window.openAnalysisTab = function(evt, tabName) {
    document.querySelectorAll('.tab-pane').forEach(p => p.style.display = 'none');
    document.querySelectorAll('.t-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById(tabName).style.display = 'block';
    evt.currentTarget.classList.add('active');
};

    // --- KREDİ KARTI INPUT FORMAT + KART GÖRSELİ SENKRON ---

const cardNumberInput = document.getElementById('inputCardNumber');
const cardNameInput   = document.getElementById('inputCardName');
const cardExpiryInput = document.getElementById('inputCardDate');
const cardCvcInput    = document.getElementById('inputCardCVC');




const visNumber = document.getElementById('visualCardNumber');
const visName   = document.getElementById('visualCardName');
const visExpiry = document.getElementById('visualCardDate');
const visCvc    = document.getElementById('visualCardCVC');


function onlyDigits(v) {
  return (v || '').replace(/\D/g, '');
}

function formatCardNumber(rawDigits) {
  // 16 hane varsayımı (istersen 19'a çıkarırız)
  const d = rawDigits.slice(0, 16);
  return d.replace(/(.{4})/g, '$1 ').trim(); // 4'lü bloklar
}

function clampMonth(mm) {
  if (!mm) return '';
  let m = parseInt(mm, 10);
  if (isNaN(m)) return '';
  if (m < 1) m = 1;
  if (m > 12) m = 12;
  return String(m).padStart(2, '0');
}

function formatExpiry(rawDigits) {
  // MMYY (4 digit)
  const d = rawDigits.slice(0, 4);
  if (d.length <= 2) return d;               // "1" "12"
  return d.slice(0, 2) + '/' + d.slice(2);   // "12/2" "12/25"
}
const cvcInput = document.getElementById('inputCardCVC');
const cardVisual = document.getElementById('cardVisual');
const visualCVC = document.getElementById('visualCardCVC');

function formatCVC(val) {
  return (val || "").replace(/\D/g, "").slice(0, 3);
}

if (cvcInput && cardVisual) {
  const flipOn = () => cardVisual.classList.add('flipped');
  const flipOff = () => cardVisual.classList.remove('flipped');

  cvcInput.addEventListener('focus', flipOn);
  cvcInput.addEventListener('click', flipOn);     // bazı durumlarda focus yerine daha garanti
  cvcInput.addEventListener('blur', flipOff);

  cvcInput.addEventListener('input', () => {
    cvcInput.value = formatCVC(cvcInput.value);
    if (visualCVC) {
      visualCVC.textContent = (cvcInput.value || "").padEnd(3, "*");
    }
    flipOn(); // yazarken de arkayı göster
  });
}

function syncCardVisual() {
  // Görseller yoksa sorun çıkarma
  if (visNumber && cardNumberInput) {
    const digits = onlyDigits(cardNumberInput.value);
    visNumber.textContent = formatCardNumber(digits).padEnd(19, '•').slice(0, 19);
  }
  if (visName && cardNameInput) {
    const name = (cardNameInput.value || '').trim().toUpperCase();
    visName.textContent = name || 'AD SOYAD';
  }
  if (visExpiry && cardExpiryInput) {
    const d = onlyDigits(cardExpiryInput.value);
    const mm = clampMonth(d.slice(0, 2));
    const yy = d.slice(2, 4);
    visExpiry.textContent = (mm || 'MM') + '/' + (yy || 'YY');
  }
  if (visCvc && cardCvcInput) {
    const c = onlyDigits(cardCvcInput.value).slice(0, 4);
    visCvc.textContent = c || '•••';
  }
}

if (cardNumberInput) {
  cardNumberInput.addEventListener('input', (e) => {
    const digits = onlyDigits(e.target.value);
    e.target.value = formatCardNumber(digits);
    syncCardVisual();

    // 16 hane dolunca otomatik expiry'e geç (opsiyonel ama UX iyi)
    if (digits.length >= 16 && cardExpiryInput) cardExpiryInput.focus();
  });
}

if (cardExpiryInput) {
  cardExpiryInput.addEventListener('input', (e) => {
    const digits = onlyDigits(e.target.value);
    let mm = digits.slice(0, 2);
    const yy = digits.slice(2, 4);

    // Ay 12'yi geçmesin (2 hane tamamlandıysa clamp)
    if (mm.length === 2) mm = clampMonth(mm);

    const merged = (mm + yy).slice(0, 4);
    e.target.value = formatExpiry(merged);
    syncCardVisual();

    // MM/YY tamamlanınca CVC'ye atla
    if (merged.length === 4 && cardCvcInput) cardCvcInput.focus();
  });

  // Backspace ile slash davranışı (12/| iken silince 12'ye dönsün)
  cardExpiryInput.addEventListener('keydown', (e) => {
    if (e.key !== 'Backspace') return;
    const v = cardExpiryInput.value || '';
    const pos = cardExpiryInput.selectionStart || 0;

    // İmleç slash'ın hemen sağındaysa (MM/|YY), slash'ı da düzgün sil
    if (pos === 3 && v[2] === '/') {
      e.preventDefault();
      const newVal = v.slice(0, 2); // "MM"
      cardExpiryInput.value = newVal;
      // imleci sona al
      requestAnimationFrame(() => cardExpiryInput.setSelectionRange(2, 2));
      syncCardVisual();
    }
  });
}

if (cardCvcInput) {
  cardCvcInput.addEventListener('input', (e) => {
    e.target.value = onlyDigits(e.target.value).slice(0, 4); // 3-4 destek
    syncCardVisual();
  });
}

if (cardNameInput) {
  cardNameInput.addEventListener('input', () => syncCardVisual());
}

// Sayfa açılınca da bir kez senkronla
syncCardVisual();

    /* ----------------------------------------------------------------
       7. YARDIMCI (TOAST & SCROLL)
       ---------------------------------------------------------------- */
    function showToast(message, type = 'success') {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            document.body.appendChild(container);
        }
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        const icon = type === 'error' ? '<i class="fa-solid fa-circle-exclamation"></i>' : '<i class="fa-solid fa-circle-check"></i>';
        toast.innerHTML = `${icon} ${message}`;
        if(type==='error') toast.style.borderLeft = '5px solid #E63946';
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }
    
    const scrBtn = document.getElementById("scrollTopBtn");
    window.onscroll = () => { if(scrBtn) scrBtn.style.display = (window.scrollY > 300) ? "block" : "none"; };
    if(scrBtn) scrBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

    /* --- ANA SAYFA ARAMA YÖNLENDİRMESİ --- */
function goAnalyze() {
    const input = document.getElementById('homeSearchInput');
    if (input && input.value.trim() !== "") {
        // Arama terimini tarayıcı hafızasına kaydet
        localStorage.setItem('pendingAnalysis', input.value.trim());
        // Analiz sayfasına git
        window.location.href = 'analiz.html';
    } else {
        // Boşsa direkt git
        window.location.href = 'analiz.html';
    }
}

// Analiz sayfası açıldığında hafızada arama var mı kontrol et
if (window.location.pathname.includes('analiz.html')) {
    const pending = localStorage.getItem('pendingAnalysis');
    if (pending) {
        const searchBox = document.getElementById('analysisInput');
        const searchBtn = document.getElementById('analyzeBtn');
        if (searchBox && searchBtn) {
            searchBox.value = pending;
            // 500ms bekle ve butona tıkla (Sayfa yüklenince otomatik arar)
            setTimeout(() => searchBtn.click(), 500);
        }
        // Hafızayı temizle
        localStorage.removeItem('pendingAnalysis');
    }
}
/* =========================================
   ÜRÜN DETAY SAYFASI - ACCORDION (FIX)
   ========================================= */
function initAccordion() {
  const accHeaders = document.querySelectorAll('.accordion-header');
  if (!accHeaders.length) return;

  accHeaders.forEach((header) => {
    // aynı elemanı iki kere bağlamayalım
    if (header.dataset.accBound === "1") return;
    header.dataset.accBound = "1";

    header.addEventListener('click', (e) => {
      e.preventDefault(); // button default davranışlarını engeller
      const item = header.closest('.accordion-item');
      if (!item) return;
      item.classList.toggle('open');
    });
  });
}

initAccordion();
// --- 4. DİĞER FONKSİYONLAR ---


    function addToCart(p) {
        const exist = cart.find(i => i.name === p.name);
        if(exist) exist.quantity++; else cart.push({...p, quantity:1});
        saveCart(); updateCartUI(); toggleCart();
    }

    function saveCart() { localStorage.setItem('arigCart', JSON.stringify(cart)); }

    function updateCartUI() {
        const container = document.getElementById('cartItemsContainer');
        const countSpan = document.querySelector('.cart-count');
        const priceSpan = document.getElementById('cartTotalPrice');
        const totalSpan = document.getElementById('cartTotalCount');
        
        if(!container) return;
        container.innerHTML = cart.length ? '' : '<div class="empty-cart-msg"><p>Sepet boş.</p></div>';
        let total = 0;
        cart.forEach((item, i) => {
            total += item.price * item.quantity;
            container.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" class="cart-item-img">
                <div class="cart-item-details"><h4>${item.name}</h4><div>${item.price}₺</div></div>
                <div class="cart-item-controls">
                    <button onclick="changeQuantity(${i}, -1)">-</button><span>${item.quantity}</span><button onclick="changeQuantity(${i}, 1)">+</button>
                    <button class="remove-item-btn" data-index="${i}"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>`;
        });
        if(countSpan) countSpan.innerText = cart.length;
        if(totalSpan) totalSpan.innerText = cart.length;
        if(priceSpan) priceSpan.innerText = total.toFixed(2) + '₺';
    }
    
    // Global Fonksiyonlar (HTML onclick için)
    window.changeQuantity = function(index, change) {
        if (cart[index].quantity + change > 0) {
            cart[index].quantity += change;
            saveCart(); updateCartUI();
        }
    };
    
    // Ürün Detay Sayfası Fonksiyonları
    window.changeDetailQty = function(change) {
        const input = document.getElementById('detailQty');
        if(!input) return;
        let val = parseInt(input.value) + change;
        if(val < 1) val = 1;
        input.value = val;
    };

    window.addToCartFromDetail = function() {
        const name = document.querySelector('h1').innerText;
        const qty = parseInt(document.getElementById('detailQty').value);
        const img = document.getElementById('mainImage').src;
        addToCart({name, price: 125, image: img, quantity: qty});
    };

    window.changeImage = function(thumb) {
        document.getElementById('mainImage').src = thumb.src.replace('&w=200', '&w=1000');
        document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
    };

    updateCartUI();
    
    // Geri Dön Butonu
    document.getElementById('backToSearchBtn')?.addEventListener('click', () => {
        document.getElementById('resultState').style.display = 'none';
        document.getElementById('searchState').style.display = 'block';
    });

    // Slider
    const slides = document.querySelectorAll('.slide');
    if(slides.length > 0) {
        let idx = 0;
        setInterval(() => {
            slides[idx].style.display = 'none';
            idx = (idx + 1) % slides.length;
            slides[idx].style.display = 'flex';
        }, 5000);
    }

  
  /* ================================
     CHECKOUT: SUMMARY RENDER + COMPLETE ORDER (FIX)
     - Sepet özetini localStorage('arigCart') üzerinden basar
     - Ara toplam / toplamı hesaplar (kupon bunun üzerinden çalışır)
     - Siparişi tamamla -> siparis-onay.html yönlendirmesi
     ================================ */
  (function initCheckoutSummaryAndOrder() {
    if (!window.location.pathname.includes('checkout.html')) return;

    const itemsList = document.getElementById('checkoutItemsList');
    const subtotalEl = document.getElementById('checkoutSubtotal');
    const totalEl = document.getElementById('checkoutTotal');
    const completeBtn = document.querySelector('.btn-complete-order');

    const cartData = JSON.parse(localStorage.getItem('arigCart')) || [];

    // Listeyi bas + subtotal hesapla
    let subtotal = 0;
    if (itemsList) itemsList.innerHTML = '';

    cartData.forEach((it) => {
      const name = it.name || 'Ürün';
      const qty = Number(it.quantity) || 1;
      const price = Number(it.price) || 0;
      const line = price * qty;
      subtotal += line;

      if (itemsList) {
        itemsList.insertAdjacentHTML('beforeend', `
          <div class="summary-item">
            <span>${name} <small>x${qty}</small></span>
            <strong>${line.toFixed(2)}₺</strong>
          </div>
        `);
      }
    });

    // Toplamları yaz (kupon uygulanınca total değişecek, subtotal sabit kalacak)
    if (subtotalEl) subtotalEl.textContent = subtotal.toFixed(2) + '₺';
    if (totalEl) totalEl.textContent = subtotal.toFixed(2) + '₺';

    // Kupon için “baz” subtotalı sakla
    window.__ARIG_BASE_SUBTOTAL__ = subtotal;
    window.__ARIG_ACTIVE_DISCOUNT__ = 0;

    // Siparişi tamamla
    if (completeBtn) {
      completeBtn.addEventListener('click', (e) => {
        e.preventDefault();

        const currentCart = JSON.parse(localStorage.getItem('arigCart')) || [];
        if (currentCart.length === 0) {
          showToast('Sepetiniz boş!', 'error');
          return;
        }

        // İstersen burada adres/telefon validation da ekleyebiliriz
        window.location.href = 'siparis-onay.html';
      });
    }
  })();

  /* ================================
     CHECKOUT: COUPON / DISCOUNT (FIX)
     - ARIG10 / ARIG15 / ARIG20 destekler
     - divider olmasa bile patlamaz
     - indirim satırını ekler/günceller
     ================================ */
  (function initCheckoutCoupon() {
    if (!window.location.pathname.includes('checkout.html')) return;

    const couponInput = document.getElementById('couponInput');
    const applyBtn = document.getElementById('applyCouponBtn');
    const msgEl = document.getElementById('couponMessage');

    const subtotalEl = document.getElementById('checkoutSubtotal');
    const totalEl = document.getElementById('checkoutTotal');
    const summaryCard = document.querySelector('.summary-card') || (subtotalEl ? subtotalEl.closest('.summary-card') : null);

    if (!couponInput || !applyBtn || !subtotalEl || !totalEl) return;

    const COUPONS = {
      'ARIG10': { type: 'percent', value: 10 },
      'ARIG15': { type: 'percent', value: 15 },
      'ARIG20': { type: 'percent', value: 20 },
    };

    const formatPrice = (n) => `${Number(n || 0).toFixed(2)}₺`;

    const getBaseSubtotal = () => {
      const v = window.__ARIG_BASE_SUBTOTAL__;
      if (typeof v === 'number' && Number.isFinite(v)) return v;
      // fallback: DOM’dan oku (çok güvenme)
      const cleaned = (subtotalEl.textContent || '').replace(/[^\d,.-]/g, '').replace(',', '.');
      const parsed = parseFloat(cleaned);
      return Number.isFinite(parsed) ? parsed : 0;
    };

    const ensureDiscountRow = () => {
      if (!summaryCard) return null;

      let row = summaryCard.querySelector('.discount-row');
      if (row) return row;

      row = document.createElement('div');
      row.className = 'summary-row discount-row';
      row.innerHTML = `
        <span>İndirim</span>
        <span id="discountValue">-0.00₺</span>
      `;

      const divider = summaryCard.querySelector('.summary-divider') || document.querySelector('.summary-divider');
      if (divider && divider.parentNode) divider.insertAdjacentElement('beforebegin', row);
      else summaryCard.insertAdjacentElement('beforeend', row);

      return row;
    };

    const setMessage = (text, ok) => {
      if (!msgEl) return;
      msgEl.textContent = text;
      msgEl.style.opacity = '1';
      msgEl.style.color = ok ? '#2A9D8F' : '#E63946';
    };

    const applyCoupon = () => {
      const code = (couponInput.value || '').trim().toUpperCase();
      const baseSubtotal = getBaseSubtotal();

      // Subtotal’ı her zaman baz subtotal olarak göster
      subtotalEl.textContent = formatPrice(baseSubtotal);

      if (!code) {
        window.__ARIG_ACTIVE_DISCOUNT__ = 0;
        totalEl.textContent = formatPrice(baseSubtotal);
        // satırı kaldır
        const existing = summaryCard ? summaryCard.querySelector('.discount-row') : null;
        if (existing) existing.remove();
        setMessage('Lütfen bir indirim kodu girin.', false);
        return;
      }

      const c = COUPONS[code];
      if (!c) {
        window.__ARIG_ACTIVE_DISCOUNT__ = 0;
        totalEl.textContent = formatPrice(baseSubtotal);
        const existing = summaryCard ? summaryCard.querySelector('.discount-row') : null;
        if (existing) existing.remove();
        setMessage('Kupon kodu geçersiz.', false);
        return;
      }

      let discount = 0;
      if (c.type === 'percent') discount = (baseSubtotal * c.value) / 100;
      if (c.type === 'fixed') discount = Math.min(baseSubtotal, c.value);

      window.__ARIG_ACTIVE_DISCOUNT__ = discount;

      const newTotal = Math.max(0, baseSubtotal - discount);
      totalEl.textContent = formatPrice(newTotal);

      ensureDiscountRow();
      const dv = document.getElementById('discountValue');
      if (dv) dv.textContent = '-' + formatPrice(discount);

      setMessage(`${code} uygulandı.`, true);
    };

    applyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      applyCoupon();
    });

    couponInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyCoupon();
      }
    });

    // İlk yüklemede total = subtotal
    const baseSubtotal = getBaseSubtotal();
    subtotalEl.textContent = formatPrice(baseSubtotal);
    totalEl.textContent = formatPrice(baseSubtotal);
  })();


/* ----------------------------------------------------------------
       4. TARİFLER SAYFASI ÖZEL MANTIĞI (Filtreleme & Arama)
       ---------------------------------------------------------------- */
    const recipeGrid = document.getElementById('recipeGrid');
    
    // Sadece tarifler sayfasındaysak bu blok çalışsın
    if (recipeGrid) {
        console.log("Tarif Modülü Aktif 🟢");

        const searchInput = document.getElementById('recipeSearchInput');
        const clearSearchBtn = document.getElementById('clearSearchBtn');
        const resultCount = document.getElementById('resultCount');
        const resetAllBtn = document.getElementById('resetAllFilters');
        
        const chips = document.querySelectorAll('.chip');
        const diffFilter = document.getElementById('diffFilter');
        const timeFilter = document.getElementById('timeFilter');
        const sortSelect = document.getElementById('sortRecipe');
        
        const emptyState = document.getElementById('emptyState');
        const loadMoreBtn = document.getElementById('btnLoadMore');
        const loadContainer = document.getElementById('loadMoreContainer');
        
        // Kartları seç
        let cards = Array.from(document.querySelectorAll('.rc-card'));

        // Durum (State)
        let state = {
            search: '',
            cat: 'all',
            diff: 'all',
            time: 'all',
            sort: 'newest'
        };

        // --- A. ANA FİLTRELEME ---
        function applyFilters() {
            let visibleCount = 0;

            cards.forEach(card => {
                const data = card.dataset;
                const title = card.querySelector('h3').innerText.toLowerCase();
                
                // 1. Arama
                const matchSearch = title.includes(state.search);
                // 2. Kategori
                const matchCat = state.cat === 'all' || data.cat === state.cat;
                // 3. Zorluk
                const matchDiff = state.diff === 'all' || data.diff === state.diff;
                // 4. Süre
                let matchTime = true;
                const t = parseInt(data.time);
                if(state.time === 'short') matchTime = t <= 15;
                if(state.time === 'medium') matchTime = t > 15 && t <= 30;
                if(state.time === 'long') matchTime = t > 30;

                // Karar
                if(matchSearch && matchCat && matchDiff && matchTime) {
                    card.style.display = 'flex'; // Grid item
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            updateUI(visibleCount);
            sortRecipes();
        }

        // --- B. UI GÜNCELLEME ---
        function updateUI(count) {
            // Sayaç
            if(resultCount) resultCount.innerText = count > 0 ? `${count} tarif listeleniyor` : 'Sonuç bulunamadı';
            
            // Boş Durum
            if(emptyState) emptyState.style.display = count === 0 ? 'block' : 'none';
            
            // Load More (Sadece filtre yoksa ve 6'dan fazla ürün varsa göster)
            // Filtre varken "daha fazla yükle" mantığı karmaşıklaşır, şimdilik gizleyelim
            if(loadContainer) {
                const isFiltered = state.search !== '' || state.cat !== 'all';
                loadContainer.style.display = (!isFiltered && count >= 4) ? 'block' : 'none';
            }

            // Temizle Butonu
            const hasFilter = state.search !== '' || state.cat !== 'all' || state.diff !== 'all' || state.time !== 'all';
            if(resetAllBtn) resetAllBtn.style.display = hasFilter ? 'block' : 'none';

            // Arama X Butonu
            if(clearSearchBtn) clearSearchBtn.style.display = state.search !== '' ? 'flex' : 'none';
        }

        // --- C. SIRALAMA ---
        function sortRecipes() {
            const sorted = cards.sort((a, b) => {
                const da = a.dataset;
                const db = b.dataset;
                
                if(state.sort === 'newest') return db.date - da.date; // Tarih (Büyükten küçüğe)
                if(state.sort === 'popular') return db.pop - da.pop; // Popülerlik
                if(state.sort === 'time_asc') return da.time - db.time; // Süre (Küçükten büyüğe)
                if(state.sort === 'cal_asc') return da.cal - db.cal; // Kalori
                return 0;
            });
            
            // DOM'a tekrar ekle
            sorted.forEach(card => recipeGrid.appendChild(card));
        }

        // --- D. OLAY DİNLEYİCİLERİ ---

        // Arama
        if(searchInput) {
            searchInput.addEventListener('input', (e) => {
                state.search = e.target.value.toLowerCase().trim();
                applyFilters();
            });
        }
        if(clearSearchBtn) {
            clearSearchBtn.addEventListener('click', () => {
                state.search = '';
                searchInput.value = '';
                applyFilters();
            });
        }

        // Kategori (Chips)
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                chips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                state.cat = chip.dataset.val;
                applyFilters();
            });
        });

        // Dropdownlar
        if(diffFilter) diffFilter.addEventListener('change', (e) => { state.diff = e.target.value; applyFilters(); });
        if(timeFilter) timeFilter.addEventListener('change', (e) => { state.time = e.target.value; applyFilters(); });
        if(sortSelect) sortSelect.addEventListener('change', (e) => { state.sort = e.target.value; applyFilters(); });

        // Reset
        if(resetAllBtn) {
            resetAllBtn.addEventListener('click', () => {
                state = { search: '', cat: 'all', diff: 'all', time: 'all', sort: 'newest' };
                if(searchInput) searchInput.value = '';
                chips.forEach(c => c.classList.remove('active'));
                chips[0].classList.add('active');
                if(diffFilter) diffFilter.value = 'all';
                if(timeFilter) timeFilter.value = 'all';
                if(sortSelect) sortSelect.value = 'newest';
                applyFilters();
            });
        }

        // Boş Durum Butonu
        const btnEmptyReset = document.getElementById('btnEmptyReset');
        if(btnEmptyReset) {
            btnEmptyReset.addEventListener('click', () => {
                if(resetAllBtn) resetAllBtn.click();
            });
        }

        // --- YÜKLE BUTONU (SONSUZ DÖNGÜ SORUNU ÇÖZÜLDÜ) ---
        if(loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                // 1. Loading Durumu Ekle
                loadMoreBtn.classList.add('loading');
                
                // 2. İşlem Simülasyonu (1.5 saniye bekle)
                setTimeout(() => {
                    // 3. Yeni Kartlar Oluştur (Mevcutların kopyası)
                    const clone1 = cards[0].cloneNode(true);
                    const clone2 = cards[1].cloneNode(true);
                    const clone3 = cards[2].cloneNode(true); // 3 tane ekleyelim
                    
                    // Grid'e Ekle
                    recipeGrid.appendChild(clone1);
                    recipeGrid.appendChild(clone2);
                    recipeGrid.appendChild(clone3);
                    
                    // Listeyi Güncelle (Yeni eklenenleri de filtreye dahil et)
                    cards.push(clone1, clone2, clone3);
                    
                    // 4. Loading Durumunu Kaldır
                    loadMoreBtn.classList.remove('loading');
                    
                    // 5. Filtreleri Tekrar Uygula (Yeni kartlar görünsün diye)
                    applyFilters();

                }, 1500);
            });
        }

        // Başlangıçta çalıştır
        applyFilters();
    }

});
/* =========================================
   TARİF DETAY - TEKLİ EKLEME (V4)
   ========================================= */
// Global fonksiyon (HTML'den çağrılıyor)
window.addSingleIng = function(name) {
    // Mevcut sepeti al
    let cart = JSON.parse(localStorage.getItem('arigCart')) || [];
    
    // Sepette var mı?
    const existing = cart.find(c => c.name === name);
    if(existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: 25, // Temsili fiyat
            quantity: 1,
            image: 'img/favicon.png'
        });
    }
    
    localStorage.setItem('arigCart', JSON.stringify(cart));
    
    // Toast Göster
    const container = document.getElementById('toast-container');
    if(container) {
        const t = document.createElement('div');
        t.className = 'toast';
        t.style.cssText = `background:#fff; padding:12px 20px; margin-top:10px; border-radius:50px; box-shadow:0 5px 20px rgba(0,0,0,0.2); border:1px solid #eee; font-size:13px; font-weight:600; color:#333; animation:slideIn 0.3s; display:flex; align-items:center; gap:8px;`;
        t.innerHTML = `<i class="fa-solid fa-check" style="color:#2A9D8F"></i> ${name} sepete eklendi`;
        container.appendChild(t);
        setTimeout(() => t.remove(), 2500);
    }

    // Sepet İkonunu Güncelle (Eğer fonksiyon varsa)
    if(typeof toggleCart === 'function') {
        // İsteğe bağlı: Sepeti açmadan sadece sayıyı güncelle
        // Şimdilik işlem yapıldığını göstermek için açabiliriz veya sessiz kalabiliriz
    }
};
/* =========================================
   POPUP KAPATMA MANTIĞI (GÜNCELLENDİ)
   ========================================= */

// 1. Dışarı (Siyah Alana) Tıklayınca Kapat
window.addEventListener('click', function(e) {
    const popup = document.getElementById('resultState');
    // Eğer tıklanan yer direkt siyah overlay ise (popup kartı değilse)
    if (e.target === popup) {
        closeResult();
    }
});

// 2. ESC Tuşuna Basınca Kapat
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeResult();
    }
 /* ----------------------------------------------------------------
       2. ARAMA ÖNERİLERİ (AUTOCOMPLETE)
       ---------------------------------------------------------------- */
    const searchInput = document.getElementById('homeSearchInput');
    const suggestionBox = document.getElementById('suggestionBox');
    
    if (searchInput && suggestionBox) {
        const productList = ["Eti Gong", "Eti Cin", "Ülker Çikolatalı Gofret", "Glutensiz Ekmek", "Tadım Fıstık", "Züber Bar", "Fellas Protein"];
        
        searchInput.addEventListener('input', function(e) {
            const val = e.target.value.toLowerCase().trim();
            suggestionBox.innerHTML = '';
            
            if (val.length < 2) {
                suggestionBox.classList.remove('active');
                return;
            }

            const filtered = productList.filter(p => p.toLowerCase().includes(val));
            
            if (filtered.length > 0) {
                filtered.slice(0, 5).forEach(p => {
                    const div = document.createElement('div');
                    div.classList.add('suggestion-item');
                    div.innerHTML = `<i class="fa-solid fa-magnifying-glass"></i> ${p}`;
                    div.addEventListener('click', () => {
                        searchInput.value = p;
                        suggestionBox.classList.remove('active');
                    });
                    suggestionBox.appendChild(div);
                });
                suggestionBox.classList.add('active');
            } else {
                suggestionBox.classList.remove('active');
            }
        });

        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !suggestionBox.contains(e.target)) {
                suggestionBox.classList.remove('active');
            }
        });
    }

    /* ----------------------------------------------------------------
       3. BLOG CAROUSEL (DÜZELTİLMİŞ & ÇALIŞAN VERSİYON)
       ---------------------------------------------------------------- */
    const track = document.getElementById('track');
    const nextBtn = document.getElementById('carouselNext');
    const prevBtn = document.getElementById('carouselPrev');

    if (track && nextBtn && prevBtn) {
        let currentIndex = 0;
        const gap = 20; 
        let autoPlayInterval;

        function getItemWidth() {
            const firstCard = track.querySelector('.blog-card');
            return firstCard ? firstCard.offsetWidth + gap : 0;
        }

        function getVisibleItems() {
            const viewportWidth = track.parentElement.offsetWidth;
            return Math.floor(viewportWidth / getItemWidth());
        }

        function moveCarousel() {
            const itemWidth = getItemWidth();
            track.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
        }

        function nextSlide() {
            const cards = track.querySelectorAll('.blog-card');
            const maxIndex = cards.length - getVisibleItems();

            if (currentIndex < maxIndex) {
                currentIndex++;
            } else {
                currentIndex = 0; 
            }
            moveCarousel();
        }

        function prevSlide() {
            const cards = track.querySelectorAll('.blog-card');
            const maxIndex = cards.length - getVisibleItems();

            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = maxIndex;
            }
            moveCarousel();
        }

        function startAutoPlay() {
            clearInterval(autoPlayInterval);
            autoPlayInterval = setInterval(nextSlide, 4000);
        }

        function resetTimer() {
            clearInterval(autoPlayInterval);
            startAutoPlay();
        }

        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            nextSlide();
            resetTimer();
        });

        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            prevSlide();
            resetTimer();
        });

        window.addEventListener('resize', moveCarousel);
        startAutoPlay();
    }
});


/* =========================================
   ALT BAR AKTİF DURUM YÖNETİMİ
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    const page = path.split("/").pop(); // url'den dosya adını al (örn: index.html)

    // Tüm aktif sınıfları temizle
    document.querySelectorAll('.nav-item, .nav-center-btn').forEach(el => el.classList.remove('active'));

    // Sayfaya göre ikonu yak
    if (page === 'index.html' || page === '') {
        document.getElementById('navHome')?.classList.add('active');
    } else if (page.includes('market')) {
        document.getElementById('navMarket')?.classList.add('active');
    } else if (page.includes('analiz')) {
        document.getElementById('navAnaliz')?.classList.add('active');
    } else if (page.includes('tarif')) {
        document.getElementById('navRecipes')?.classList.add('active');
    } else if (page.includes('profil') || page.includes('giris') || page.includes('kayit')) {
        document.getElementById('navProfile')?.classList.add('active');
    }
});
/* =========================================
   ARIG - BLOG SİSTEMİ (LİSTELEME & DETAY)
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    const blogGrid = document.getElementById('blogGrid');
    // Eğer sayfada blogGrid yoksa (örn: market sayfasındaysak) bu kod çalışmasın
    if (!blogGrid) return; 

    /* --- 1. BLOG VERİ TABANI (Tüm Yazılar Burada) --- */
const blogData = [
    {
        id: 7,
        title: "Glutensiz Yaşam Artık Daha Kolay: Eti Pronot ile Hayatın Ritmini Yakala",
        cat: "yasam",
        catName: "Yaşam",
        time: 4,
        date: "13 Nis 2026",
        author: "Arıg Ekibi",
        img: "img/eti-pronot-blog.png",
        desc: "Eti Pronot ile glutensiz beslenmenin zorluklarını nasıl aşabileceğinizi ve günlük hayatınızı nasıl kolaylaştırabileceğinizi keşfedin.",
        tags: ["yasam", "beslenme", "eti"],
        content: `
            <p class="lead-text">Günümüzde sağlıklı beslenme, yalnızca bir trend olmaktan çıkıp birçok insan için bir yaşam biçimine dönüştü. Özellikle çölyak hastalığı, gluten intoleransı ya da bilinçli beslenme tercihleri nedeniyle glutensiz yaşamı benimseyen bireylerin sayısı her geçen gün artıyor.</p>
            <p>Ancak glutensiz beslenmeye geçmek her zaman kolay olmuyor. Market raflarında sınırlı seçenekler, alışkanlıkların değişmesi ve güvenilir ürün bulma zorluğu bu süreci zorlaştırabiliyor.</p>
            <p>İşte tam bu noktada <strong>Eti Pronot</strong> glutensiz ürünleri, hayatı kolaylaştıran güçlü bir çözüm sunuyor.</p>

            <h2>Glutensiz Yaşam Nedir ve Neden Önemlidir?</h2>
            <p>Gluten; buğday, arpa ve çavdar gibi tahıllarda bulunan bir proteindir. Çölyak hastalığı olan bireyler için gluten tüketimi bağışıklık sisteminin ince bağırsağa zarar vermesine neden olur. Bunun yanı sıra gluten hassasiyeti olan kişilerde de sindirim sorunları, şişkinlik, yorgunluk gibi etkiler görülebilir.</p>
            <p>Glutensiz yaşam;</p>
            <ul>
                <li>Sindirim sistemini rahatlatır</li>
                <li>Enerji seviyesini dengeler</li>
                <li>Şişkinlik ve rahatsızlık hissini azaltır</li>
                <li>Daha kontrollü ve bilinçli beslenmeyi destekler</li>
            </ul>
            <p>Ancak bu yaşam tarzının sürdürülebilir olması için doğru ürünlere ulaşmak kritik bir noktadır.</p>

            <h2>Glutensiz Beslenmede Karşılaşılan Zorluklar</h2>
            <p>Glutensiz yaşama yeni başlayan birçok kişi benzer zorluklarla karşılaşır:</p>
            <ul>
                <li>❌ Güvenilir ürün bulamama</li>
                <li>❌ Lezzet beklentisinin karşılanmaması</li>
                <li>❌ Atıştırmalık alternatiflerinin sınırlı olması</li>
                <li>❌ Dışarıda tüketim zorlukları</li>
                <li>❌ Sürekli etiket okuma ihtiyacı</li>
            </ul>
            <p>Bu noktada doğru marka ve doğru ürün seçimi, tüm süreci tamamen değiştirebilir.</p>

            <h2>Eti Pronot: Glutensiz Yaşamın Güvenilir Destekçisi</h2>
            <p>Türkiye’nin köklü markalarından <strong>Eti</strong> tarafından geliştirilen <strong>Eti Pronot</strong> serisi, glutensiz beslenme ihtiyacı olan bireyler için özel olarak üretilmiştir.</p>
            <p>Bu ürünler yalnızca “glutensiz” olmakla kalmaz; aynı zamanda lezzet, çeşitlilik ve pratiklik açısından da günlük hayatı kolaylaştırır.</p>

            <h2>Eti Pronot Ürünleri ile Günlük Hayat Nasıl Kolaylaşır?</h2>

            <h3>1. Güvenle Tüketim</h3>
            <p>Glutensiz beslenmede en önemli konu “güven”dir. Yanlış bir ürün tüketimi ciddi sağlık sorunlarına yol açabilir.</p>
            <p>Eti Pronot ürünleri:</p>
            <ul>
                <li>Gluten içermez</li>
                <li>Kontrollü üretim süreçlerinden geçer</li>
                <li>Güvenle tüketilebilecek şekilde sunulur</li>
            </ul>
            <p>Bu da kullanıcıya sürekli etiket okuma stresinden kurtulma imkanı sağlar.</p>

            <h3>2. Lezzetten Ödün Vermeden Glutensiz Beslenme</h3>
            <p>Glutensiz ürünlerin en büyük ön yargılarından biri “lezzetsiz” olmalarıdır. Ancak Eti Pronot bu algıyı tamamen değiştiriyor.</p>
            <ul>
                <li>Glutensiz bisküviler <i class="fa-solid fa-arrow-right"></i> çay saatlerinin vazgeçilmezi</li>
                <li>Kakaolu alternatifler <i class="fa-solid fa-arrow-right"></i> tatlı ihtiyacına çözüm</li>
                <li>Kraker çeşitleri <i class="fa-solid fa-arrow-right"></i> gün içinde hafif atıştırmalık</li>
            </ul>
            <p>Artık glutensiz beslenirken “tat alamama” gibi bir problem ortadan kalkıyor.</p>

            <h3>3. Günlük Rutine Uyum Sağlayan Pratiklik</h3>
            <p>Modern yaşam hızlı ve yoğun. Bu tempoda özel beslenme ihtiyaçlarını sürdürmek zor olabilir.</p>
            <p>Eti Pronot sayesinde:</p>
            <ul>
                <li>Çantana at, gün içinde tüket</li>
                <li>Ofiste, okulda, seyahatte rahatça kullan</li>
                <li>Ara öğünlerini planlamak kolaylaşır</li>
            </ul>
            <p>Yani glutensiz yaşam, ekstra bir yük olmaktan çıkar.</p>

            <h3>4. Çeşitlilik ile Monotonluğu Kırar</h3>
            <p>Glutensiz diyetlerin en zor taraflarından biri sürekli aynı şeyleri tüketmek zorunda kalmaktır.</p>
            <p>Eti Pronot ürünleri:</p>
            <ul>
                <li>Farklı tat seçenekleri sunar</li>
                <li>Tatlı ve tuzlu alternatifler içerir</li>
                <li>Günlük menüyü zenginleştirir</li>
            </ul>
            <p>Bu sayede beslenme rutini sıkıcı olmaktan çıkar, keyifli hale gelir.</p>

            <h3>5. Sosyal Hayatı Destekler</h3>
            <p>Glutensiz beslenen bireyler için en zor durumlardan biri sosyal ortamlardır.</p>
            <ul>
                <li>Arkadaş ortamında bir şey yiyememek</li>
                <li>Dışarıda alternatif bulamamak</li>
                <li>Sürekli açıklama yapmak zorunda kalmak</li>
            </ul>
            <p>Eti Pronot ürünleri sayesinde:</p>
            <ul>
                <li>Yanında güvenli bir alternatif taşıyabilirsin</li>
                <li>Sosyal ortamlarda daha rahat hissedersin</li>
                <li>Kendini kısıtlanmış hissetmezsin</li>
            </ul>

            <h2>Glutensiz Yaşam Bir Kısıtlama Değil, Yeni Bir Denge</h2>
            <p>Glutensiz beslenme çoğu kişi için başlangıçta zorlayıcı görünse de doğru ürünlerle bu süreç oldukça konforlu hale gelir.</p>
            <p>Eti Pronot, bu noktada sadece bir ürün serisi değil; aynı zamanda bir yaşam kolaylaştırıcısıdır.</p>

            <h2>Sonuç: Daha Rahat, Daha Güvenli, Daha Keyifli Bir Yaşam</h2>
            <p>Glutensiz yaşam; doğru ürünler olmadan zor, doğru tercihlerle ise son derece sürdürülebilir bir yaşam biçimidir.</p>
            <p><strong>Eti Pronot</strong> ürünleri ile:</p>
            <ul>
                <li>Güvenle beslenebilir</li>
                <li>Günlük hayatını kolaylaştırabilir</li>
                <li>Lezzetten ödün vermeden yaşamına devam edebilirsin</li>
            </ul>

            <blockquote>
                "Unutma, önemli olan sadece ne yemediğin değil; nasıl ve ne kadar keyifle yaşadığındır."
            </blockquote>
        `
    },
    {
        id: 8,
        title: "Şehrinize Sağlık ve Lezzet Taşıyoruz: Glutensiz Yaşam Karavanı'nda Sizi Neler Bekliyor?",
        cat: "yasam",
        catName: "Yaşam",
        time: 5,
        date: "14 Nis 2026",
        author: "Arıg Ekibi",
        img: "img/karavanblog.png",
        desc: "Arıg ve Eti işbirliğiyle 81 ili gezen Glutensiz Karavan'ın kapılarını aralıyoruz! Ürün tadımlarından diyetisyen desteğine kadar içeride sizi bekleyen sürprizleri keşfedin.",
        tags: ["yasam", "etkinlik", "eti"],
        content: `
            <p class="lead-text">Çölyaklılar ve glutensiz beslenenler için güvenilir gıdaya ulaşmanın bazen ne kadar zorlayıcı olabildiğini biliyoruz. Bu engelleri ortadan kaldırmak ve farkındalığı Türkiye'nin dört bir yanına yaymak için <strong>Arıg ve Eti</strong> güçlerini birleştirdi: Glutensiz Yaşam Karavanı yola çıktı!</p>
            <p>Hedefimiz tam 81 ili karış karış gezerek, güvenilir lezzetleri ve uzman desteğini doğrudan sizin şehrinize, mahallenize getirmek. Peki, bu özel karavan şehrinize geldiğinde kapıdan içeri adım attığınızda sizi neler bekliyor? Gelin, karavan deneyimine yakından bakalım.</p>

            <h2>Karavanın Kapılarını Aralıyoruz: İçeride Neler Var?</h2>
            <p>Karavanımız sadece ürün dağıtılan bir araç değil; öğrenerek, eğlenerek ve güvenerek vakit geçirebileceğiniz interaktif bir yaşam alanıdır.</p>

            <h3>1. Sıfır Çapraz Bulaşma, %100 Lezzet: Tadım Alanı</h3>
            <p>En büyük korkunun <strong>çapraz bulaşma</strong> olduğunu biliyoruz. Karavanımızdaki tadım alanı, bu riski sıfırlayan tamamen izole bir ortam olarak tasarlandı. Eti Pronot'un ayrı üretim hatlarında, uluslararası sertifikalarla üretilen yepyeni çölyak dostu lezzetlerini ilk kez burada güvenle deneyimleyebilirsiniz.</p>
            <ul>
                <li>Tatlı krizleri için Kakaolu Kurabiye</li>
                <li>Çay saatleri için Fındıklı Kakaolu Kek</li>
                <li>Ara öğünler için Zeytinli Bisküvi ve Tahıl Barları</li>
            </ul>

            <h3>2. Ücretsiz Uzman Diyetisyen ve AI Desteği</h3>
            <p>Glutensiz yaşama yeni adım atanların aklındaki soru işaretlerini gidermek için uzmanlarımız karavanda sizi bekliyor. İster yüz yüze, ister daha sonra online olarak uzman diyetisyenlerimizden ücretsiz danışmanlık alabilirsiniz.</p>
            <ul>
                <li><strong>Dyt. Elif Yılmaz:</strong> Yeni tanı süreçleri ve ürün okuryazarlığı</li>
                <li><strong>Dyt. Merve Kaya:</strong> Okul beslenmesi ve aile içi mutfak düzeni</li>
                <li><strong>Dyt. Burak Demir:</strong> Sosyal hayatta ve dışarıda glutensiz beslenme</li>
            </ul>
            <p>Vaktiniz darsa, karavanın içindeki kiosklarda yer alan <strong>AI Diyetisyen Asistanımıza</strong> kilonuzu ve hedeflerinizi girerek saniyeler içinde size özel mini bir diyet planı oluşturabilirsiniz.</p>

            <h3>3. Gluten Dedektifi: Eğlenirken Öğrenin</h3>
            <p>Özellikle çocukların (ve elbette yetişkinlerin) bayılacağı interaktif oyun alanımıza mutlaka uğramalısınız. "Gluten Dedektifi" oyunuyla günlük hayattaki gizli gluten kaynaklarını bulmayı öğrenecek, oyunu başarıyla tamamlarsanız sürpriz <strong>Eti Pronot hediye paketleri</strong> kazanacaksınız.</p>

            <h3>4. 3D Glutensiz Yaşam Kataloğu (Bilgi Standı)</h3>
            <p>Beslenmeden mutfak düzenine, dışarıda yemek yerken sorulması gerekenlerden seyahat ipuçlarına kadar her şeyi barındıran dijital ve fiziksel bilgi standımız sayesinde glutensiz yaşamın tüm şifrelerini öğrenebilirsiniz.</p>

            <h2>Sürpriz Kutu ve Canlı Rota Takibi</h2>
            <p>Uygulamamız üzerinden karavanın <strong>Canlı Konumunu</strong> anlık olarak takip edebilir, şehrinize ne zaman geleceğini (örneğin Eskişehir, Bursa rotalarını) önceden görebilirsiniz. Ayrıca uygulamadaki "Sürpriz Kutu"yu açarak kazandığınız hediye kodunu, karavana geldiğinizde gösterip hediyenizi anında teslim alabilirsiniz.</p>

            <blockquote>
                "Glutensiz yaşam bir kısıtlama değil, doğru adımlarla atılan sağlıklı bir başlangıçtır. Şehrinize geldiğimizde omuz omuza, güvenle gülümsemek için karavanımızda görüşmek üzere!"
            </blockquote>
        `
    },
    {
        id: 1,
        title: "Çapraz Bulaş Nedir ve Nasıl Önlenir?",
        cat: "rehber",
        catName: "Rehber",
        time: 5,
        date: "20 Haz 2025",
        author: "Gıda Müh. Caner Erkin",
        img: "img/blog1.png",
        desc: "Evde glutensiz yemek pişirirken yapılan en yaygın hatalar ve çözümleri.",
        tags: ["yeni", "colyak", "rehber"],
        content: `
            <p class="lead-text">Glutensiz beslenmeye geçen birçok kişi için en büyük risklerden biri <strong>çapraz bulaştır</strong>...</p>
            <p>Çapraz bulaş, glutensiz beslenmenin en gözden kaçan ama en kritik konularından biridir.</p>
        `
    },
    {
        id: 2,
        title: "Etiket Okuma Sanatı: Gluten Free Ürünlerde Gizli Kodlar",
        cat: "rehber",
        catName: "Rehber",
        time: 6,
        date: "22 Haz 2025",
        author: "Dyt. Ece Yılmaz",
        img: "img/blog2.png",
        desc: "Paketli gıdaların arkasındaki gizli tehlikeleri ve güvenli seçim yapmanın püf noktalarını öğrenin.",
        tags: ["etiket", "rehber", "yeni"],
        content: `<p class="lead-text">Glutensiz beslenmeye geçmek sadece “gluten içermez” yazısını aramakla bitmez...</p>`
    },
    {
        id: 3,
        title: "Glutensiz Diyete Geçerken Yapılan 7 Yaygın Hata",
        cat: "rehber",
        catName: "Rehber",
        time: 6,
        date: "28 Haz 2025",
        author: "Dyt. Ece Yılmaz",
        img: "img/blog3.png",
        desc: "Beklenen faydayı sağlamak ve sağlık sorunlarından kaçınmak için bu 7 hataya dikkat edin.",
        tags: ["yeni", "rehber", "saglik"],
        content: `<p class="lead-text">Glutensiz diyete başlamak, özellikle çölyak hastaları...</p>`
    },
    {
        id: 4,
        title: "Gluten Hassasiyeti ve Çölyak Arasındaki Fark Nedir?",
        cat: "saglik",
        catName: "Sağlık",
        time: 7,
        date: "25 Haz 2025",
        author: "Dr. Selim Kaya",
        img: "img/blog4.png",
        desc: "Belirtiler benzer olsa da, nedenleri ve etkileri farklıdır. İşte iki durum arasındaki kritik farklar.",
        tags: ["colyak", "saglik", "rehber"],
        content: `<p class="lead-text">Glutenle ilgili yaşanan sağlık sorunları çoğu zaman tek bir başlık altında toplanır...</p>`
    },
    {
        id: 5,
        title: "Çölyaklı Çocuklar İçin Okul Beslenmesi",
        cat: "yasam",
        catName: "Yaşam",
        time: 5,
        date: "05 Haz 2025",
        author: "Dyt. Ece Yılmaz",
        img: "img/blog5.png",
        desc: "Okul çağındaki çocuklar için güvenli, sürdürülebilir ve lezzetli beslenme çantası hazırlama rehberi.",
        tags: ["yeni", "cocuk", "beslenme"],
        content: `<p class="lead-text">Okul çağındaki çölyaklı çocuklar için beslenme...</p>`
    },
    {
        id: 6,
        title: "Glutensiz Diyet ve Spor Performansı",
        cat: "saglik",
        catName: "Spor",
        time: 4,
        date: "01 Haz 2025",
        author: "Spor Eğitmeni Mert Demir",
        img: "img/blog6.png",
        desc: "Sporcular için enerji kaynakları, performans etkisi ve doğru beslenme stratejileri.",
        tags: ["beslenme", "spor", "saglik"],
        content: `<p class="lead-text">Son yıllarda glutensiz diyet, sadece çölyak hastaları değil...</p>`
    }
];

    /* --- 2. LİSTELEME VE FİLTRELEME MANTIĞI --- */
    const searchInput = document.getElementById('blogSearchInput');
    const catSelect = document.getElementById('catFilter');
    const timeSelect = document.getElementById('timeFilter');
    const loadMoreBtn = document.getElementById('btnLoadMoreBlog');
    const emptyState = document.getElementById('blogEmptyState');
    const resetBtn = document.getElementById('resetBlogFilters');

    let visibleCount = 6;
    let currentFilters = { search: '', cat: 'all', time: 'all', tag: '' };

    function renderBlog() {
        blogGrid.innerHTML = '';
        
        // Filtrele
        const filtered = blogData.filter(post => {
            const matchSearch = post.title.toLowerCase().includes(currentFilters.search) || post.desc.toLowerCase().includes(currentFilters.search);
            const matchCat = currentFilters.cat === 'all' || post.cat === currentFilters.cat;
            const matchTag = currentFilters.tag === '' || post.tags.includes(currentFilters.tag);
            
            let matchTime = true;
            if(currentFilters.time === 'short') matchTime = post.time <= 3;
            if(currentFilters.time === 'medium') matchTime = post.time > 3 && post.time <= 6;
            if(currentFilters.time === 'long') matchTime = post.time > 6;

            return matchSearch && matchCat && matchTime && matchTag;
        });

        // Boş Durum Kontrolü
        if(filtered.length === 0) {
            if(emptyState) emptyState.style.display = 'block';
            if(loadMoreBtn) loadMoreBtn.style.display = 'none';
            return;
        } else {
            if(emptyState) emptyState.style.display = 'none';
        }

        // Ekrana Bas
        const toShow = filtered.slice(0, visibleCount);
        
        toShow.forEach(post => {
            const card = document.createElement('article');
            card.className = 'pro-blog-card';
            // Tıklayınca detay sayfasına ID ile git
            card.onclick = () => window.location.href = `blog-detay.html?id=${post.id}`;
            
            card.innerHTML = `
                <div class="pbc-img">
                    <img src="${post.img}" alt="${post.title}">
                    <span class="pbc-badge">${post.catName}</span>
                </div>
                <div class="pbc-body">
                    <div class="pbc-meta">
                        <span><i class="fa-regular fa-clock"></i> ${post.time} dk okuma</span>
                    </div>
                    <h3>${post.title}</h3>
                    <p>${post.desc}</p>
                    <div class="pbc-footer">
                        <span class="read-more-txt">Oku <i class="fa-solid fa-arrow-right"></i></span>
                    </div>
                </div>
            `;
            blogGrid.appendChild(card);
        });

        // Load More Butonu Göster/Gizle
        if(loadMoreBtn) {
            loadMoreBtn.style.display = (visibleCount >= filtered.length) ? 'none' : 'inline-block';
        }
    }

    /* --- 3. EVENT LISTENER'LAR (Olay Dinleyicileri) --- */
    if(searchInput) searchInput.addEventListener('input', (e) => { currentFilters.search = e.target.value.toLowerCase(); visibleCount=6; renderBlog(); });
    if(catSelect) catSelect.addEventListener('change', (e) => { currentFilters.cat = e.target.value; visibleCount=6; renderBlog(); });
    if(timeSelect) timeSelect.addEventListener('change', (e) => { currentFilters.time = e.target.value; visibleCount=6; renderBlog(); });
    
    // Tag (Etiket) ile filtreleme fonksiyonu (Global yapılmalı ki HTML onclick çalışsın)
    window.filterByTag = function(tag, btnElement) {
        currentFilters.tag = (currentFilters.tag === tag) ? '' : tag;
        
        document.querySelectorAll('.bh-chip').forEach(c => c.classList.remove('active'));
        if(currentFilters.tag !== '') {
            btnElement.classList.add('active');
        }
        
        visibleCount = 6;
        renderBlog();
        // Sayfayı filtre barına kaydır
        const bar = document.getElementById('blogFilterBar');
        if(bar) bar.scrollIntoView({behavior:'smooth'});
    };

    if(resetBtn) resetBtn.addEventListener('click', () => {
        currentFilters = { search: '', cat: 'all', time: 'all', tag: '' };
        if(searchInput) searchInput.value = ''; 
        if(catSelect) catSelect.value = 'all'; 
        if(timeSelect) timeSelect.value = 'all';
        document.querySelectorAll('.bh-chip').forEach(c => c.classList.remove('active'));
        renderBlog();
    });

    if(loadMoreBtn) loadMoreBtn.addEventListener('click', () => { visibleCount += 3; renderBlog(); });

    // Sayfa açılınca çalıştır
    renderBlog();
});
/* =========================================
   ARIG - BLOG SİSTEMİ (LİSTELEME & DETAY)
   ========================================= */

const blogGrid = document.getElementById('blogGrid');

    /* --- 1. BLOG VERİ TABANI (Tüm Yazılar Burada) --- */
    const blogData = [
        
            {
            id: 1,
            title: "Çapraz Bulaş Nedir ve Nasıl Önlenir?",
            cat: "rehber",
            catName: "Rehber",
            time: 5,
            date: "20 Haz 2025",
            author: "Gıda Müh. Caner Erkin",
            img: "img/blog1.png",
            desc: "Evde glutensiz yemek pişirirken yapılan en yaygın hatalar ve çözümleri.",
            tags: ["yeni", "colyak", "rehber"],
            content: `
                <p class="lead-text">Glutensiz beslenmeye geçen birçok kişi için en büyük risklerden biri <strong>çapraz bulaştır</strong>. Özellikle çölyak hastaları ve gluten hassasiyeti olan bireyler için fark edilmeden gerçekleşen bu durum, ciddi sağlık sorunlarına yol açabilir. Peki çapraz bulaş nedir ve günlük hayatta nasıl önlenir?</p>

                <h2>Çapraz Bulaş Nedir?</h2>
                <p>Çapraz bulaş, gluten içeren bir gıdanın; gluten içermeyen bir gıdaya, yüzeye veya mutfak ekipmanına temas etmesi sonucu glutenin istemeden bulaşmasıdır.</p>
                <p>Bu temas iki şekilde gerçekleşebilir:</p>
                <ul>
                    <li><strong>Doğrudan Temas:</strong> Aynı yüzey, aynı ekipman veya araç gereçlerin kullanılması.</li>
                    <li><strong>Dolaylı Temas:</strong> Eller, hava yoluyla taşınan un tozları veya saklama kapları aracılığıyla.</li>
                </ul>
                <p><em><strong>Önemli:</strong> Çok küçük miktarda gluten bile çölyak hastalarında bağışıklık tepkisini tetikleyebilir.</em></p>

                <h2>Çapraz Bulaş En Sık Nerelerde Olur?</h2>

                <h3>🍞 Mutfakta</h3>
                <ul>
                    <li>Aynı ekmek kızartma makinesinin kullanılması.</li>
                    <li>Aynı bıçakla hem normal hem de glutensiz ekmeğin kesilmesi.</li>
                    <li>Gözenekli yapısı nedeniyle gluten tutan tahta kaşıklar ve ortak kesme tahtaları.</li>
                </ul>

                <h3>🍽 Dışarıda Yemek Yerken</h3>
                <ul>
                    <li>Patates kızartmasının, pane harçlı ürünlerle aynı yağda kızartılması.</li>
                    <li>Ortak pişirme alanları ve ızgaralar.</li>
                    <li>“Glutensiz” etiketi olsa bile mutfakta ayrım yapılmaması.</li>
                </ul>

                <h3>🛒 Market ve Ev Ortamında</h3>
                <ul>
                    <li>Açık ürün reyonları (Kuruyemiş, baharat vb.).</li>
                    <li>Dolapta yan yana saklanan, ağzı açık gıdalar.</li>
                    <li>Glutenli unların havaya karışarak diğer ürünlere yapışması.</li>
                </ul>

                <h2>Çapraz Bulaş Neden Bu Kadar Önemlidir?</h2>
                <p>Çapraz bulaş hafife alınacak bir durum değildir ve şunlara yol açabilir:</p>
                <ul>
                    <li>Çölyak hastalarında ince bağırsak hasarına (Villus atrofisi).</li>
                    <li>Gluten hassasiyetinde şişkinlik, baş ağrısı ve kronik yorgunluğa.</li>
                    <li>Uzun vadede vitamin ve mineral emilim bozukluklarına.</li>
                </ul>
                <p>Bu yüzden “az gluten” ya da “bir kereden bir şey olmaz” yaklaşımı tıbbi olarak geçerli değildir.</p>

                <h2>Çapraz Bulaş Nasıl Önlenir?</h2>

                <h3>✅ Evde Alınabilecek Önlemler</h3>
                <ul>
                    <li>Glutensiz ürünler için <strong>ayrı kesme tahtası ve bıçak</strong> kullanın (Mümkünse renk kodlaması yapın).</li>
                    <li>Ekmek kızartma makinesini ayırın veya "tost torbası" (toaster bag) kullanın.</li>
                    <li>Unlu işlemleri (yufka, hamur vb.) en sona bırakın ve ortamı iyice havalandırın.</li>
                    <li>Mutfak tezgahlarını işlem öncesi ve sonrası sirkeli su ile silin.</li>
                </ul>

                <h3>✅ Dışarıda Yemek Yerken</h3>
                <ul>
                    <li>Sadece “Glutensiz var mı?” değil, <strong>“Çapraz bulaş önlemi alıyor musunuz?”</strong> diye sorun.</li>
                    <li>Ortak kızartma yağı kullanılıp kullanılmadığını mutlaka öğrenin.</li>
                    <li>Menüde "Çölyak Dostu" ibaresi olan sertifikalı yerleri tercih edin.</li>
                </ul>

                <h3>✅ Market Alışverişinde</h3>
                <ul>
                    <li>Üzerinde "Gluten İçermez" ibaresi veya sertifikası olan ürünleri seçin.</li>
                    <li>Riskli açık ürünlerden (açık bakliyat, baharat) kaçının.</li>
                    <li>Paketlerin hasarsız ve kapalı olduğundan emin olun.</li>
                </ul>

                <h2>Çapraz Bulaş = Gizli Gluten</h2>
                <p>Bir ürünün içeriği kağıt üzerinde glutensiz olsa bile, üretim veya hazırlık sürecinde çapraz bulaşa maruz kalmış olabilir. Bu nedenle sadece içeriğe değil, <strong>üretim sürecine</strong> de dikkat etmek gerekir.</p>

                <h2>Sonuç</h2>
                <p>Çapraz bulaş, glutensiz beslenmenin en gözden kaçan ama en kritik konularından biridir. Bilinçli olmak, doğru soruları sormak ve küçük önlemler almak; sağlıklı bir glutensiz yaşamın temelini oluşturur.</p>

                <blockquote>
                    "Unutma: Glutensiz yaşam sadece ne yediğinle değil, <strong>nasıl hazırlandığıyla</strong> da ilgilidir."
                </blockquote>
            `
        },
       {
            id: 2,
            title: "Etiket Okuma Sanatı: Gluten Free Ürünlerde Gizli Kodlar",
            cat: "rehber",
            catName: "Rehber",
            time: 6,
            date: "22 Haz 2025",
            author: "Dyt. Ece Yılmaz",
            img: "img/blog2.png",
            desc: "Paketli gıdaların arkasındaki gizli tehlikeleri ve güvenli seçim yapmanın püf noktalarını öğrenin.",
            tags: ["etiket", "rehber", "yeni"],
            content: `
                <p class="lead-text">Glutensiz beslenmeye geçmek sadece “gluten içermez” yazısını aramakla bitmez. Paketli gıdaların arkasındaki küçük yazılar, çoğu zaman büyük riskler barındırır. <strong>Etiket okuma</strong>, glutensiz yaşamın en kritik becerilerinden biridir. Bu yazıda gluten free ürünlerde sık karşılaşılan gizli kodları, dikkat edilmesi gereken ifadeleri ve güvenli seçim yapmanın yollarını ele alıyoruz.</p>

                <h2>Neden Etiket Okumak Bu Kadar Önemli?</h2>
                <p>Gluten; sadece ekmek, makarna veya unlu mamullerde değil; <strong>soslardan şekerlemelere, baharat karışımlarından işlenmiş et ürünlerine</strong> kadar birçok yerde gizlenebilir.</p>
                <p>Özellikle çölyak hastaları için:</p>
                <ul>
                    <li>Çok küçük miktarda gluten bile bağışıklık tepkisini tetikleyebilir.</li>
                    <li>“Doğal” veya “sağlıklı” ibareleri güvenli olduğu anlamına gelmez.</li>
                </ul>
                <p>Bu yüzden içerik listesi <strong>mutlaka</strong> okunmalıdır.</p>

                <h2>Gluten İçerebilecek Gizli İfadeler</h2>
                <p>Aşağıdaki terimler gluten içerebilir veya risklidir:</p>
                <ul>
                    <li>Buğday nişastası</li>
                    <li>Arpa maltı / malt özü</li>
                    <li>Maltodekstrin (kaynağı belirtilmiyorsa)</li>
                    <li>Modifiye nişasta (kaynağı belirtilmeli)</li>
                    <li>Bitkisel protein (özellikle hidrolize edilmişse)</li>
                    <li>Soya sosu (glutensiz ibaresi yoksa)</li>
                </ul>
                <p><em><strong>⚠️ Not:</strong> Bu ifadeler her zaman gluten içermez; ancak kaynak belirtilmiyorsa risklidir.</em></p>

                <h2>“Gluten İçermez” Ne Demek?</h2>
                <p>Bir ürünün üzerinde <strong>“Gluten İçermez”</strong> ifadesi bulunması, genellikle ürünün:</p>
                <ul>
                    <li>20 ppm (milyonda 20 parça) altında gluten içerdiği,</li>
                    <li>Çölyak hastaları için güvenli kabul edildiği</li>
                </ul>
                <p>anlamına gelir. Ancak burada da dikkat edilmesi gereken bir nokta var:</p>

                <h3>“İz Miktarda Gluten İçerebilir” Uyarısı</h3>
                <p>Bu ifade:</p>
                <ul>
                    <li>Ürünün aynı hatta glutenli ürünlerle üretildiğini,</li>
                    <li>Çapraz bulaş riski olabileceğini gösterir.</li>
                </ul>
                <p>👉 <strong>Öneri:</strong> Çölyak hastaları için önerilmez, gluten hassasiyeti olanlar için risk değerlendirmesi gerektirir.</p>

                <h2>Sertifikalar ve Logolar Ne Anlatır?</h2>
                <p>Etiketlerde yer alan bazı logolar güvenilirlik açısından önemlidir:</p>
                <ul>
                    <li><strong>Çapraz çizilmiş başak sembolü</strong></li>
                    <li>Uluslararası veya yerel çölyak derneklerinin onayları</li>
                    <li>Bağımsız test kuruluşlarının sertifikaları</li>
                </ul>
                <p>Bu logolar, ürünün sadece içeriğinin değil, <strong>üretim sürecinin de denetlendiğini</strong> gösterir.</p>

                <h2>Etiket Okurken Kendine Sorman Gereken 5 Soru</h2>
                <ol>
                    <li>İçerik listesinde buğday, arpa, çavdar var mı?</li>
                    <li>Belirsiz terimler (nişasta, maltodekstrin) açıklanmış mı?</li>
                    <li>“Gluten içermez” ifadesi açıkça yazıyor mu?</li>
                    <li>Çapraz bulaş uyarısı var mı?</li>
                    <li>Güvenilir bir sertifika veya logo bulunuyor mu?</li>
                </ol>
                <p>Bu 5 soruya net cevap veremiyorsan, ürünü sepete ekleme.</p>

                <h2>Yeni Başlayanlar İçin Küçük Bir İpucu</h2>
                <p>Başlangıçta etiket okumak yorucu ve kafa karıştırıcı olabilir. Zamanla:</p>
                <ul>
                    <li>Güvenilir markaları tanırsın.</li>
                    <li>Riskli terimleri otomatik fark etmeye başlarsın.</li>
                    <li>Alışveriş süren kısalır.</li>
                </ul>
                <p>Glutensiz yaşam bir kısıtlama değil, <strong>bilinçli seçim sürecidir</strong>.</p>

                <h2>Sonuç</h2>
                <p>Etiket okuma sanatı, glutensiz yaşamın gizli anahtarıdır. Küçük yazılar, büyük farklar yaratır. Bilgiyle donanmış bir tüketici olmak; sağlığını korumanın en güçlü yoludur.</p>

                <blockquote>
                    "Unutma: Gerçek gluten free yaşam, paketin önünde değil, <strong>arkasında</strong> başlar."
                </blockquote>
            `
        },
       {
            id: 3,
            title: "Glutensiz Diyete Geçerken Yapılan 7 Yaygın Hata",
            cat: "rehber",
            catName: "Rehber",
            time: 6,
            date: "28 Haz 2025",
            author: "Dyt. Ece Yılmaz",
            img: "img/blog3.png",
            desc: "Beklenen faydayı sağlamak ve sağlık sorunlarından kaçınmak için bu 7 hataya dikkat edin.",
            tags: ["yeni", "rehber", "saglik"],
            content: `
                <p class="lead-text">Glutensiz diyete başlamak, özellikle çölyak hastaları ve gluten hassasiyeti olan bireyler için önemli bir adımdır. Ancak bu süreçte yapılan bazı yaygın hatalar, beklenen faydayı sağlamadığı gibi sağlık sorunlarına da yol açabilir. Bu yazıda glutensiz diyete geçerken en sık yapılan <strong>7 hatayı</strong> ve nasıl kaçınılacağını ele alıyoruz.</p>

                <h2>1️⃣ Sadece “Glutensiz” Etiketine Güvenmek</h2>
                <p>Bir ürünün üzerinde “glutensiz” yazması her zaman yeterli değildir. Aşağıdaki detaylar gözden kaçabilir:</p>
                <ul>
                    <li>Çapraz bulaş riski</li>
                    <li>Üretim hattı bilgisi</li>
                    <li>Sertifika eksikliği</li>
                </ul>
                <p><strong>Ne Yapılmalı?</strong> Etiketin tamamı okunmalı, güvenilir sertifikalar kontrol edilmelidir.</p>

                <h2>2️⃣ Çapraz Bulaşı Göz Ardı Etmek</h2>
                <p>Evde veya dışarıda glutensiz beslenirken yapılan en büyük hatalardan biri çapraz bulaşı önemsememektir.</p>
                <ul>
                    <li>Aynı kesme tahtası</li>
                    <li>Ortak kızartma yağı</li>
                    <li>Paylaşılan mutfak ekipmanları</li>
                </ul>
                <p>Bu durumlar glutensiz bir öğünü riskli hale getirebilir.</p>
                <p><strong>Ne Yapılmalı?</strong> Glutensiz ürünler için ayrı mutfak ekipmanları kullanılmalıdır.</p>

                <h2>3️⃣ Glutensiz Paketli Ürünleri Sınırsız Tüketmek</h2>
                <p>“Glutensiz” her zaman “sağlıklı” anlamına gelmez. Birçok glutensiz paketli ürün:</p>
                <ul>
                    <li>Yüksek şeker</li>
                    <li>Düşük lif</li>
                    <li>Yüksek işlenmiş içerik</li>
                </ul>
                <p>barındırabilir.</p>
                <p><strong>Ne Yapılmalı?</strong> Doğal ve az işlenmiş gıdalar tercih edilmelidir.</p>

                <h2>4️⃣ Karbonhidratı Tamamen Kesmek</h2>
                <p>Gluten içeren tahılları hayatından çıkaran birçok kişi, karbonhidratı tamamen bırakma hatasına düşer. Bu durum:</p>
                <ul>
                    <li>Enerji düşüklüğü</li>
                    <li>Halsizlik</li>
                    <li>Odaklanma sorunları</li>
                </ul>
                <p>yaratabilir.</p>
                <p><strong>Ne Yapılmalı?</strong> Pirinç, patates, kinoa, karabuğday gibi glutensiz karbonhidratlar diyete eklenmelidir.</p>

                <h2>5️⃣ Etiket Okuma Alışkanlığı Kazanmamak</h2>
                <p>Başlangıçta etiket okumak zorlayıcı gelebilir ancak bu alışkanlık kazanılmadığında risk artar.</p>
                <p><strong>Ne Yapılmalı?</strong> Belirsiz terimler, katkı maddeleri ve uyarılar mutlaka kontrol edilmelidir.</p>

                <h2>6️⃣ Kendi Kendine Tanı Koymak</h2>
                <p>Belirtiler benzer olduğu için birçok kişi doktora danışmadan glutensiz diyete geçer. Bu durum:</p>
                <ul>
                    <li>Yanlış tanı</li>
                    <li>Gereksiz kısıtlamalar</li>
                    <li>Besin eksiklikleri</li>
                </ul>
                <p>ile sonuçlanabilir.</p>
                <p><strong>Ne Yapılmalı?</strong> Tanı süreci mutlaka uzman hekim kontrolünde yürütülmelidir.</p>

                <h2>7️⃣ Sosyal ve Psikolojik Boyutu Göz Ardı Etmek</h2>
                <p>Glutensiz diyet sadece fiziksel değil, sosyal ve psikolojik bir süreçtir. Hazırlıksız olmak:</p>
                <ul>
                    <li>Sosyal ortamlarda zorlanmaya</li>
                    <li>Motivasyon kaybına</li>
                </ul>
                <p>neden olabilir.</p>
                <p><strong>Ne Yapılmalı?</strong> Alternatifler önceden planlanmalı, yakın çevre bilgilendirilmelidir.</p>
            `
        },
        {
            id: 4,
            title: "Gluten Hassasiyeti ve Çölyak Arasındaki Fark Nedir?",
            cat: "saglik",
            catName: "Sağlık",
            time: 7,
            date: "25 Haz 2025",
            author: "Dr. Selim Kaya",
            img: "img/blog4.png",
            desc: "Belirtiler benzer olsa da, nedenleri ve etkileri farklıdır. İşte iki durum arasındaki kritik farklar.",
            tags: ["colyak", "saglik", "rehber"],
            content: `
                <p class="lead-text">Glutenle ilgili yaşanan sağlık sorunları çoğu zaman tek bir başlık altında toplanır. Oysa <strong>gluten hassasiyeti</strong> ile <strong>çölyak hastalığı</strong> aynı şey değildir. Belirtiler benzer olsa da, nedenleri, tanı süreçleri ve yaşam boyu etkileri farklıdır.</p>

                <h2>Gluten Nedir?</h2>
                <p>Gluten; buğday, arpa ve çavdarda bulunan bir protein grubudur. Hamurun elastik yapısını sağlar ancak bazı kişilerde sindirim ve bağışıklık sistemi sorunlarına yol açabilir.</p>

                <h2>Çölyak Hastalığı Nedir?</h2>
                <p>Çölyak, genetik temelli <strong>otoimmün</strong> bir hastalıktır. Gluten tüketildiğinde bağışıklık sistemi ince bağırsağa saldırır ve besin emilimini sağlayan villuslara zarar verir.</p>
                
                <h3>Özellikleri:</h3>
                <ul>
                    <li>Genetik yatkınlıkla ilişkilidir ve ömür boyu sürer.</li>
                    <li>Çok küçük miktarda (eser) gluten bile zararlıdır.</li>
                    <li>Tek tedavisi ömür boyu sıkı glutensiz diyettir.</li>
                </ul>

                <h2>Gluten Hassasiyeti Nedir?</h2>
                <p>Non-çölyak gluten hassasiyeti; çölyak testlerinin negatif çıkmasına ve bağırsak hasarı görülmemesine rağmen, gluten tüketildiğinde rahatsızlık hissi oluşması durumudur.</p>

                <h3>Özellikleri:</h3>
                <ul>
                    <li>Otoimmün değildir, bağırsakta kalıcı hasar bırakmaz.</li>
                    <li>Belirtiler gluten kesildiğinde hızla azalır.</li>
                    <li>Kişiye göre tolerans seviyesi değişebilir.</li>
                </ul>

                <h2>Karşılaştırma Tablosu</h2>
                <div class="table-responsive">
                    <table class="blog-table">
                        <thead>
                            <tr>
                                <th>Özellik</th>
                                <th>Çölyak Hastalığı</th>
                                <th>Gluten Hassasiyeti</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Hastalık Türü</strong></td>
                                <td>Otoimmün Hastalık</td>
                                <td>Sindirim Sistemi Hassasiyeti</td>
                            </tr>
                            <tr>
                                <td><strong>Bağırsak Hasarı</strong></td>
                                <td>Var (Villus Atrofisi)</td>
                                <td>Yok</td>
                            </tr>
                            <tr>
                                <td><strong>Tanı Yöntemi</strong></td>
                                <td>Kan Testi & Biyopsi</td>
                                <td>Dışlama Yöntemi</td>
                            </tr>
                            <tr>
                                <td><strong>Gluten Toleransı</strong></td>
                                <td>Sıfır Tolerans</td>
                                <td>Düşük Miktarlar Tolere Edilebilir</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h2>Yaygın Belirtiler</h2>
                <p>Her iki durumda da belirtiler benzerlik gösterebilir:</p>
                <ul>
                    <li>Kronik ishal veya kabızlık, şişkinlik ve gaz.</li>
                    <li>Karın ağrısı, mide bulantısı.</li>
                    <li>Halsizlik, baş ağrısı ve "beyin sisi" (odaklanma güçlüğü).</li>
                    <li>Çölyak'ta ek olarak: Demir eksikliği, cilt döküntüleri.</li>
                </ul>

                <div class="alert-box">
                    <strong>⚠️ Önemli Uyarı:</strong> Tanı konulmadan gluteni tamamen kesmek, çölyak testlerinin yanlış sonuç vermesine neden olabilir. Önce doktorunuza danışın.
                </div>

                <h2>Glutensiz Diyet Herkes İçin Gerekli mi?</h2>
                <p>Hayır. Glutensiz diyet çölyak hastaları için <strong>zorunlu</strong>, hassasiyeti olanlar için <strong>faydalıdır</strong>. Ancak sağlıklı bireyler için zorunlu değildir ve bilinçsiz yapıldığında lif/vitamin eksikliğine yol açabilir.</p>
            `
        },
        {
            id: 5,
            title: "Çölyaklı Çocuklar İçin Okul Beslenmesi",
            cat: "yasam",
            catName: "Yaşam",
            time: 5,
            date: "05 Haz 2025",
            author: "Dyt. Ece Yılmaz",
            img: "img/blog5.png",
            desc: "Okul çağındaki çocuklar için güvenli, sürdürülebilir ve lezzetli beslenme çantası hazırlama rehberi.",
            tags: ["yeni", "cocuk", "beslenme"],
            content: `
                <p class="lead-text">Okul çağındaki çölyaklı çocuklar için beslenme, sadece ne yendiğiyle değil; nasıl hazırlandığı, nerede saklandığı ve kimlerle paylaşıldığıyla da ilgilidir. Doğru planlama yapılmadığında çapraz bulaş riski artar ve çocuk hem fiziksel hem de duygusal olarak zorlanabilir.</p>

                <h2>Okul Ortamında Karşılaşılan Zorluklar</h2>
                <p>Okul, çocukların ev dışındaki en önemli yaşam alanıdır ancak çölyaklı çocuklar için bazı riskler barındırır:</p>
                <ul>
                    <li>Kantin ve yemekhanelerde sınırlı glutensiz seçenek olması.</li>
                    <li>Mutfak ve servis alanlarında çapraz bulaş riski.</li>
                    <li>Öğretmen ve arkadaşların çölyak konusuna yabancı olması.</li>
                    <li>Çocuğun kendini arkadaşlarından dışlanmış hissetmesi.</li>
                </ul>
                <p>Bu zorluklar doğru bilgilendirme ve hazırlıkla büyük ölçüde azaltılabilir.</p>

                <h2>Güvenli Okul Beslenmesinin Temel İlkeleri</h2>

                <h3>1️⃣ Evden Hazırlanan Beslenme En Güvenlisidir</h3>
                <p>Mümkün olduğunca çocuğun beslenmesini evden hazırlamak en sağlıklı yöntemdir. Bu durum:</p>
                <ul>
                    <li>İçeriğin tamamen kontrol altında olmasını sağlar.</li>
                    <li>Çapraz bulaş riskini sıfıra indirir.</li>
                    <li>Çocuğa ne yiyeceğini bildiği için güven verir.</li>
                </ul>
                <p>Hazırlanan yiyecekler ayrı, sızdırmaz kaplarda ve mümkünse etiketlenmiş şekilde gönderilmelidir.</p>

                <h3>2️⃣ Pratik ve Dengeli Beslenme Önerileri</h3>
                <p>Glutensiz beslenme çantası sadece güvenli değil, aynı zamanda besleyici olmalıdır. İşte örnekler:</p>
                <ul>
                    <li><strong>Glutensiz Sandviç:</strong> Glutensiz ekmek arası peynir, tavuk veya avokado.</li>
                    <li><strong>Protein Kaynağı:</strong> Haşlanmış yumurta veya ızgara köfte.</li>
                    <li><strong>Kalsiyum:</strong> Küçük kutu yoğurt, ayran veya kefir.</li>
                    <li><strong>Atıştırmalık:</strong> Mevsim meyveleri, ceviz, fındık.</li>
                    <li><strong>Tatlı Kaçamak:</strong> Ev yapımı glutensiz kek veya kurabiye.</li>
                </ul>
                <p>Beslenme çantasında hem protein, hem lif, hem de sağlıklı yağlar bulunmasına özen gösterin.</p>

                <h3>3️⃣ Çapraz Bulaşı Önlemek İçin Dikkat Edilecekler</h3>
                <ul>
                    <li>Beslenme çantası ve su matarası <strong>sadece çocuğa ait</strong> olmalı.</li>
                    <li>Arkadaşlarıyla yiyecek paylaşımı yapmaması gerektiği yaşına uygun dille anlatılmalı.</li>
                    <li>Açıkta satılan simit, poğaça gibi ürünlerden kaçınılmalı.</li>
                    <li>Gıdalar mutlaka kapalı ve ambalajlı şekilde çantaya konulmalı.</li>
                </ul>

                <h2>Okul Yönetimi ve Öğretmenlerle İletişim</h2>
                <p>Çocuğun sağlığı için okul ile açık iletişim şarttır:</p>
                <ul>
                    <li>Öğretmenlere çölyak hastalığı hakkında kısa ve net bilgi verin.</li>
                    <li>Kantin sorumlularıyla görüşerek riskleri anlatın (Örn: Tost makinesi kullanımı).</li>
                    <li>Özel günlerde (doğum günü, yerli malı haftası) önceden haberleşerek çocuğunuz için alternatif ikramlar hazırlayın.</li>
                </ul>

                <h2>Çocuğun Psikolojik İyi Oluşu</h2>
                <p>Çölyaklı çocuklar bazen “farklı” olduklarını hissedebilir ve bu durum onları üzebilir.</p>
                <ul>
                    <li>Beslenme çantasını birlikte planlayın ve hazırlayın.</li>
                    <li>Neden bazı yiyecekleri yiyemediğini korkutmadan, yaşına uygun anlatın.</li>
                    <li>Alternatiflerin de en az diğerleri kadar lezzetli olabileceğini gösterin.</li>
                </ul>
                <p><em>Glutensiz beslenme bir ceza değil, <strong>sağlıklı bir yaşam şeklidir.</strong></em></p>

                <h2>Kantin ve Dışarıdan Alınan Ürünler</h2>
                <p>Eğer kantin kullanımı zorunluysa şunlara dikkat edilmelidir:</p>
                <ol>
                    <li>Sadece “Gluten İçermez” sertifikalı kapalı ürünler tercih edilmeli.</li>
                    <li>Etiketler (İçindekiler kısmı) mutlaka çocuk veya öğretmen tarafından okunmalı.</li>
                    <li>Çapraz bulaş riski olan açık ürünlerden (tost, sandviç vb.) uzak durulmalı.</li>
                </ol>
            `
        },
        {
            id: 6,
            title: "Glutensiz Diyet ve Spor Performansı",
            cat: "saglik",
            catName: "Spor",
            time: 4,
            date: "01 Haz 2025",
            author: "Spor Eğitmeni Mert Demir",
            img: "img/blog6.png",
            desc: "Sporcular için enerji kaynakları, performans etkisi ve doğru beslenme stratejileri.",
            tags: ["beslenme", "spor", "saglik"],
            content: `
                <p class="lead-text">Son yıllarda glutensiz diyet, sadece çölyak hastaları değil; sporcular ve aktif yaşam süren bireyler arasında da merak edilen bir konu haline geldi. Peki glutensiz beslenme spor performansını gerçekten artırır mı, yoksa bu sadece bir trend mi? Bu yazıda glutensiz diyetin spor performansı üzerindeki etkilerini bilimsel çerçevede ele alıyoruz.</p>

                <h2>Glutensiz Diyet Kimler İçin Gereklidir?</h2>
                <p>Öncelikle net bir ayrım yapmak gerekir:</p>
                <ul>
                    <li><strong>Çölyak hastaları</strong> için glutensiz diyet zorunludur.</li>
                    <li><strong>Gluten hassasiyeti</strong> olan bireylerde performans ve iyilik hali artabilir.</li>
                    <li><strong>Sağlıklı bireyler</strong> için glutensiz diyet şart değildir.</li>
                </ul>
                <p>Yani herkes için performans artırıcı bir sihirli formül yoktur.</p>

                <h2>Gluten Spor Performansını Nasıl Etkileyebilir?</h2>
                <p>Gluten bazı bireylerde şu semptomlara yol açabilir:</p>
                <ul>
                    <li>Şişkinlik ve sindirim problemleri.</li>
                    <li>Yorgunluk ve enerji düşüklüğü.</li>
                    <li>Odaklanma güçlüğü.</li>
                </ul>
                <p>Bu belirtiler, antrenman kalitesini ve toparlanmayı olumsuz etkileyebilir. Gluten hassasiyeti olan sporcularda gluteni azaltmak; daha rahat sindirim, daha stabil enerji ve antrenman sonrası daha hızlı toparlanma sağlayabilir.</p>

                <h2>Glutensiz Diyet Performansı Artırır mı?</h2>
                <p>Bilimsel çalışmalar şunu gösterir:</p>
                <ul>
                    <li>Çölyak veya gluten hassasiyeti <strong>olmayan</strong> bireylerde glutensiz diyetin performansı doğrudan artırdığına dair güçlü kanıt yoktur.</li>
                    <li>Ancak bireysel tolerans farklılıkları performans algısını etkileyebilir.</li>
                </ul>
                <p><em>Özetle: Performans artışı, glutensiz diyetten çok <strong>doğru planlanmış beslenme</strong> ile ilgilidir.</em></p>

                <h2>Spor Yapanlar İçin Dikkat Edilmesi Gerekenler</h2>

                <h3>🏋️‍♂️ 1. Karbonhidrat Açığını Kapat</h3>
                <p>Glutensiz diyette en sık yapılan hata, karbonhidratın fazla kısıtlanmasıdır. İyi kaynaklar:</p>
                <ul>
                    <li>Pirinç, Patates</li>
                    <li>Karabuğday, Kinoa</li>
                    <li>Yulaf (Glutensiz sertifikalı)</li>
                </ul>

                <h3>💪 2. Yeterli Protein Alımını Sağla</h3>
                <p>Kas onarımı ve gelişimi için protein şarttır:</p>
                <ul>
                    <li>Yumurta, Yoğurt, Kefir</li>
                    <li>Et, Tavuk, Balık</li>
                    <li>Baklagiller</li>
                </ul>

                <h3>⚡ 3. Mikro Besin Eksikliklerine Dikkat Et</h3>
                <p>Glutensiz diyette Demir, B vitamini ve Lif eksikliği görülebilir. Bu nedenle beslenme <strong>çeşitli ve dengeli</strong> olmalıdır.</p>

                <h2>Antrenman Öncesi ve Sonrası Beslenme</h2>
                
                <h3>Antrenman Öncesi (Enerji)</h3>
                <ul>
                    <li>Muz + fıstık ezmesi</li>
                    <li>Pirinç patlağı + yoğurt</li>
                    <li>Glutensiz yulaf lapası</li>
                </ul>

                <h3>Antrenman Sonrası (Onarım)</h3>
                <ul>
                    <li>Tavuk + pirinç</li>
                    <li>Yoğurt + meyve</li>
                    <li>Yumurta + patates</li>
                </ul>
                <p><strong>Amaç:</strong> Glikojen depolarını doldurmak ve kas onarımını desteklemek.</p>

                <h2>Glutensiz Diyet = Daha Sağlıklı mı?</h2>
                <p>Her glutensiz ürün sağlıklı değildir. Paketli glutensiz ürünler daha fazla şeker ve daha az lif içerebilir. Bu nedenle etiket okumak ve işlenmiş ürünleri sınırlamak önemlidir.</p>
            `
        }
        , // <-- Bu virgülü unutma, diziyi devam ettirir!
        {
            id: 7,
            title: "Eti Pronot ile Glutensiz Yaşam Daha Kolay!",
            cat: "yasam",
            catName: "Yaşam",
            time: 4,
            date: "13 Nis 2026",
            author: "Arıg Ekibi",
            img: "img/eti-pronot-blog.png", // Buraya kendi resminin yolunu yazmayı unutma
            desc: "Eti Pronot ile glutensiz beslenmenin zorluklarını nasıl aşabileceğinizi ve günlük hayatınızı nasıl kolaylaştırabileceğinizi keşfedin.",
            tags: ["yasam", "beslenme", "eti"],
            content: `
                <p class="lead-text">Günümüzde sağlıklı beslenme, yalnızca bir trend olmaktan çıkıp birçok insan için bir yaşam biçimine dönüştü. Özellikle çölyak hastalığı, gluten intoleransı ya da bilinçli beslenme tercihleri nedeniyle glutensiz yaşamı benimseyen bireylerin sayısı her geçen gün artıyor.</p>
                <p>Ancak glutensiz beslenmeye geçmek her zaman kolay olmuyor. Market raflarında sınırlı seçenekler, alışkanlıkların değişmesi ve güvenilir ürün bulma zorluğu bu süreci zorlaştırabiliyor.</p>
                <p>İşte tam bu noktada <strong>Eti Pronot</strong> glutensiz ürünleri, hayatı kolaylaştıran güçlü bir çözüm sunuyor.</p>

                <h2>Glutensiz Yaşam Nedir ve Neden Önemlidir?</h2>
                <p>Gluten; buğday, arpa ve çavdar gibi tahıllarda bulunan bir proteindir. Çölyak hastalığı olan bireyler için gluten tüketimi bağışıklık sisteminin ince bağırsağa zarar vermesine neden olur. Bunun yanı sıra gluten hassasiyeti olan kişilerde de sindirim sorunları, şişkinlik, yorgunluk gibi etkiler görülebilir.</p>
                <p>Glutensiz yaşam;</p>
                <ul>
                    <li>Sindirim sistemini rahatlatır</li>
                    <li>Enerji seviyesini dengeler</li>
                    <li>Şişkinlik ve rahatsızlık hissini azaltır</li>
                    <li>Daha kontrollü ve bilinçli beslenmeyi destekler</li>
                </ul>
                <p>Ancak bu yaşam tarzının sürdürülebilir olması için doğru ürünlere ulaşmak kritik bir noktadır.</p>

                <h2>Glutensiz Beslenmede Karşılaşılan Zorluklar</h2>
                <p>Glutensiz yaşama yeni başlayan birçok kişi benzer zorluklarla karşılaşır:</p>
                <ul>
                    <li>❌ Güvenilir ürün bulamama</li>
                    <li>❌ Lezzet beklentisinin karşılanmaması</li>
                    <li>❌ Atıştırmalık alternatiflerinin sınırlı olması</li>
                    <li>❌ Dışarıda tüketim zorlukları</li>
                    <li>❌ Sürekli etiket okuma ihtiyacı</li>
                </ul>
                <p>Bu noktada doğru marka ve doğru ürün seçimi, tüm süreci tamamen değiştirebilir.</p>

                <h2>Eti Pronot: Glutensiz Yaşamın Güvenilir Destekçisi</h2>
                <p>Türkiye’nin köklü markalarından <strong>Eti</strong> tarafından geliştirilen <strong>Eti Pronot</strong> serisi, glutensiz beslenme ihtiyacı olan bireyler için özel olarak üretilmiştir.</p>
                <p>Bu ürünler yalnızca “glutensiz” olmakla kalmaz; aynı zamanda lezzet, çeşitlilik ve pratiklik açısından da günlük hayatı kolaylaştırır.</p>

                <h2>Eti Pronot Ürünleri ile Günlük Hayat Nasıl Kolaylaşır?</h2>

                <h3>1. Güvenle Tüketim</h3>
                <p>Glutensiz beslenmede en önemli konu “güven”dir. Yanlış bir ürün tüketimi ciddi sağlık sorunlarına yol açabilir.</p>
                <p>Eti Pronot ürünleri:</p>
                <ul>
                    <li>Gluten içermez</li>
                    <li>Kontrollü üretim süreçlerinden geçer</li>
                    <li>Güvenle tüketilebilecek şekilde sunulur</li>
                </ul>
                <p>Bu da kullanıcıya sürekli etiket okuma stresinden kurtulma imkanı sağlar.</p>

                <h3>2. Lezzetten Ödün Vermeden Glutensiz Beslenme</h3>
                <p>Glutensiz ürünlerin en büyük ön yargılarından biri “lezzetsiz” olmalarıdır. Ancak Eti Pronot bu algıyı tamamen değiştiriyor.</p>
                <ul>
                    <li>Glutensiz bisküviler <i class="fa-solid fa-arrow-right"></i> çay saatlerinin vazgeçilmezi</li>
                    <li>Kakaolu alternatifler <i class="fa-solid fa-arrow-right"></i> tatlı ihtiyacına çözüm</li>
                    <li>Kraker çeşitleri <i class="fa-solid fa-arrow-right"></i> gün içinde hafif atıştırmalık</li>
                </ul>
                <p>Artık glutensiz beslenirken “tat alamama” gibi bir problem ortadan kalkıyor.</p>

                <h3>3. Günlük Rutine Uyum Sağlayan Pratiklik</h3>
                <p>Modern yaşam hızlı ve yoğun. Bu tempoda özel beslenme ihtiyaçlarını sürdürmek zor olabilir.</p>
                <p>Eti Pronot sayesinde:</p>
                <ul>
                    <li>Çantana at, gün içinde tüket</li>
                    <li>Ofiste, okulda, seyahatte rahatça kullan</li>
                    <li>Ara öğünlerini planlamak kolaylaşır</li>
                </ul>
                <p>Yani glutensiz yaşam, ekstra bir yük olmaktan çıkar.</p>

                <h3>4. Çeşitlilik ile Monotonluğu Kırar</h3>
                <p>Glutensiz diyetlerin en zor taraflarından biri sürekli aynı şeyleri tüketmek zorunda kalmaktır.</p>
                <p>Eti Pronot ürünleri:</p>
                <ul>
                    <li>Farklı tat seçenekleri sunar</li>
                    <li>Tatlı ve tuzlu alternatifler içerir</li>
                    <li>Günlük menüyü zenginleştirir</li>
                </ul>
                <p>Bu sayede beslenme rutini sıkıcı olmaktan çıkar, keyifli hale gelir.</p>

                <h3>5. Sosyal Hayatı Destekler</h3>
                <p>Glutensiz beslenen bireyler için en zor durumlardan biri sosyal ortamlardır.</p>
                <ul>
                    <li>Arkadaş ortamında bir şey yiyememek</li>
                    <li>Dışarıda alternatif bulamamak</li>
                    <li>Sürekli açıklama yapmak zorunda kalmak</li>
                </ul>
                <p>Eti Pronot ürünleri sayesinde:</p>
                <ul>
                    <li>Yanında güvenli bir alternatif taşıyabilirsin</li>
                    <li>Sosyal ortamlarda daha rahat hissedersin</li>
                    <li>Kendini kısıtlanmış hissetmezsin</li>
                </ul>

                <h2>Glutensiz Yaşam Bir Kısıtlama Değil, Yeni Bir Denge</h2>
                <p>Glutensiz beslenme çoğu kişi için başlangıçta zorlayıcı görünse de doğru ürünlerle bu süreç oldukça konforlu hale gelir.</p>
                <p>Eti Pronot, bu noktada sadece bir ürün serisi değil; aynı zamanda bir yaşam kolaylaştırıcısıdır.</p>

                <h2>Sonuç: Daha Rahat, Daha Güvenli, Daha Keyifli Bir Yaşam</h2>
                <p>Glutensiz yaşam; doğru ürünler olmadan zor, doğru tercihlerle ise son derece sürdürülebilir bir yaşam biçimidir.</p>
                <p><strong>Eti Pronot</strong> ürünleri ile:</p>
                <ul>
                    <li>Güvenle beslenebilir</li>
                    <li>Günlük hayatını kolaylaştırabilir</li>
                    <li>Lezzetten ödün vermeden yaşamına devam edebilirsin</li>
                </ul>

                <blockquote>
                    "Unutma, önemli olan sadece ne yemediğin değil; nasıl ve ne kadar keyifle yaşadığındır."
                </blockquote>
            `
        }
        , // <-- Virgülü unutma!
        {
            id: 8,
            title: "Şehrinize Sağlık ve Lezzet Taşıyoruz: Glutensiz Yaşam Karavanı'nda Sizi Neler Bekliyor?",
            cat: "yasam",
            catName: "Yaşam",
            time: 5,
            date: "14 Nis 2026",
            author: "Arıg Ekibi",
            img: "img/karavanblog.png", // Buraya karavanla ilgili uygun görselin adını yaz
            desc: "Arıg ve Eti işbirliğiyle 81 ili gezen Glutensiz Karavan'ın kapılarını aralıyoruz! Ürün tadımlarından diyetisyen desteğine kadar içeride sizi bekleyen sürprizleri keşfedin.",
            tags: ["yasam", "etkinlik", "eti"],
            content: `
                <p class="lead-text">Çölyaklılar ve glutensiz beslenenler için güvenilir gıdaya ulaşmanın bazen ne kadar zorlayıcı olabildiğini biliyoruz. Bu engelleri ortadan kaldırmak ve farkındalığı Türkiye'nin dört bir yanına yaymak için <strong>Arıg ve Eti</strong> güçlerini birleştirdi: Glutensiz Yaşam Karavanı yola çıktı!</p>
                <p>Hedefimiz tam 81 ili karış karış gezerek, güvenilir lezzetleri ve uzman desteğini doğrudan sizin şehrinize, mahallenize getirmek. Peki, bu özel karavan şehrinize geldiğinde kapıdan içeri adım attığınızda sizi neler bekliyor? Gelin, karavan deneyimine yakından bakalım.</p>

                <h2>Karavanın Kapılarını Aralıyoruz: İçeride Neler Var?</h2>
                <p>Karavanımız sadece ürün dağıtılan bir araç değil; öğrenerek, eğlenerek ve güvenerek vakit geçirebileceğiniz interaktif bir yaşam alanıdır.</p>

                <h3>1. Sıfır Çapraz Bulaşma, %100 Lezzet: Tadım Alanı</h3>
                <p>En büyük korkunun <strong>çapraz bulaşma</strong> olduğunu biliyoruz. Karavanımızdaki tadım alanı, bu riski sıfırlayan tamamen izole bir ortam olarak tasarlandı. Eti Pronot'un ayrı üretim hatlarında, uluslararası sertifikalarla üretilen yepyeni çölyak dostu lezzetlerini ilk kez burada güvenle deneyimleyebilirsiniz.</p>
                <ul>
                    <li>Tatlı krizleri için Kakaolu Kurabiye</li>
                    <li>Çay saatleri için Fındıklı Kakaolu Kek</li>
                    <li>Ara öğünler için Zeytinli Bisküvi ve Tahıl Barları</li>
                </ul>

                <h3>2. Ücretsiz Uzman Diyetisyen ve AI Desteği</h3>
                <p>Glutensiz yaşama yeni adım atanların aklındaki soru işaretlerini gidermek için uzmanlarımız karavanda sizi bekliyor. İster yüz yüze, ister daha sonra online olarak uzman diyetisyenlerimizden ücretsiz danışmanlık alabilirsiniz.</p>
                <ul>
                    <li><strong>Dyt. Elif Yılmaz:</strong> Yeni tanı süreçleri ve ürün okuryazarlığı</li>
                    <li><strong>Dyt. Merve Kaya:</strong> Okul beslenmesi ve aile içi mutfak düzeni</li>
                    <li><strong>Dyt. Burak Demir:</strong> Sosyal hayatta ve dışarıda glutensiz beslenme</li>
                </ul>
                <p>Vaktiniz darsa, karavanın içindeki kiosklarda yer alan <strong>AI Diyetisyen Asistanımıza</strong> kilonuzu ve hedeflerinizi girerek saniyeler içinde size özel mini bir diyet planı oluşturabilirsiniz.</p>

                <h3>3. Gluten Dedektifi: Eğlenirken Öğrenin</h3>
                <p>Özellikle çocukların (ve elbette yetişkinlerin) bayılacağı interaktif oyun alanımıza mutlaka uğramalısınız. "Gluten Dedektifi" oyunuyla günlük hayattaki gizli gluten kaynaklarını bulmayı öğrenecek, oyunu başarıyla tamamlarsanız sürpriz <strong>Eti Pronot hediye paketleri</strong> kazanacaksınız.</p>

                <h3>4. 3D Glutensiz Yaşam Kataloğu (Bilgi Standı)</h3>
                <p>Beslenmeden mutfak düzenine, dışarıda yemek yerken sorulması gerekenlerden seyahat ipuçlarına kadar her şeyi barındıran dijital ve fiziksel bilgi standımız sayesinde glutensiz yaşamın tüm şifrelerini öğrenebilirsiniz.</p>

                <h2>Sürpriz Kutu ve Canlı Rota Takibi</h2>
                <p>Uygulamamız üzerinden karavanın <strong>Canlı Konumunu</strong> anlık olarak takip edebilir, şehrinize ne zaman geleceğini (örneğin Eskişehir, Bursa rotalarını) önceden görebilirsiniz. Ayrıca uygulamadaki "Sürpriz Kutu"yu açarak kazandığınız hediye kodunu, karavana geldiğinizde gösterip hediyenizi anında teslim alabilirsiniz.</p>

                <blockquote>
                    "Glutensiz yaşam bir kısıtlama değil, doğru adımlarla atılan sağlıklı bir başlangıçtır. Şehrinize geldiğimizde omuz omuza, güvenle gülümsemek için karavanımızda görüşmek üzere!"
                </blockquote>
            `
        }
    ];

    /* --- 2. SAYFA KONTROLÜ (Hangi sayfadayız?) --- */

    const detailTitle = document.getElementById('detailTitle'); // blog-detay.html'de var

    /* --- 3. LİSTELEME SAYFASI MANTIĞI (blog.html) --- */
    if (blogGrid) {
        const searchInput = document.getElementById('blogSearchInput');
        const catSelect = document.getElementById('catFilter');
        const timeSelect = document.getElementById('timeFilter');
        const loadMoreBtn = document.getElementById('btnLoadMoreBlog');
        const emptyState = document.getElementById('blogEmptyState');
        const resetBtn = document.getElementById('resetBlogFilters');

        let visibleCount = 6;
        let currentFilters = { search: '', cat: 'all', time: 'all', tag: '' };

        function renderBlog() {
            blogGrid.innerHTML = '';
            
            // Filtreleme
            const filtered = blogData.filter(post => {
                const matchSearch = post.title.toLowerCase().includes(currentFilters.search) || post.desc.toLowerCase().includes(currentFilters.search);
                const matchCat = currentFilters.cat === 'all' || post.cat === currentFilters.cat;
                const matchTag = currentFilters.tag === '' || post.tags.includes(currentFilters.tag);
                
                let matchTime = true;
                if(currentFilters.time === 'short') matchTime = post.time <= 3;
                if(currentFilters.time === 'medium') matchTime = post.time > 3 && post.time <= 6;
                if(currentFilters.time === 'long') matchTime = post.time > 6;

                return matchSearch && matchCat && matchTime && matchTag;
            });

            // Boş Durum
            if(filtered.length === 0) {
                emptyState.style.display = 'block';
                loadMoreBtn.style.display = 'none';
                return;
            } else {
                emptyState.style.display = 'none';
            }

            // Kartları Oluştur
            const toShow = filtered.slice(0, visibleCount);
            
            toShow.forEach(post => {
                const card = document.createElement('article');
                card.className = 'pro-blog-card';
                // BURASI ÖNEMLİ: ID'yi URL'e ekliyoruz
                card.onclick = () => window.location.href = `blog-detay.html?id=${post.id}`;
                
                card.innerHTML = `
                    <div class="pbc-img">
                        <img src="${post.img}" alt="${post.title}">
                        <span class="pbc-badge">${post.catName}</span>
                    </div>
                    <div class="pbc-body">
                        <div class="pbc-meta">
                            <span><i class="fa-regular fa-clock"></i> ${post.time} dk okuma</span>
                        </div>
                        <h3>${post.title}</h3>
                        <p>${post.desc}</p>
                        <div class="pbc-footer">
                            <span class="read-more-txt">Oku <i class="fa-solid fa-arrow-right"></i></span>
                        </div>
                    </div>
                `;
                blogGrid.appendChild(card);
            });

            // Load More Butonu
            loadMoreBtn.style.display = (visibleCount >= filtered.length) ? 'none' : 'inline-block';
        }

        // Listener'lar
        searchInput.addEventListener('input', (e) => { currentFilters.search = e.target.value.toLowerCase(); visibleCount=6; renderBlog(); });
        catSelect.addEventListener('change', (e) => { currentFilters.cat = e.target.value; visibleCount=6; renderBlog(); });
        timeSelect.addEventListener('change', (e) => { currentFilters.time = e.target.value; visibleCount=6; renderBlog(); });
        
        window.filterByTag = function(tag, btnElement) {
            currentFilters.tag = (currentFilters.tag === tag) ? '' : tag;
            document.querySelectorAll('.bh-chip').forEach(c => c.classList.remove('active'));
            if(currentFilters.tag !== '') btnElement.classList.add('active');
            visibleCount=6;
            renderBlog();
            document.getElementById('blogFilterBar').scrollIntoView({behavior:'smooth'});
        };

        resetBtn.addEventListener('click', () => {
            currentFilters = { search: '', cat: 'all', time: 'all', tag: '' };
            searchInput.value = ''; catSelect.value = 'all'; timeSelect.value = 'all';
            document.querySelectorAll('.bh-chip').forEach(c => c.classList.remove('active'));
            renderBlog();
        });

        loadMoreBtn.addEventListener('click', () => { visibleCount += 3; renderBlog(); });

        // Başlat
        renderBlog();
    }

   /* --- 4. DETAY SAYFASI MANTIĞI (blog-detay.html) --- */
    if (detailTitle) {
        // URL'den ID'yi al (örn: ?id=2)
        const params = new URLSearchParams(window.location.search);
        const postId = parseInt(params.get('id'));

        // ID'ye göre datadan yazıyı bul
        const post = blogData.find(p => p.id === postId);

        if (post) {
            // HTML'i Doldur
            document.title = `${post.title} | Arıg Blog`;
            
            // Başlık Alanı
            document.getElementById('detailCategory').innerText = post.catName;
            document.getElementById('detailTitle').innerText = post.title;
            document.getElementById('detailAuthor').innerText = post.author;
            document.getElementById('detailDate').innerText = `${post.date} • ${post.time} dk okuma`;
            
            // Görsel
            document.getElementById('detailImg').src = post.img;
            
            // İçerik (HTML olarak ekle)
            document.getElementById('detailContent').innerHTML = post.content;

            // ---------------------------------------------------------
            // Sosyal Medya Paylaşım Linklerini Ayarla
            // ---------------------------------------------------------
            const currentUrl = encodeURIComponent(window.location.href);
            const postTitle = encodeURIComponent(post.title);

            // Butonları seç
            const shareBar = document.querySelector('.share-bar');
            if (shareBar) {
                const whatsappBtn = shareBar.querySelector('.fa-whatsapp').parentElement;
                const twitterBtn = shareBar.querySelector('.fa-twitter').parentElement;
                const facebookBtn = shareBar.querySelector('.fa-facebook').parentElement;

                // WhatsApp (Telefonda uygulamayı, bilgisayarda web.whatsapp'ı açar)
                whatsappBtn.href = `https://api.whatsapp.com/send?text=${postTitle} - ${currentUrl}`;
                whatsappBtn.target = "_blank"; // Yeni sekmede açılması için

                // Twitter (X)
                twitterBtn.href = `https://twitter.com/intent/tweet?url=${currentUrl}&text=${postTitle}`;
                twitterBtn.target = "_blank";

                // Facebook
                facebookBtn.href = `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`;
                facebookBtn.target = "_blank";
            }
            // ---------------------------------------------------------

        } else {
            // Eğer ID yoksa veya yanlışsa Ana Sayfaya at veya Hata göster
            document.querySelector('.article-container').innerHTML = "<h2>Yazı bulunamadı.</h2><a href='blog.html'>Bloga Dön</a>";
        }
    }
/* ----------------------------------------------------------------
       5. ANA SAYFA BLOG SLIDER (OTOMATİK & MANUEL)
       ---------------------------------------------------------------- */
    const homeBlogTrack = document.getElementById('homeBlogTrack');
    
    if (homeBlogTrack && typeof blogData !== 'undefined') {
        
        // 1. Kartları Veritabanından Oluştur
        blogData.forEach(post => {
            const card = document.createElement('article');
            card.className = 'blog-card clickable-card';
            card.onclick = () => window.location.href = `blog-detay.html?id=${post.id}`;
            
            card.innerHTML = `
                <div class="blog-img">
                    <img src="${post.img}" alt="${post.title}">
                    <span class="blog-cat">${post.catName}</span>
                </div>
                <div class="blog-content">
                    <div class="blog-meta">
                        <span><i class="fa-regular fa-clock"></i> ${post.time} dk</span>
                        <span>• ${post.date}</span>
                    </div>
                    <h3>${post.title}</h3>
                    <p>${post.desc.substring(0, 80)}...</p>
                    <span class="read-more-link">Devamını Oku <i class="fa-solid fa-arrow-right"></i></span>
                </div>
            `;
            homeBlogTrack.appendChild(card);
        });

        // 2. Slider Mantığı
        const prevBtn = document.getElementById('blogPrevBtn');
        const nextBtn = document.getElementById('blogNextBtn');
        let currentSlide = 0;
        const totalSlides = blogData.length;
        
        // Ekranda kaç kart göründüğünü hesapla (Responsive)
        function getVisibleCards() {
            if (window.innerWidth < 768) return 1;
            if (window.innerWidth < 1024) return 2;
            return 3;
        }

        // Kaydırma Fonksiyonu
        function moveSlider() {
            const cardWidth = 350; // CSS'teki width
            const gap = 30; // CSS'teki gap
            const moveAmount = (cardWidth + gap) * currentSlide;
            homeBlogTrack.style.transform = `translateX(-${moveAmount}px)`;
        }

        // İleri Git
        function nextSlide() {
            const visible = getVisibleCards();
            if (currentSlide < totalSlides - visible) {
                currentSlide++;
            } else {
                currentSlide = 0; // Başa dön (Sonsuz döngü hissi)
            }
            moveSlider();
        }

        // Geri Git
        function prevSlide() {
            if (currentSlide > 0) {
                currentSlide--;
            } else {
                // Sona gitme opsiyonel, şimdilik durabilir veya sona atabiliriz
                // currentSlide = totalSlides - getVisibleCards(); 
            }
            moveSlider();
        }

        // Event Listener'lar
        if (nextBtn) nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide(); // Manuel basınca süreyi sıfırla
        });
        
        if (prevBtn) prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });

        // 3. Otomatik Kaydırma (5 Saniye)
        let autoSlideInterval = setInterval(nextSlide, 5000);

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(nextSlide, 5000);
        }

        // Mouse üzerine gelince durdur, çekince devam et (UX İyileştirmesi)
        const wrapper = document.querySelector('.blog-carousel-wrapper');
        if(wrapper) {
            wrapper.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
            wrapper.addEventListener('mouseleave', () => resetAutoSlide());
        }
    }
    (function initMarketV3() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const sortSelect = document.getElementById("sortProducts");
  const activeArea = document.getElementById("activeFiltersArea");
  const emptyState = document.getElementById("marketEmptyState");

  // Checkboxlar (senin HTML isimlerin)
  const riskCbs = Array.from(document.querySelectorAll('input[name="risk"]'));
  const catCbs  = Array.from(document.querySelectorAll('input[name="category"]'));
  const brandCbs= Array.from(document.querySelectorAll('input[name="brand"]'));

  // ÖRNEK ürün datası (bunu senin gerçek ürünlerinle doldur)
  const PRODUCTS = [
    { id: 1, name: "Eti Pronot Kakaolu Kurabiye", price: 35.00, risk: "dusuk", category: "atistirmalik", brand: "eti", img: "img/p1.jpg", score: 92 },
    { id: 2, name: "Sinangil Glutensiz Un", price: 75.00, risk: "dusuk", category: "un", brand: "sinangil", img: "img/p2.jpg", score: 88 },
  ];

  function getSelectedValues(list) {
    return list.filter(cb => cb.checked).map(cb => cb.value);
  }

  function renderActiveChips(selectedRisks, selectedCats, selectedBrands) {
    if (!activeArea) return;
    const chips = [];

    selectedRisks.forEach(v => chips.push({ type: "risk", value: v, label: v === "dusuk" ? "Düşük Risk" : "Orta Risk" }));
    selectedCats.forEach(v => chips.push({ type: "category", value: v, label: v }));
    selectedBrands.forEach(v => chips.push({ type: "brand", value: v, label: v }));

    activeArea.innerHTML = chips.map(c => `
      <button class="filter-chip" data-type="${c.type}" data-value="${c.value}">
        ${c.label} <span class="x">×</span>
      </button>
    `).join("");

    // chip sil
    activeArea.querySelectorAll(".filter-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.type;
        const val  = btn.dataset.value;
        const selector = type === "risk" ? 'input[name="risk"]' :
                         type === "category" ? 'input[name="category"]' :
                         'input[name="brand"]';
        const cb = document.querySelector(`${selector}[value="${val}"]`);
        if (cb) cb.checked = false;
        apply();
      });
    });
  }

  function sortProducts(list) {
    const v = sortSelect ? sortSelect.value : "recom";
    const arr = [...list];

    if (v === "priceAsc")  arr.sort((a,b) => a.price - b.price);
    if (v === "priceDesc") arr.sort((a,b) => b.price - a.price);
    if (v === "safe")      arr.sort((a,b) => (b.score ?? 0) - (a.score ?? 0));
    // recom: elindeki sırayı koru
    return arr;
  }

  function render(list) {
    grid.innerHTML = list.map(p => `
      <article class="product-card" data-id="${p.id}">
        <div class="pc-img"><img src="${p.img}" alt="${p.name}"></div>
        <div class="pc-body">
          <h3>${p.name}</h3>
          <div class="pc-meta">${p.brand} • ${p.category}</div>
          <div class="pc-price">${p.price.toFixed(2)}₺</div>
          <button class="pc-btn">Sepete Ekle</button>
        </div>
      </article>
    `).join("");
  }

  function apply() {
    const selectedRisks  = getSelectedValues(riskCbs);
    const selectedCats   = getSelectedValues(catCbs);
    const selectedBrands = getSelectedValues(brandCbs);

    // Eğer hiçbir şey seçili değilse "hepsi" gibi davranmak yerine:
    // Risk'te default olarak düşük seçili kalsın istiyorsan HTML'de checked bırak (zaten öyle)
    let filtered = PRODUCTS.filter(p => {
      const okRisk  = selectedRisks.length  ? selectedRisks.includes(p.risk) : true;
      const okCat   = selectedCats.length   ? selectedCats.includes(p.category) : true;
      const okBrand = selectedBrands.length ? selectedBrands.includes(p.brand) : true;
      return okRisk && okCat && okBrand;
    });

    filtered = sortProducts(filtered);

    // boş durum
    if (emptyState) emptyState.style.display = filtered.length ? "none" : "block";

    renderActiveChips(selectedRisks, selectedCats, selectedBrands);
    render(filtered);
  }

  // Event bağla
  [...riskCbs, ...catCbs, ...brandCbs].forEach(cb => cb.addEventListener("change", apply));
  if (sortSelect) sortSelect.addEventListener("change", apply);

  apply();
})();

/* =========================================
   MARKET SAYFASI RENDER (FİNAL DÜZELTME)
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('productGrid');
    if(!grid) return; // Sadece market sayfasında çalış

    // 1. GERÇEK ÜRÜN VERİTABANI
    const marketProducts = [
        { id: 1, name: "Eti Pronot Kakaolu Kurabiye", cat: "atistirmalik", brand: "eti", price: 35.00, risk: "dusuk", img: "https://images.migrosone.com/sanalmarket/product/07010156/07010156-32d711-1650x1650.jpg", unit: "85 GR" },
        { id: 2, name: "Sinangil Glutensiz Un", cat: "un", brand: "sinangil", price: 79.90, risk: "dusuk", img: "https://st1.myideasoft.com/idea/cl/59/myassets/products/263/sinangil-glutensiz-un-500-gr-3995-jpg.jpeg", unit: "500 GR" },
        { id: 3, name: "TK Glutensiz Makarna", cat: "makarna", brand: "tk", price: 42.50, risk: "orta", img: "https://www.tarimkredibirlik.com.tr/uploads/products/1666687843_glutensiz-burgu.png", unit: "400 GR" },
        { id: 4, name: "Schär Mix B Ekmek Unu", cat: "un", brand: "schar", price: 145.00, risk: "dusuk", img: "https://productimages.hepsiburada.net/s/40/375/10660424581170.jpg", unit: "1 KG" },
        { id: 5, name: "Barilla Glutensiz Spagetti", cat: "makarna", brand: "barilla", price: 89.90, risk: "dusuk", img: "https://www.barilla.com/-/media/images/tr_tr/products/glutensiz/glutensiz-spaghetti/glutensiz_spaghetti.png", unit: "400 GR" },
        { id: 6, name: "Züber Glutensiz Meyve Topu", cat: "atistirmalik", brand: "zuber", price: 35.00, risk: "dusuk", img: "https://st3.myideasoft.com/idea/ft/74/myassets/products/240/zuber-lokma-fistik-ezmeli-meyve-topu-96gr.jpg", unit: "96 GR" },
        { id: 7, name: "Wasa Glutensiz Gevrek", cat: "un", brand: "wasa", price: 95.00, risk: "dusuk", img: "https://productimages.hepsiburada.net/s/26/375/10156972605490.jpg", unit: "240 GR" },
        { id: 8, name: "Dr. Oetker Glutensiz Puding", cat: "tatli", brand: "droetker", price: 22.50, risk: "orta", img: "https://cdn.dsmcdn.com/ty394/product/media/images/20220412/14/88383393/116900690/1/1_org_zoom.jpg", unit: "100 GR" },
        { id: 9, name: "Fellas Protein Bar", cat: "atistirmalik", brand: "fellas", price: 45.00, risk: "dusuk", img: "https://cdn.dsmcdn.com/ty985/product/media/images/20230821/11/407955079/999557764/1/1_org_zoom.jpg", unit: "45 GR" }
    ];

    function renderMarket() {
        grid.innerHTML = '';
        const cats = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(c=>c.value);
        const brands = Array.from(document.querySelectorAll('input[name="brand"]:checked')).map(c=>c.value);
        const risks = Array.from(document.querySelectorAll('input[name="risk"]:checked')).map(c=>c.value);
        const sortVal = document.getElementById('sortProducts').value;

        let filtered = marketProducts.filter(p => {
            const cMatch = cats.length === 0 || cats.includes(p.cat);
            const bMatch = brands.length === 0 || brands.includes(p.brand) || (brands.includes('schar') && (p.brand === 'wasa' || p.brand === 'droetker')); 
            const rMatch = risks.length === 0 || risks.includes(p.risk);
            return cMatch && bMatch && rMatch;
        });

        if(sortVal === 'priceAsc') filtered.sort((a,b) => a.price - b.price);
        if(sortVal === 'priceDesc') filtered.sort((a,b) => b.price - a.price);

        // Sonuç Sayısını Güncelle
        const resCount = document.getElementById('resultCount');
        if(resCount) resCount.innerText = `${filtered.length} Ürün Listeleniyor`;

        // Boş Durum
        const emptyState = document.getElementById('marketEmptyState');
        if(filtered.length === 0) {
            emptyState.style.display = 'block';
            grid.style.display = 'none';
        } else {
            emptyState.style.display = 'none';
            grid.style.display = 'grid';
        }

        // Kartları Bas
        filtered.forEach(p => {
            const isSafe = p.risk === 'dusuk';
            const badgeClass = isSafe ? 'safe' : 'mid';
            const badgeText = isSafe ? '<i class="fa-solid fa-check"></i> RİSKSİZ' : '<i class="fa-solid fa-triangle-exclamation"></i> RİSKLİ';

            const card = document.createElement('div');
            card.className = 'm-product-card';
            card.innerHTML = `
                <div class="mpc-img">
                    <span class="mpc-badge ${badgeClass}">${badgeText}</span>
                    <img src="${p.img}" alt="${p.name}" onerror="this.src='https://placehold.co/400?text=Resim+Yok'">
                </div>
                <div class="mpc-body">
                    <span class="mpc-brand">${p.brand}</span>
                    <h3 class="mpc-title">${p.name}</h3>
                    <span class="mpc-unit">${p.unit}</span>
                    <div class="mpc-footer">
                        <span class="mpc-price">${p.price.toFixed(2)}₺</span>
                        <button class="mpc-add-btn" onclick="addToCartDirect('${p.name}', ${p.price})">
                            <i class="fa-solid fa-plus"></i> <span>Sepete Ekle</span>
                        </button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // Listener'lar
    document.querySelectorAll('input[type="checkbox"]').forEach(el => el.addEventListener('change', renderMarket));
    document.getElementById('sortProducts').addEventListener('change', renderMarket);
    
    window.resetMarketFilters = function() {
        document.querySelectorAll('input[type="checkbox"]').forEach(el => el.checked = false);
        document.querySelector('input[value="dusuk"]').checked = true; 
        renderMarket();
    };

    // Başlat
    renderMarket();
   /* =========================================
       SEPET KAPATMA DÜZELTMESİ (ESC & OVERLAY)
       ========================================= */
    
    // 1. ESC Tuşuna Basınca Kapat
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const sidebar = document.getElementById('cartSidebar');
            const overlay = document.getElementById('cartOverlay');
            
            // Eğer sepet açıksak kapat
            if (sidebar && sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
                overlay.classList.remove('active');
            }
        }
    });

    // 2. Siyah Boşluğa (Overlay) Tıklayınca Kapat
    const overlayElement = document.getElementById('cartOverlay');
    if (overlayElement) {
        overlayElement.addEventListener('click', function(e) {
            // Tıklamanın sadece overlay üzerinde olduğundan emin ol
            if (e.target === this) {
                const sidebar = document.getElementById('cartSidebar');
                if (sidebar) sidebar.classList.remove('active');
                this.classList.remove('active');
            }
        });
    }
    
});
/* =========================================
   MOBİL MENÜ MANTIĞI
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    
    // Elementleri Seç
    const hamburgerBtn = document.querySelector('.hamburger-menu');
    const mobileMenu = document.getElementById('mobileMenuSidebar');
    const mobileOverlay = document.getElementById('mobileMenuOverlay');
    const closeMenuBtn = document.getElementById('closeMobileMenuBtn');

    // Menüyü Aç/Kapa Fonksiyonu
    function toggleMobileMenu() {
        if(mobileMenu && mobileOverlay) {
            mobileMenu.classList.toggle('active');
            mobileOverlay.classList.toggle('active');
        }
    }

    // Olay Dinleyicileri (Event Listeners)
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Tıklamanın yayılmasını engelle
            toggleMobileMenu();
        });
    }

    if (closeMenuBtn) {
        closeMenuBtn.addEventListener('click', toggleMobileMenu);
    }

    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', toggleMobileMenu);
    }
    /* =========================================
       SEPET VE MENÜ KAPATMA FONKSİYONLARI
       (ESC Tuşu ve Boşluğa Tıklama)
       ========================================= */

    // 1. ESC Tuşuna Basınca Her Şeyi Kapat
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Sepeti Kapat
            const cartSidebar = document.getElementById('cartSidebar');
            const cartOverlay = document.getElementById('cartOverlay');
            if (cartSidebar) cartSidebar.classList.remove('active');
            if (cartOverlay) cartOverlay.classList.remove('active');
            
            // Mobil Menüyü Kapat
            const mobileMenu = document.getElementById('mobileMenuSidebar');
            const mobileOverlay = document.getElementById('mobileMenuOverlay');
            if (mobileMenu) mobileMenu.classList.remove('active');
            if (mobileOverlay) mobileOverlay.classList.remove('active');
        }
    });

    // 2. Sepet Overlay (Siyah Boşluk) Tıklaması
    const cartOverlayEl = document.getElementById('cartOverlay');
    if (cartOverlayEl) {
        cartOverlayEl.addEventListener('click', () => {
            document.getElementById('cartSidebar').classList.remove('active');
            cartOverlayEl.classList.remove('active');
        });
    }

    // 3. Mobil Menü Overlay (Siyah Boşluk) Tıklaması
    const mobileOverlayEl = document.getElementById('mobileMenuOverlay');
    if (mobileOverlayEl) {
        mobileOverlayEl.addEventListener('click', () => {
            document.getElementById('mobileMenuSidebar').classList.remove('active');
            mobileOverlayEl.classList.remove('active');
        });
    }
});
/* =========================================
   BARKOD OKUYUCU (HTML5-QRCODE)
   ========================================= */
let html5QrcodeScanner;

function openBarcodeScanner() {
    // Modalı göster
    document.getElementById('barcodeModal').style.display = 'flex';

    // Tarayıcıyı başlat
    html5QrcodeScanner = new Html5Qrcode("reader");

    const config = { fps: 10, qrbox: { width: 250, height: 250 } };
    
    // Arka kamerayı kullan (facingMode: "environment")
    html5QrcodeScanner.start({ facingMode: "environment" }, config, onScanSuccess);
}

function onScanSuccess(decodedText, decodedResult) {
    // Barkod okunduğunda çalışır
    console.log(`Barkod okundu: ${decodedText}`);
    
    // 1. Inputa yaz
    const input = document.getElementById('analysisInput');
    if(input) {
        input.value = decodedText;
    }

    // 2. Tarayıcıyı durdur ve kapat
    closeBarcodeScanner();

    // 3. İstersen otomatik analiz başlat (Opsiyonel)
    // goAnalyze(); 
    
    // Kullanıcıya bildirim ver
    showToast(`Barkod Algılandı: ${decodedText}`);
}

function closeBarcodeScanner() {
    // Tarayıcı açıksa durdur
    if (html5QrcodeScanner) {
        html5QrcodeScanner.stop().then(() => {
            html5QrcodeScanner.clear();
            document.getElementById('barcodeModal').style.display = 'none';
        }).catch(err => {
            console.error("Kamera durdurulamadı", err);
            // Hata olsa bile kapat
            document.getElementById('barcodeModal').style.display = 'none';
        });
    } else {
        document.getElementById('barcodeModal').style.display = 'none';
    }
}

// Dışarı tıklandığında kapatma
document.getElementById('barcodeModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeBarcodeScanner();
    }
});