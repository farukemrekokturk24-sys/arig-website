/* =========================================
   ARIG - TARİF MODÜLÜ (recipes.js)
   ========================================= */

const recipesDB = [
    {
        id: 1,
        title: "Glutensiz Yaban Mersinli Kek",
        desc: "Sinangil Glutensiz Un ile hazırlanan, içi yumuşacık ve taze yaban mersini dolgulu nefis bir kek. Çay saatleriniz için hem hafif hem de güvenli bir lezzet.",
        img: "img/yaban.jpg",
        time: "45 dk",
        level: "Kolay",
        levelClass: "easy",
        servings: "8-10 Dilim",
        cal: "265 kcal",
        author: "Şef Elif Yılmaz",
        authorImg: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop",
        date: "30 Ara 2025",
        category: "tatli",
        
        // Malzemeler
        ingredients: [
            { 
                name: "Sinangil Glutensiz Un", 
                amount: "2.5", 
                unit: "su bardağı", 
                isSellable: true, 
                productId: 2 // BU ID, LİNKE YÖNLENDİRİR (product-detail.html?id=2)
            },
            { name: "Toz Şeker", amount: "1", unit: "su bardağı", isSellable: false },
            { name: "Yumurta (Oda Sıcaklığında)", amount: "3", unit: "adet", isSellable: false },
            { name: "Yoğurt", amount: "1", unit: "su bardağı", isSellable: false },
            { name: "Sıvı Yağ", amount: "1/2", unit: "su bardağı", isSellable: false },
            { name: "Kabartma Tozu", amount: "1", unit: "paket", isSellable: false },
            { name: "Şekerli Vanilin", amount: "1", unit: "paket", isSellable: false },
            { name: "Taze Yaban Mersini", amount: "150", unit: "gr", isSellable: false },
            { name: "Limon Kabuğu Rendesi", amount: "1", unit: "adet", isSellable: false }
        ],

        // Hazırlanış Adımları
        steps: [
            "Yumurtaları ve toz şekeri derin bir karıştırma kabında köpük köpük olana kadar (yaklaşık 5-6 dakika) mikserle çırpın.",
            "Karışıma sıvı yağ ve yoğurdu ekleyip düşük devirde sadece karışana kadar çırpmaya devam edin.",
            "Ayrı bir kapta Sinangil Glutensiz Un, kabartma tozu ve vanilini eleyin. Bu işlem kekinizin daha iyi kabarmasını sağlar.",
            "Kuru karışımı sıvı karışıma yavaşça ekleyin. Mikser kullanmadan, bir spatula yardımıyla alttan üste doğru (söndürmeden) homojen olana kadar karıştırın.",
            "Yaban mersinlerini yıkayıp kuruladıktan sonra hafifçe unlayın (bu, meyvelerin dibe çökmesini engeller) ve harca ekleyip nazikçe karıştırın.",
            "Kek kalıbınızı yağlayın veya yağlı kağıt serin. Hazırladığınız harcı kalıba dökün ve üzerini düzeltin.",
            "Önceden ısıtılmış 170 derece fırında, kapağını açmadan yaklaşık 35-40 dakika pişirin. Kürdan testi yaparak içinin piştiğinden emin olun.",
            "Fırından çıkan keki oda sıcaklığına gelene kadar kalıpta dinlendirin, ardından dilimleyerek servis yapın."
        ],

        // Besin Değerleri (1 Dilim)
        nutrition: {
            karb: "32g",
            protein: "4.5g",
            yag: "11g",
            seker: "18g"
        }
    },
    {
        id: 2,
        title: "İtalyan Usulü Glutensiz Pizza",
        desc: "İncecik hamuru, çıtır kenarları ve sünmeye doyamayan peyniriyle, glutensiz beslenmede pizzadan vazgeçmek zorunda olmadığınızın kanıtı. Schär Mix B ile tam kıvamında.",
        img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1000&auto=format&fit=crop",
        time: "65 dk",
        level: "Orta",
        levelClass: "medium",
        servings: "2 Adet (Orta Boy)",
        cal: "310 kcal",
        author: "Şef Caner Erkin",
        authorImg: "https://randomuser.me/api/portraits/men/32.jpg",
        date: "02 Oca 2025",
        category: "anayemek",

        // Malzemeler
        ingredients: [
            { 
                name: "Schär Mix B Ekmek Unu", 
                amount: "300", 
                unit: "gr", 
                isSellable: true, 
                productId: 4 // Schär Mix B Unu'nun ID'si (Market DB'nizdeki ID ile aynı olmalı)
            },
            { name: "Kuru Maya", amount: "1", unit: "paket (10g)", isSellable: false },
            { name: "Ilık Su", amount: "250", unit: "ml", isSellable: false },
            { name: "Zeytinyağı", amount: "2", unit: "yemek kaşığı", isSellable: false },
            { name: "Toz Şeker (Maya için)", amount: "1", unit: "tatlı kaşığı", isSellable: false },
            { name: "Tuz", amount: "1", unit: "çay kaşığı", isSellable: false },
            { name: "Mozzarella Peyniri", amount: "200", unit: "gr", isSellable: false },
            { name: "Pizza Sosu", amount: "1", unit: "kase", isSellable: false }
        ],

        // Hazırlanış Adımları (Püf Noktalarıyla)
        steps: [
            "Küçük bir kapta ılık su, kuru maya ve şekeri karıştırın. Mayanın aktifleşip köpürmesi için 5-10 dakika bekleyin.",
            "Geniş bir yoğurma kabına unu ve tuzu alın. Ortasını havuz gibi açın. Kabaran mayalı suyu ve zeytinyağını ortasına dökün.",
            "Hamuru yoğurmaya başlayın. Glutensiz hamur, normal hamura göre daha yapışkan olur, bu yüzden fazla un eklemekten kaçının. Pürüzsüz ama ele yapışan bir kıvam olmalı.",
            "Hamurun üzerini nemli bir bezle veya streç filmle kapatın. Ilık bir ortamda 40-45 dakika mayalanmaya bırakın (Hacmi iki katına çıkmalı).",
            "Mayalanan hamuru ikiye bölün. Ellerinizi zeytinyağıyla yağlayarak hamuru yağlı kağıt serili fırın tepsisine elinizle bastırarak açın. Kenarlarını hafifçe kalın bırakın.",
            "Üzerine pizza sosunu sürün, rendelenmiş mozzarella peynirini ve dilediğiniz malzemeleri (sucuk, mısır, zeytin vb.) ekleyin.",
            "Fırınınızı önceden en yüksek dereceye (220-250 derece) ayarlayın. Pizza, yüksek ısıyı sever.",
            "Pizzayı ısınmış fırının alt rafına yakın koyun ve kenarları kızarana kadar yaklaşık 15-20 dakika pişirin."
        ],

        // Besin Değerleri (1 Dilim)
        nutrition: {
            karb: "42g",
            protein: "8g",
            yag: "10g",
            seker: "3g"
        }
    },
    {
        id: 3,
        title: "Glutensiz Sufle",
        desc: "Çikolata krizlerinin en lezzetli çözümü! Dışı kek kıvamında, içi akışkan çikolata dolgulu, restoran kalitesinde glutensiz sufle tarifi. Sinangil un ile tam kıvamında.",
        img: "img/sufle.png",
        time: "20 dk",
        level: "Orta",
        levelClass: "medium", // Pişirme süresi kritik olduğu için
        servings: "4 Porsiyon",
        cal: "380 kcal",
        author: "Şef Caner Erkin",
        authorImg: "https://randomuser.me/api/portraits/men/32.jpg",
        date: "10 Oca 2025",
        category: "tatli",
        
        // Malzemeler
        ingredients: [
            { 
                name: "Sinangil Glutensiz Un", 
                amount: "2", 
                unit: "yemek kaşığı", 
                isSellable: true, 
                productId: 2 // Sinangil Un Ürün Sayfasına Gider
            },
            { name: "Bitter Çikolata (%60-70)", amount: "80", unit: "gr", isSellable: false },
            { name: "Tereyağı", amount: "50", unit: "gr", isSellable: false },
            { name: "Yumurta", amount: "2", unit: "adet", isSellable: false },
            { name: "Toz Şeker", amount: "2", unit: "yemek kaşığı", isSellable: false },
            { name: "Tuz", amount: "1", unit: "tutam", isSellable: false },
            { name: "Kakao (Kapları yağlamak için)", amount: "1", unit: "tatlı kaşığı", isSellable: false }
        ],

        // Hazırlanış Adımları (Püf Noktalarıyla)
        steps: [
            "Fırınınızı önceden 200 dereceye (alt-üst ayar) getirin. Sufle kaplarınızı tereyağı ile iyice yağlayın ve içine kakao serpiştirin (Bu, suflenin rahat kabarmasını sağlar).",
            "Bitter çikolata ve tereyağını cam bir kaseye alın. Benmari usulü (kaynayan suyun üzerine oturtarak) eritin. Pürüzsüz olunca ocaktan alıp ılınmaya bırakın.",
            "Ayrı bir kapta yumurtaları ve toz şekeri, karışım beyazlayıp köpük kıvamına gelene kadar mikserle çırpın.",
            "Ilınmış çikolatalı karışımı, yumurtalı karışıma yavaşça ekleyin ve spatula ile alttan üste doğru nazikçe karıştırın.",
            "Son olarak Sinangil Glutensiz Unu ve bir tutam tuzu eleyerek ekleyin. Söndürmeden karıştırın.",
            "Harcı sufle kaplarına paylaştırın. (Kapların üzerinde bir parmak boşluk bırakın).",
            "**Püf Noktası:** Akışkan kıvam için fırında kalma süresi çok önemlidir. Önceden ısınmış fırında tam 8-10 dakika pişirin. Üzeri kabuk tutup kenarları pişince hemen çıkarın.",
            "Fırından çıkar çıkmaz üzerine pudra şekeri serperek sıcak servis yapın."
        ],

        // Besin Değerleri (1 Porsiyon)
        nutrition: {
            karb: "35g",
            protein: "6g",
            yag: "24g",
            seker: "22g"
        }
    },
   {
        id: 4,
        title: "Tam Kıvamında Glutensiz Krep",
        desc: "Kahvaltıların vazgeçilmezi! Yırtılmayan, kurumayan ve incecik dokusuyla klasik krepleri aratmayan, tam ölçülü ve garantili glutensiz krep tarifi.",
        img: "https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=1000&auto=format&fit=crop",
        time: "25 dk",
        level: "Kolay",
        levelClass: "easy",
        servings: "6-8 Adet",
        cal: "145 kcal",
        author: "Şef Elif Yılmaz",
        authorImg: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop",
        date: "05 Oca 2025",
        category: "kahvalti",
        
        // Malzemeler
        ingredients: [
            { 
                name: "Sinangil Glutensiz Un", 
                amount: "1.5", 
                unit: "su bardağı", 
                isSellable: true, 
                productId: 2 // Sinangil Un Ürün Sayfasına Gider
            },
            { name: "Süt (veya Laktozsuz Süt)", amount: "1.5", unit: "su bardağı", isSellable: false },
            { name: "Su (Oda sıcaklığında)", amount: "1/2", unit: "su bardağı", isSellable: false },
            { name: "Yumurta", amount: "2", unit: "adet", isSellable: false },
            { name: "Sıvı Yağ", amount: "2", unit: "yemek kaşığı", isSellable: false },
            { name: "Tuz", amount: "1", unit: "çay kaşığı", isSellable: false },
            { name: "Toz Şeker (İsteğe bağlı)", amount: "1", unit: "tatlı kaşığı", isSellable: false }
        ],

        // Hazırlanış Adımları (Püf Noktalarıyla)
        steps: [
            "Derin bir karıştırma kabına yumurtaları kırın. Üzerine süt, su ve sıvı yağı ekleyip tel çırpıcı ile homojen olana kadar karıştırın.",
            "Sıvı karışıma Sinangil Glutensiz Un, tuz ve (kullanacaksanız) şekeri ekleyin. Topak kalmayana kadar iyice çırpın. Kıvamı boza kıvamından biraz daha akışkan olmalıdır.",
            "**Püf Noktası:** Hazırladığınız harcı buzdolabında 10-15 dakika dinlendirin. Glutensiz unun sıvıyı iyice çekmesi ve kreplerin yırtılmaması için bu adım çok önemlidir.",
            "Yapışmaz tabanlı bir tavayı (krep tavası) orta ateşte ısıtın ve fırça yardımıyla çok az yağlayın.",
            "Dinlenen harçtan bir kepçe alıp tavaya dökün ve tavayı hızlıca çevirerek harcın her yere eşit yayılmasını sağlayın.",
            "Krebin altı hafifçe kızarıp üzeri göz göz olunca bir spatula yardımıyla ters çevirin. Diğer yüzünü de yaklaşık 30-40 saniye pişirin.",
            "Pişen krepleri üst üste dizerek servis tabağına alın (kurumamaları için üzerini temiz bir bezle örtebilirsiniz). Bal, reçel veya peynirle servis yapın."
        ],

        // Besin Değerleri (1 Adet)
        nutrition: {
            karb: "18g",
            protein: "4g",
            yag: "6g",
            seker: "2g"
        }
    },
];

