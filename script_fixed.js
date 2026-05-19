/* =========================================
   ARIG - JAVASCRIPT DOSYASI (FİNAL MASTER V7.1)
   ========================================= */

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

    // Sepet Aç/Kapa
    function toggleCart() {
        if (cartSidebar && cartOverlay) {
            cartSidebar.classList.toggle('active');
            cartOverlay.classList.toggle('active');
        }
    }

    // Global Tıklama Dinleyicisi
    document.body.addEventListener('click', function(e) {
        if (e.target.closest('#closeCartBtn') || e.target.closest('#cartOverlay') || e.target.closest('.cart-icon-box')) {
            toggleCart();
        }
        if (e.target.closest('.btn-checkout')) {
            if (cart.length > 0) {
                window.location.href = 'checkout.html';
            } else {
                showToast('Sepetiniz boş!', 'error');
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


    /* ----------------------------------------------------------------
       4. MARKET FİLTRELEME
       ---------------------------------------------------------------- */
    const marketContainer = document.querySelector('.market-container');
    if (marketContainer) {
        const marketFilters = document.querySelectorAll('.category-list li');
        const marketItems = document.querySelectorAll('.product-grid .product-card, .product-grid .sprout-card');

        marketFilters.forEach(btn => {
            btn.addEventListener('click', () => {
                marketFilters.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filterValue = btn.getAttribute('data-filter');
                marketItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filterValue === 'all' || filterValue === category) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });

        const searchInput = document.getElementById('searchInput');
        if(searchInput) {
            searchInput.addEventListener('keyup', (e) => {
                const term = e.target.value.toLowerCase();
                marketItems.forEach(item => {
                    const name = item.querySelector('h3, h4').innerText.toLowerCase();
                    item.style.display = name.includes(term) ? 'block' : 'none';
                });
            });
        }
    }


/* ----------------------------------------------------------------
       5. ANALİZ SAYFASI MANTIĞI (DÜZELTİLMİŞ v10.1)
       ---------------------------------------------------------------- */
    
    // 1. Elementleri Seç
    const analyzeBtn = document.getElementById('analyzeBtn');
    const analysisInput = document.getElementById('analysisInput');
    let suggestionsList = document.getElementById('suggestionsList');
    
    // Değişkenler
    let debounceTimer;

    // 2. Güvenlik Kontrolü: Eğer analiz sayfasındaysak çalıştır
    if (analyzeBtn && analysisInput) {
        
        // EĞER HTML'DE SUGGESTION KUTUSU YOKSA OTOMATİK OLUŞTUR (Hata Önleyici)
        if (!suggestionsList) {
            suggestionsList = document.createElement('div');
            suggestionsList.id = 'suggestionsList';
            suggestionsList.className = 'suggestions-box';
            // Arama çubuğunun içine ekle
            document.querySelector('.pro-search-bar').appendChild(suggestionsList);
        }

        // Tıklama Olayı
        analyzeBtn.addEventListener('click', function() {
            console.log("Analiz butonu tıklandı"); // Kontrol için
            performAnalysis();
        });

        // Enter Tuşu Olayı
        analysisInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                suggestionsList.classList.remove('active');
                performAnalysis();
            }
        });

        // Otomatik Tamamlama (Yazarken Öneri Getir)
        analysisInput.addEventListener('input', function(e) {
            const query = e.target.value.trim();
            
            if (query.length < 2) {
                suggestionsList.classList.remove('active');
                suggestionsList.innerHTML = '';
                return;
            }

            // Yazmayı bitirmesini bekle (300ms)
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                fetchSuggestions(query);
            }, 300);
        });

        // Boşluğa tıklayınca öneri listesini kapat
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.pro-search-bar')) {
                suggestionsList.classList.remove('active');
            }
        });
    }

    // --- FONKSİYONLAR ---

    // A. Öneri Getir (API)
    function fetchSuggestions(query) {
        // Hızlı arama endpoint'i
        const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=5`;

        fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data.products && data.products.length > 0) {
                renderSuggestions(data.products);
            } else {
                suggestionsList.classList.remove('active');
            }
        })
        .catch(err => console.log('Öneri hatası:', err));
    }

    // B. Önerileri Listele
    function renderSuggestions(products) {
        suggestionsList.innerHTML = '';
        
        products.forEach(p => {
            const img = p.image_small_url || 'img/favicon.png';
            const name = p.product_name || 'İsimsiz Ürün';
            const brand = p.brands || '';
            const code = p.code;

            const item = document.createElement('div');
            item.className = 'suggestion-item';
            item.innerHTML = `
                <img src="${img}" class="s-thumb">
                <div class="s-info">
                    <span class="s-name">${name}</span>
                    <span class="s-brand">${brand}</span>
                </div>
            `;

            item.addEventListener('click', () => {
                analysisInput.value = code; // Barkodu yaz
                suggestionsList.classList.remove('active');
                performAnalysis(); // Direkt başlat
            });

            suggestionsList.appendChild(item);
        });

        suggestionsList.classList.add('active');
    }

    // C. Analizi Başlat
    function performAnalysis() {
        const query = analysisInput.value.trim();
        if (query.length < 2) {
            alert("Lütfen bir ürün adı veya barkod girin.");
            return;
        }

        const originalText = analyzeBtn.innerText;
        analyzeBtn.innerText = 'ARANIYOR...';
        analyzeBtn.disabled = true;

        const isBarcode = /^\d+$/.test(query);
        const url = isBarcode
            ? `https://world.openfoodfacts.org/api/v0/product/${query}.json`
            : `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=1`;

        fetch(url)
        .then(r => r.json())
        .then(data => {
            analyzeBtn.innerText = originalText;
            analyzeBtn.disabled = false;

            let product = isBarcode ? (data.status === 1 ? data.product : null) : (data.products?.length > 0 ? data.products[0] : null);

            if (product) {
                const result = calculateArigScore(product);
                renderAdvancedResult(product, result);
                
                // Ekran değiştir
                document.getElementById('searchState').style.display = 'none';
                document.getElementById('resultState').style.display = 'block';
                window.scrollTo(0,0);
            } else {
                alert("Ürün bulunamadı. Lütfen tam adını veya barkodunu deneyin.");
            }
        })
        .catch(err => {
            console.error(err);
            analyzeBtn.innerText = originalText;
            analyzeBtn.disabled = false;
            alert("Bağlantı hatası oluştu. İnternetinizi kontrol edin.");
        });
    }

    // D. Puanlama Algoritması
    function calculateArigScore(p) {
        let score = 100;
        let logs = [];
        let status = 'safe';

        const ingredients = (p.ingredients_text || "").toLowerCase();
        const traces = (p.traces_tags || []).join(' ').toLowerCase();
        const labels = (p.labels_tags || []).join(' ').toLowerCase();
        
        // Gluten Kontrolü
        const glutenKeywords = ['gluten', 'wheat', 'buğday', 'barley', 'arpa', 'rye', 'çavdar', 'oat', 'yulaf', 'malt'];
        const hasDirectGluten = glutenKeywords.some(k => ingredients.includes(k));

        if (hasDirectGluten) {
            score = 10;
            status = 'danger';
            logs.push({ type: 'danger', msg: 'İçerikte doğrudan gluten kaynağı tespit edildi.' });
        } else {
            if (traces.includes('gluten') || traces.includes('wheat')) {
                score -= 30;
                status = 'risk';
                logs.push({ type: 'warning', msg: 'Üretim bandında çapraz bulaş riski (Eser miktar).' });
            }
            
            const isCertified = labels.includes('gluten-free') || labels.includes('glutensiz');
            if (isCertified) {
                score += 5; if(score>100) score=100;
                logs.push({ type: 'success', msg: 'Resmi "Glutensiz" sertifikası mevcut.' });
            } else {
                score -= 15;
                logs.push({ type: 'info', msg: 'Paket üzerinde resmi "Glutensiz" logosu bulunamadı.' });
            }

            if (!p.ingredients_text) {
                score -= 20;
                status = 'risk'; // Bilgi yoksa riskli say
                logs.push({ type: 'warning', msg: 'İçerik listesi tam girilmemiş.' });
            }
        }
        if (score < 0) score = 0;

        let statusText = '', statusIcon = '', statusSub = '';
        if (score >= 85) {
            statusText = 'ARIG ANALİZİNE GÖRE UYGUN'; statusIcon = '<i class="fa-solid fa-shield-check"></i>';
            statusSub = 'Mevcut verilere göre düşük riskli.';
        } else if (score >= 50) {
            statusText = 'DİKKATLİ TÜKETİN'; statusIcon = '<i class="fa-solid fa-triangle-exclamation"></i>';
            statusSub = 'Belirsizlikler veya eser miktar riski mevcut.';
        } else {
            statusText = 'TÜKETİM İÇİN ÖNERİLMEZ'; statusIcon = '<i class="fa-solid fa-circle-xmark"></i>';
            statusSub = 'Yüksek gluten riski tespit edildi.';
        }

        return { score, logs, status, statusText, statusIcon, statusSub, hasDirectGluten };
    }

    // E. Sonuçları Ekrana Basma
    function renderAdvancedResult(p, analysis) {
        // Ürün Bilgisi
        document.getElementById('resImg').src = p.image_url || 'img/favicon.png';
        document.getElementById('resName').innerText = p.product_name || 'İsimsiz Ürün';
        document.getElementById('resBrand').innerText = p.brands || '-';
        document.getElementById('resBarcode').innerText = p.code || '-';
        
        let cat = 'GENEL';
        if(p.categories_tags && p.categories_tags.length > 0) {
            cat = p.categories_tags[0].replace('en:','').toUpperCase();
        }
        document.getElementById('resCategory').innerText = cat;

        // Banner
        const banner = document.getElementById('statusBanner');
        banner.className = `status-banner ${analysis.status}`;
        banner.innerHTML = `<div style="text-align:center;"><div style="font-size:20px; font-weight:800; display:flex; align-items:center; justify-content:center; gap:10px;">${analysis.statusIcon} ${analysis.statusText}</div><div style="font-size:12px; margin-top:5px; opacity:0.9;">${analysis.statusSub}</div></div>`;

        // Skor
        document.getElementById('trustScoreVal').innerText = analysis.score;
        const circle = document.querySelector('.progress-ring__circle');
        if(circle) {
            const r = circle.r.baseVal.value; const c = r * 2 * Math.PI;
            circle.style.strokeDasharray = `${c} ${c}`;
            circle.style.strokeDashoffset = c - (analysis.score / 100) * c;
            circle.style.stroke = analysis.status === 'safe' ? '#2A9D8F' : (analysis.status === 'risk' ? '#F4A261' : '#E63946');
        }

        // Breakdown
        const bd = document.querySelector('.score-breakdown');
        if(bd) {
            bd.innerHTML = `
                <div class="sb-item"><span class="sb-dot ${analysis.hasDirectGluten?'danger':'safe'}"></span><span class="sb-label">İçerik</span></div>
                <div class="sb-item"><span class="sb-dot ${analysis.score > 90 ? 'safe':'risk'}"></span><span class="sb-label">Beyan</span></div>
                <div class="sb-item"><span class="sb-dot ${analysis.status==='risk'?'risk':'safe'}"></span><span class="sb-label">Üretim</span></div>
                <div class="sb-item"><span class="sb-dot safe"></span><span class="sb-label">Veri</span></div>
            `;
        }

        // İçerik Listesi
        const listEl = document.getElementById('ingredientListDisplay');
        listEl.innerHTML = '';
        analysis.logs.forEach(log => {
            let cls = log.type === 'danger' ? 'warn' : (log.type === 'warning' ? 'warn' : 'ok');
            let icon = log.type === 'danger' ? 'fa-triangle-exclamation' : 'fa-info-circle';
            listEl.innerHTML += `<li class="${cls}"><i class="fa-solid ${icon}"></i> ${log.msg}</li>`;
        });
        if(analysis.logs.length === 0) listEl.innerHTML += `<li class="ok"><i class="fa-solid fa-check"></i> İçerik temiz görünüyor.</li>`;

        // Besin Değerleri (API)
        const n = p.nutriments || {};
        const getVal = (k) => (n[k] !== undefined && n[k] !== null) ? Math.round(n[k]) : '-';
        
        const tabBesin = document.getElementById('tab-besin');
        if(tabBesin) {
            tabBesin.innerHTML = `
                <div class="nutrition-container">
                    <div class="nutrition-header"><h4>100g Değerleri</h4><span class="serving-info">Kaynak: API</span></div>
                    <div class="nutri-detailed-grid">
                        <div class="n-box highlight"><span>ENERJİ</span><strong>${getVal('energy-kcal_100g')}</strong><small>kcal</small></div>
                        <div class="n-box highlight"><span>PROTEİN</span><strong>${getVal('proteins_100g')}g</strong></div>
                        <div class="n-box"><span>KARB.</span><strong>${getVal('carbohydrates_100g')}g</strong></div>
                        <div class="n-box"><span>LİF</span><strong>${getVal('fiber_100g')}g</strong></div>
                    </div>
                    <ul class="nutri-list">
                        <li class="nutri-row"><span class="nutri-label">Şeker</span><span class="nutri-value">${getVal('sugars_100g')} g</span></li>
                        <li class="nutri-row"><span class="nutri-label">Yağ</span><span class="nutri-value">${getVal('fat_100g')} g</span></li>
                    </ul>
                </div>`;
        }
    }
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

    function toggleCart() {
        const cs = document.getElementById('cartSidebar');
        const co = document.getElementById('cartOverlay');
        if(cs) { cs.classList.toggle('active'); co.classList.toggle('active'); }
    }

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
;

});