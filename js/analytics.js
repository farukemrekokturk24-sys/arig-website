/* =========================================
   ARIG - AKILLI ANALİZ MOTORU V4.2 (BAĞLANTI HATASI DÜZELTİLDİ)
   - CORS Problemi Giderildi (Headers Kaldırıldı)
   - Hata Yönetimi İyileştirildi
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    // Index'ten gelen aramayı yakala
    if (window.location.pathname.includes('analiz.html')) {
        const pendingQuery = localStorage.getItem('pendingAnalysis');
        const input = document.getElementById('analysisInput');
        
        if (pendingQuery && input) {
            input.value = pendingQuery;
            localStorage.removeItem('pendingAnalysis');
            setTimeout(() => window.goAnalyze(), 500);
        }

        if(input) {
            input.addEventListener('focus', showSearchHistory);
            input.addEventListener('blur', () => setTimeout(() => {
                const box = document.getElementById('suggestionsList');
                if(box) box.style.display = 'none';
            }, 200));
            
            input.addEventListener('keypress', (e) => {
                if(e.key === 'Enter') window.goAnalyze();
            });
        }
    }
});

// --- ANA ANALİZ FONKSİYONU ---
window.goAnalyze = function() {
    const input = document.getElementById('homeSearchInput') || document.getElementById('analysisInput');
    const btn = document.querySelector('.btn-hero-analyze') || document.getElementById('analyzeBtn');
    
    if (!input) return;
    const query = input.value.trim();
    
    if (query.length < 2) {
        alert("Lütfen bir ürün adı yazın.");
        return;
    }

    addToHistory(query);

    // Eğer Ana Sayfadaysak -> Yönlendir
    const popup = document.getElementById('resultState');
    if (!popup) {
        localStorage.setItem('pendingAnalysis', query);
        window.location.href = 'analiz.html';
        return;
    }

    // Analiz Sayfasındaysak -> API Sorgusu
    if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Taranıyor...';
        btn.style.opacity = '0.8';
        btn.disabled = true;
    }

    const isBarcode = /^\d+$/.test(query);
    
    // API URL
    const apiUrl = isBarcode
        ? `https://world.openfoodfacts.org/api/v0/product/${query}.json`
        : `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=1`;

    // --- DÜZELTME: HEADERS KALDIRILDI ---
    // Tarayıcıdan yapılan isteklerde 'User-Agent' göndermek CORS hatasına sebep olur.
    // Bu yüzden sadece URL'e istek atıyoruz.
    fetch(apiUrl)
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP hatası! Durum: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        resetButton(btn);
        let product = null;
        
        // Barkod sorgusu sonucu
        if (isBarcode) {
            if (data.status === 1) product = data.product;
        } 
        // İsim sorgusu sonucu
        else {
            if (data.products && data.products.length > 0) product = data.products[0];
        }

        if (product) {
            showResultV4(product);
        } else {
            alert(`"${query}" bulunamadı. Lütfen tam adını veya barkodunu deneyin.`);
        }
    })
    .catch(err => {
        console.error("API Hatası Detayı:", err);
        resetButton(btn);
        
        if (err.message.includes('429')) {
            alert("Çok fazla istek gönderdiniz. Lütfen 30 saniye bekleyip tekrar deneyin.");
        } else {
            alert("Ürün bilgisine ulaşılamadı. İnternet bağlantınızı kontrol edin veya başka bir ürün deneyin.");
        }
    });
};

function resetButton(btn) {
    if (btn) {
        btn.innerHTML = 'ANALİZ ET';
        btn.style.opacity = '1';
        btn.disabled = false;
    }
}

// --- SONUÇ GÖSTERME (V4) ---
function showResultV4(p) {
    const popup = document.getElementById('resultState');
    if (!popup) return;

    // 1. Temel Bilgiler
    document.getElementById('resImg').src = p.image_url || 'img/favicon.png';
    document.getElementById('resName').innerText = p.product_name || 'İsimsiz Ürün';
    document.getElementById('resBrand').innerText = p.brands || 'Bilinmiyor';

    // 2. Karar Mantığı
    const analysis = analyzeProduct(p);

    // 3. Karar Bandı
    const band = document.getElementById('decisionBand');
    band.className = `decision-band ${analysis.cssClass}`;
    document.getElementById('dbIcon').className = `fa-solid ${analysis.icon}`;
    document.getElementById('dbTitle').innerText = analysis.title;
    document.getElementById('dbReason').innerText = analysis.reason;

    // 4. Skor
    document.getElementById('trustScoreVal').innerText = analysis.score;
    document.getElementById('scoreLabel').innerText = analysis.scoreText;
    document.getElementById('scoreLabel').className = `s-label ${analysis.cssClass}`;
    
    const factorsList = document.getElementById('scoreFactors');
    if(factorsList) {
        factorsList.innerHTML = analysis.factors.map(f => `<li>${f}</li>`).join('');
    }

    // 5. Risk Dağılımı
    const statusContent = document.getElementById('statusContent');
    if(statusContent) {
        statusContent.className = `rd-tag ${analysis.contentTag}`;
        statusContent.innerText = analysis.contentText;
    }
    
    const statusTrace = document.getElementById('statusTrace');
    if(statusTrace) {
        statusTrace.className = `rd-tag ${analysis.traceTag}`;
        statusTrace.innerText = analysis.traceText;
    }

    // 6. İçerik
    const ingText = p.ingredients_text_tr || p.ingredients_text || "İçerik verisi API'de bulunamadı.";
    renderIngredients(ingText);

    // 7. Besin Değerleri
    fillNutritionTable(p.nutriments);

    // 8. CTA
    const marketBtn = document.getElementById('btnFindMarket');
    if (marketBtn) {
        // Eğer güvenliyse "Market'te Bul" butonunu göster (Opsiyonel)
        marketBtn.style.display = (analysis.score >= 80) ? 'flex' : 'none';
    }

    // Popup Aç
    popup.style.display = 'flex';
    setTimeout(() => {
        popup.classList.add('active');
    }, 100);
}

// --- KARAR MANTIĞI ---
function analyzeProduct(p) {
    const text = (p.ingredients_text || "").toLowerCase();
    const traces = (p.traces || "").toLowerCase();
    const labels = (p.labels || "").toLowerCase() + (p.categories || "").toLowerCase();

    // 1. KIRMIZI: Gluten Var
    const bad = ['gluten', 'buğday', 'wheat', 'arpa', 'barley', 'çavdar', 'rye', 'malt', 'bulgur'];
    if (bad.some(k => text.includes(k))) {
        return {
            title: "GLUTEN İÇERİR - UYGUN DEĞİL",
            reason: "İçerik listesinde doğrudan gluten kaynağı tespit edildi.",
            cssClass: "danger", icon: "fa-xmark",
            score: 0, scoreText: "Riskli",
            factors: ["Glutenli bileşen var", "Tüketime uygun değil", "Çölyak için tehlikeli"],
            contentTag: "risk", contentText: "Gluten Var",
            traceTag: "risk", traceText: "Yüksek"
        };
    }

    // 2. TURUNCU: Çapraz Bulaş
    if (traces.includes('gluten') || traces.includes('wheat') || traces.includes('buğday')) {
        return {
            title: "İÇERİK UYGUN, BULAŞ RİSKİ VAR",
            reason: "İçerik temiz ancak üretim hattında eser miktar riski var.",
            cssClass: "risk", icon: "fa-triangle-exclamation",
            score: 45, scoreText: "Dikkat",
            factors: ["Doğrudan gluten yok", "Üretim hattı riskli", "Çölyak için önerilmez"],
            contentTag: "safe", contentText: "Temiz",
            traceTag: "risk", traceText: "Var"
        };
    }

    // 3. YEŞİL: Sertifikalı
    if (labels.includes('gluten-free') || labels.includes('glutensiz') || labels.includes('en:gluten-free')) {
        return {
            title: "GLUTENSİZ - DİYETE UYGUN",
            reason: "Ürün resmi olarak sertifikalandırılmış ve güvenli.",
            cssClass: "safe", icon: "fa-check-double",
            score: 100, scoreText: "Güvenli",
            factors: ["Sertifikalı ürün", "Analiz raporu temiz", "Çapraz bulaş yok"],
            contentTag: "safe", contentText: "Temiz",
            traceTag: "safe", traceText: "Yok"
        };
    }

    // 4. MAVİ: Diyet Uygun
    return {
        title: "DİYETE UYGUN (SERTİFİKASIZ)",
        reason: "İçerik temiz görünüyor ancak resmi sertifikası yok.",
        cssClass: "diet", icon: "fa-check",
        score: 85, scoreText: "İyi",
        factors: ["İçerik temiz", "Sertifika bulunamadı", "Diyet için uygun"],
        contentTag: "safe", contentText: "Temiz",
        traceTag: "unknown", traceText: "Belirsiz"
    };
}

// --- YARDIMCI FONKSİYONLAR ---
function renderIngredients(text) {
    const box = document.getElementById('ingredientListDisplay');
    if(!box) return;
    
    const bad = ['gluten', 'buğday', 'arpa', 'çavdar', 'malt', 'nişasta'];
    let html = text;
    bad.forEach(word => {
        const regex = new RegExp(`(${word})`, 'gi');
        html = html.replace(regex, '<span class="highlight-risk">$1</span>');
    });
    box.innerHTML = html;
}

function fillNutritionTable(n) {
    const nutriGrid = document.querySelector('.nutri-grid');
    if(!nutriGrid) return;

    if (!n) {
        nutriGrid.innerHTML = '<p style="padding:10px; color:#999;">Besin değeri bulunamadı.</p>';
        return;
    }

    nutriGrid.innerHTML = `
        <div class="n-box"><span>Kalori</span><strong>${Math.round(n['energy-kcal_100g'] || 0)}</strong><small>kcal</small></div>
        <div class="n-box"><span>Yağ</span><strong>${(n['fat_100g'] || 0).toFixed(1)}</strong><small>g</small></div>
        <div class="n-box"><span>Karb.</span><strong>${(n['carbohydrates_100g'] || 0).toFixed(1)}</strong><small>g</small></div>
        <div class="n-box"><span>Şeker</span><strong>${(n['sugars_100g'] || 0).toFixed(1)}</strong><small>g</small></div>
        <div class="n-box"><span>Protein</span><strong>${(n['proteins_100g'] || 0).toFixed(1)}</strong><small>g</small></div>
        <div class="n-box"><span>Tuz</span><strong>${(n['salt_100g'] || 0).toFixed(2)}</strong><small>g</small></div>
    `;
}

window.openTab = function(evt, tabName) {
    document.querySelectorAll('.a-tab-content').forEach(t => t.style.display = 'none');
    document.querySelectorAll('.t-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(tabName).style.display = 'block';
    evt.currentTarget.classList.add('active');
}

function addToHistory(query) {
    let history = JSON.parse(localStorage.getItem('searchHistory')) || [];
    history = history.filter(item => item !== query);
    history.unshift(query);
    if (history.length > 5) history.pop();
    localStorage.setItem('searchHistory', JSON.stringify(history));
}

function showSearchHistory() {
    const history = JSON.parse(localStorage.getItem('searchHistory')) || [];
    const suggestionsBox = document.getElementById('suggestionsList');
    
    if (!suggestionsBox) return;
    
    if (history.length === 0) {
        suggestionsBox.style.display = 'none';
        return;
    }

    suggestionsBox.innerHTML = '';
    const title = document.createElement('div');
    title.innerText = 'Son Aramalar';
    title.style.cssText = 'padding:10px 15px; font-size:11px; color:#999; font-weight:700; background:#fcfcfc; border-bottom:1px solid #eee;';
    suggestionsBox.appendChild(title);

    history.forEach(item => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        div.innerHTML = `<i class="fa-solid fa-clock-rotate-left" style="color:#ccc; margin-right:10px;"></i> ${item}`;
        div.onclick = () => {
            const input = document.getElementById('analysisInput');
            input.value = item;
            window.goAnalyze();
        };
        suggestionsBox.appendChild(div);
    });

    suggestionsBox.style.display = 'block';
}

window.closeResult = function() {
    const popup = document.getElementById('resultState');
    if(popup) {
        popup.classList.remove('active');
        setTimeout(() => popup.style.display = 'none', 300);
    }
    // Inputu temizle
    const input = document.getElementById('analysisInput');
    if(input) input.value = '';
};

/* =========================================
   BARKOD OKUYUCU OPTİMİZASYONU (HIZLI, YATAY & ZOOM)
   ========================================= */