// 2. SAYFA YÖNETİMİ
document.addEventListener('DOMContentLoaded', () => {
    
    // A. Tarifler Listeleme Sayfası
    if (window.location.pathname.includes('tarifler')) {
        initRecipeFilters();
    }

    // B. Tarif Detay Sayfası
    if (window.location.pathname.includes('tarif-detay.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const id = parseInt(urlParams.get('id'));
        if(id) loadRecipeDetail(id);
    }
});

// 3. FİLTRELEME VE LİSTELEME
function initRecipeFilters() {
    const grid = document.getElementById('recipeGrid');
    const emptyState = document.getElementById('emptyState');
    const countLabel = document.getElementById('resultCount');
    
    if(!grid) return;

    // Elementler
    const searchInput = document.getElementById('recipeSearchInput');
    const categoryChips = document.querySelectorAll('.chip');
    const diffSelect = document.getElementById('diffFilter');
    const timeSelect = document.getElementById('timeFilter');
    const sortSelect = document.getElementById('sortRecipe');
    const resetBtn = document.getElementById('resetAllFilters');
    const emptyResetBtn = document.getElementById('btnEmptyReset');

    let filters = { search: "", category: "all", difficulty: "all", time: "all", sort: "newest" };

    function render() {
        grid.innerHTML = '';
        
        // Filtrele
        let filtered = recipesDB.filter(r => {
            const sMatch = r.title.toLowerCase().includes(filters.search) || r.category.includes(filters.search);
            const cMatch = filters.category === 'all' || r.category === filters.category;
            
            let dMatch = true;
            if(filters.difficulty === 'easy') dMatch = r.level === 'Kolay';
            if(filters.difficulty === 'medium') dMatch = r.level === 'Orta';
            if(filters.difficulty === 'hard') dMatch = r.level === 'Zor';
            
            let tMatch = true;
            const mins = parseInt(r.time);
            if(filters.time === 'short') tMatch = mins <= 15;
            if(filters.time === 'medium') tMatch = mins > 15 && mins <= 30;
            if(filters.time === 'long') tMatch = mins > 30;

            return sMatch && cMatch && dMatch && tMatch;
        });

        // Sırala
        if(filters.sort === 'time_asc') filtered.sort((a,b) => parseInt(a.time) - parseInt(b.time));
        if(filters.sort === 'cal_asc') filtered.sort((a,b) => parseInt(a.cal) - parseInt(b.cal));

        // Ekrana Bas
        if (countLabel) countLabel.innerText = `${filtered.length} tarif listeleniyor`;

        if (filtered.length === 0) {
            grid.style.display = 'none';
            if(emptyState) emptyState.style.display = 'block';
        } else {
            grid.style.display = 'grid';
            if(emptyState) emptyState.style.display = 'none';

            filtered.forEach(r => {
                const card = document.createElement('article');
                card.className = 'rc-card';
                card.onclick = () => window.location.href = `tarif-detay.html?id=${r.id}`;
                card.innerHTML = `
                    <div class="rc-image">
                        <div class="rc-badges">
                            <span class="badge diff ${r.levelClass}">${r.level}</span>
                        </div>
                        <img src="${r.img}" alt="${r.title}">
                    </div>
                    <div class="rc-details">
                        <h3>${r.title}</h3>
                        <div class="rc-meta-row">
                            <span><i class="fa-regular fa-clock"></i> ${r.time}</span>
                            <span class="dot">•</span>
                            <span>${r.cal}</span>
                        </div>
                    </div>
                `;
                grid.appendChild(card);
            });
        }
    }

    // Event Listeners
    categoryChips.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryChips.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            filters.category = btn.dataset.val;
            render();
        });
    });

    if(searchInput) searchInput.addEventListener('input', (e) => { filters.search = e.target.value.toLowerCase().trim(); render(); });
    if(diffSelect) diffSelect.addEventListener('change', (e) => { filters.difficulty = e.target.value; render(); });
    if(timeSelect) timeSelect.addEventListener('change', (e) => { filters.time = e.target.value; render(); });
    if(sortSelect) sortSelect.addEventListener('change', (e) => { filters.sort = e.target.value; render(); });

    const resetAll = () => {
        filters = { search: "", category: "all", difficulty: "all", time: "all", sort: "newest" };
        if(searchInput) searchInput.value = "";
        categoryChips.forEach(c => c.classList.remove('active'));
        document.querySelector('.chip[data-val="all"]').classList.add('active');
        document.querySelectorAll('select').forEach(s => s.selectedIndex = 0);
        render();
    };

    if(resetBtn) resetBtn.addEventListener('click', resetAll);
    if(emptyResetBtn) emptyResetBtn.addEventListener('click', resetAll);

    render();
}