let html5QrCode = null;

window.openBarcodeScanner = function() {
    const modal = document.getElementById('barcodeModal');
    if(modal) modal.style.display = 'flex';

    if (!html5QrCode) {
        html5QrCode = new Html5Qrcode("reader");
    }

    const config = {
        fps: 30, // 30 kare tarama ile çok daha akıcı
        qrbox: { width: 300, height: 150 }, // Market barkodları için yatay tarama kutusu
        aspectRatio: 1.0,
        formatsToSupport: [
            Html5QrcodeSupportedFormats.EAN_13,
            Html5QrcodeSupportedFormats.EAN_8,
            Html5QrcodeSupportedFormats.UPC_A,
            Html5QrcodeSupportedFormats.UPC_E,
            Html5QrcodeSupportedFormats.CODE_128
        ]
    };

    const videoConstraints = {
        facingMode: "environment",
        advanced: [{ focusMode: "continuous" }] // Sürekli otomatik odaklanma
    };

    const qrCodeSuccessCallback = (decodedText, decodedResult) => {
        window.closeBarcodeScanner();
        
        const input = document.getElementById('analysisInput');
        if(input) {
            input.value = decodedText;
            
            // Analizi otomatik başlat
            setTimeout(() => {
                window.goAnalyze();
            }, 300);
        }
    };

    html5QrCode.start(
        videoConstraints,
        config,
        qrCodeSuccessCallback,
        (errorMessage) => {
            // Hata mesajlarını yoksay, saniyede 30 kere konsolu kirletmemesi için
        }
    ).then(() => {
        applyZoomIfAvailable(); // Kamera açılınca zoom yapmayı dene
    }).catch((err) => {
        console.error("Kamera başlatılamadı:", err);
        alert("Kamera izni alınamadı veya arka kamera bulunamadı. Lütfen tarayıcı izinlerini kontrol edin.");
    });
};

window.closeBarcodeScanner = function() {
    const modal = document.getElementById('barcodeModal');
    if(modal) modal.style.display = 'none';

    if (html5QrCode && html5QrCode.isScanning) {
        html5QrCode.stop().then(() => {
            console.log("Kamera durduruldu.");
        }).catch((err) => {
            console.error("Kamera durdurulurken hata:", err);
        });
    }
};

// Donanımsal Zoom Desteği
function applyZoomIfAvailable() {
    const videoElement = document.querySelector("#reader video");
    if (!videoElement) return;

    const mediaStream = videoElement.srcObject;
    if (!mediaStream) return;

    const track = mediaStream.getVideoTracks()[0];
    const capabilities = track.getCapabilities();
    
    if (capabilities.zoom) {
        const zoomLevel = Math.min(capabilities.zoom.max, 2.0); // Güvenli şekilde en fazla 2x zoom
        track.applyConstraints({
            advanced: [{ zoom: zoomLevel }]
        }).catch(err => console.log("Zoom desteklenmiyor veya reddedildi:", err));
    }
}