/// ... (Veritabanı kısmı AYNI kalsın, recipesDB dizisine dokunma) ...

// --- YENİ VE GARANTİLİ DETAY FONKSİYONU ---
function loadRecipeDetail(id) {
    const recipe = recipesDB.find(r => r.id === id);

    if (!recipe) {
        document.querySelector('.recipe-page-wrapper').innerHTML = "<div class='container' style='padding:100px; text-align:center;'><h2>Tarif bulunamadı.</h2></div>";
        return;
    }

    // 1. METİNLERİ DOLDUR
    const setText = (eid, val) => { const el = document.getElementById(eid); if(el) el.innerText = val; };
    
    setText('recTitle', recipe.title);
    setText('recDesc', recipe.desc);
    setText('recTime', recipe.time);
    setText('recLevel', recipe.level);
    setText('recServings', recipe.servings);
    setText('recCal', recipe.cal);
    setText('authName', recipe.author);

    // 2. GÖRSELLERİ DOLDUR (KAPAK VE YAZAR) - BU KISIM ÖNEMLİ
    const heroImg = document.getElementById('recImg');
    const authorImg = document.getElementById('authImg');

    if (heroImg) {
        // Veritabanındaki resim yolunu direkt basıyoruz
        heroImg.src = recipe.img; 
        // Eğer 'no-img' sınıfı varsa kaldır (Görsel geldiği için)
        heroImg.parentElement.classList.remove('no-img');
    }
    
    if (authorImg) {
        authorImg.src = recipe.authorImg;
    }

    // Seviye Rengi
    const lvl = document.getElementById('recLevel');
    if(lvl) lvl.className = `meta-item badge ${recipe.levelClass || 'medium'}`;

    // 3. MALZEMELER LİSTESİ
    const ingList = document.getElementById('ingList');
    if(ingList) {
        ingList.innerHTML = '';
        if(document.getElementById('ingCount')) {
            document.getElementById('ingCount').innerText = `${recipe.ingredients.length} kalem`;
        }

        recipe.ingredients.forEach((ing) => {
            let actionHtml = '';
            
            // Link veya Sepet Butonu
            if(ing.isSellable && ing.productId) {
                actionHtml = `
                <a href="javascript:void(0)" onclick="window.open('product-detail.html?id=${ing.productId}', '_blank')" class="ing-link" title="Ürünü Gör">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>`;
            }

            const html = `
            <li class="ing-check-item">
                <label class="custom-checkbox">
                    <input type="checkbox">
                    <span class="checkmark"></span>
                    <span class="ing-name">
                        <strong class="amount">${ing.amount} ${ing.unit}</strong> 
                        ${ing.name}
                        ${ing.isSellable ? '<span class="gf-badge">Market</span>' : ''}
                    </span>
                </label>
                ${actionHtml}
            </li>`;
            ingList.innerHTML += html;
        });
    }

    // 4. ADIMLAR (CHECKLIST)
    const stepsList = document.getElementById('stepsList');
    if(stepsList) {
        stepsList.innerHTML = '';
        recipe.steps.forEach((step, index) => {
            const html = `
            <label class="step-card-interactive">
                <input type="checkbox" class="step-check-input">
                <div class="step-card-content">
                    <div class="step-header">
                        <span class="step-index">${index + 1}</span>
                        <h4>Adım ${index + 1}</h4>
                    </div>
                    <p>${step}</p>
                </div>
                <div class="step-success-icon"><i class="fa-solid fa-check"></i></div>
            </label>`;
            stepsList.innerHTML += html;
        });
    }

    // 5. BESİN DEĞERLERİ
    const nutriBox = document.getElementById('nutritionBars');
    if(nutriBox && recipe.nutrition) {
        const items = [
            { label: 'Karb.', val: recipe.nutrition.karb, max: 100, color: '#F4A261' },
            { label: 'Protein', val: recipe.nutrition.protein, max: 20, color: '#2A9D8F' },
            { label: 'Yağ', val: recipe.nutrition.yag, max: 20, color: '#E76F51' },
            { label: 'Şeker', val: recipe.nutrition.seker, max: 20, color: '#E9C46A' }
        ];

        nutriBox.innerHTML = items.map(item => {
            const num = parseFloat(item.val);
            const percent = Math.min((num / item.max) * 100, 100);
            return `
            <div class="nutri-bar-item">
                <div class="nb-info"><span>${item.label}</span><strong>${item.val}</strong></div>
                <div class="nb-track"><div class="nb-fill" style="width:${percent}%; background:${item.color};"></div></div>
            </div>`;
        }).join('');
    }
}