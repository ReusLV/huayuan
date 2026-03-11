const products = [
    { id: 1, name: "华山泉天然泉水 (18.9L)", price: 18.0, desc: "【华山泉】始于1992年，曾为奥运会、亚运会指定用水。源自龙口250米深层岩隙，标准 18.9L 大容量，是三十年口碑之选。", imageUrl: "images/华山泉五加仑.jpg" },
    { id: 2, name: "华山泉 (12.3L)", price: 20.0, desc: "【华山泉】轻便 12.3L 规格。源自韶龟山谷 93% 森林覆盖区，天然弱碱，换水自如，适合追求生活品质的现代小家庭。", imageUrl: "images/华山泉12.3L.jpg" },
    { id: 3, name: "华山泉 (16L)", price: 18.0, desc: "【华山泉】黄金比例 16L。适配主流机型，传承三十年生产工艺，每一滴都经过岩层自然沥滤，口感圆润甘甜。", imageUrl: "images/16L.jpg" },
    { id: 4, name: "珍井一号 (18L)", price: 18.0, desc: "【珍井一号】主打深山山泉。18L 充足规格，坚持水源地直供，矿物质均衡，是品茶、养生的理想水源方案。", imageUrl: "images/珍井一号2.jpg" },
    { id: 5, name: "加仑加山泉水 (17.8L)", price: 18.0, desc: "【加仑加】经济高产款。17.8L 满足高频用水，清冽口感媲美名泉，是工业园区与繁忙单位的卓越性价比搭档。", imageUrl: "images/加仑加桶装水1.jpg" },
    { id: 6, name: "十里方圆桶装水 (18.9L)", price: 15.0, desc: "【十里方圆】社区惠民首选。18.9L 大容量，坚持每日新鲜入库，将优质山泉水的价格带回实惠，走入千家万户。", imageUrl: "images/十里方圆桶装水.jpg" },
    { id: 7, name: "农夫山泉 (19L)", price: 32.0, desc: "【农夫山泉】坚持高端品质，19L 特大装。天然水源地监测、先进灌装线生产，是大品牌忠实用户的信赖之选。", imageUrl: "images/农夫山泉桶装水.jpg" },
    { id: 8, name: "华山泉 (380ml*24支)", price: 23.0, desc: "【华山泉】380ml 会议精品。24支整箱装，曾款待多届体育盛事嘉宾。瓶体精致，商务洽谈与接待的最佳点缀。", imageUrl: "images/380ML2.jpg" },
    { id: 9, name: "华山泉 (600ml*24支)", price: 32.0, desc: "【华山泉】600ml 运动型支装。24支足量补给，三十年矿泉水工艺结晶，为您在户外探索中注入健康动力。", imageUrl: "images/600ML2.jpg" },
    { id: 10, name: "华山泉 (1.5L*12支)", price: 26.0, desc: "【华山泉】1.5L 大支系列。12支整箱，单支量足以支撑单人全天户外需求，居家急用与长途自驾的安心伴侣。", imageUrl: "images/1.5L.jpg" },
    { id: 11, name: "加仑加支装水 (428ml*24支)", price: 23.0, desc: "【加仑加】差异化 428ml 支装。24支整箱，握感符合人体工学，甘甜口感深受年轻人喜爱，极具活力的派发首选。", imageUrl: "images/加仑加支装水428ML.jpg" },
    { id: 12, name: "鼎湖山泉 (18.9L)", price: 22.0, desc: "【鼎湖山泉】始于2000年，引联合国自然保护区之水。18.9L 桶装，独具“自然密滤”专利，保留岭南名泉活性。", imageUrl: "images/鼎湖山泉.jpg" },
    { id: 13, name: "昆露山泉 (18.9L)", price: 18.0, desc: "【昆露山泉】洁净纯爽 18.9L。坚持多重深层过滤，确保水质如初生般纯净，是茶室与高端实验室常驻款。", imageUrl: "images/昆露山泉.jpg" },
    { id: 14, name: "农夫山泉一次性 (12.9L)", price: 24.0, desc: "【农夫山泉】12.9L 一次性桶。无二次污染疑虑，无需缴存押金，开盖即饮，代表现代便捷的用水工业高峰。", imageUrl: "images/华山泉12L.jpg" },
    { id: 15, name: "加仑加山泉 (5L*4支)", price: 36.0, desc: "【加仑加】家庭量贩 5L 规格。4支整箱，单支容量堪比小桶水，适合煮饭水机使用，是温馨家庭的厨房标配。", imageUrl: "images/加仑加支装水.jpg" }
];

const brands = [
    {
        name: "华山泉 (Huashan)",
        origin: "鹤山 · 龙口韶龟山谷",
        established: "1992",
        philosophy: "健康活力，始于1992",
        highlights: "曾指定为奥运会/亚运会中国体育代表团专用矿泉水",
        desc: "华山泉诞生于广东鹤山，水源取自地下250米深层岩隙。地处93%森林覆盖率的韶龟山谷，水质经自然沥滤而成，富含偏硅酸等微量元素，是三十年来广东人信赖的红色经典品牌。",
        icon: "🏺"
    },
    {
        name: "鼎湖山泉",
        origin: "肇庆 · 鼎湖山保护区",
        established: "2000",
        philosophy: "以水养人，自然密滤",
        highlights: "联合国自然资源保护区水源，国家标准起草单位",
        desc: "鼎湖山泉依托肇庆鼎湖山优越生态，首创“自然密滤”发明专利技术。保留岭南山泉的天然活性成分，是广东高净值家庭和对水质有极致要求的用户之选。",
        icon: "⛰️"
    },
    {
        name: "农夫山泉",
        origin: "全国多处优质水源地",
        established: "1996",
        philosophy: "大自然的搬运工",
        highlights: "中国包装饮用水销量领先品牌",
        desc: "农夫山泉致力于寻找全国范围内最优质的天然水源地。其产品以天然弱碱性为核心竞争力，坚持不添加任何人工矿物质，引领了中国天然饮用水的饮用风潮。",
        icon: "🌿"
    }
];

const tickets = [
    { name: "华山泉天然泉水水票", volume: "18.9L", price: 18.0, promo: "买 10 送 4" },
    { name: "珍井一号山泉水水票", volume: "18L", price: 18.0, promo: "买 10 送 4" },
    { name: "加仑加山泉水水票", volume: "17.8L", price: 18.0, promo: "买 10 送 2" },
    { name: "十里方圆桶装水水票", volume: "18.9L", price: 15.0, promo: "买 10 送 10" }
];

// DOM Elements
const productListEl = document.getElementById('product-list');
const ticketListEl = document.getElementById('ticket-list');
const navLinks = document.querySelectorAll('.nav-link');
const footerYearEl = document.getElementById('current-year');
const headerEl = document.querySelector('header');
const statsGridEl = document.getElementById('stats-grid');
const processGridEl = document.getElementById('process-grid');
const testimonialListEl = document.getElementById('testimonial-list');
const qualityTableBody = document.getElementById('quality-table-body');
const faqListEl = document.getElementById('faq-list');
const teamGridEl = document.getElementById('team-grid');
const resourceListEl = document.getElementById('resource-list');
const consumptionForm = document.getElementById('consumption-form');
const calculatorResultEl = document.getElementById('calculator-result');
const scrollProgress = document.getElementById('scroll-progress');
const backToTopBtn = document.getElementById('back-to-top');
const brandGridEl = document.getElementById('brand-grid');

// Intersection Observer for Animations
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

function registerFadeSections() {
    document.querySelectorAll('.fade-section').forEach(el => revealObserver.observe(el));
}

// Rendering Functions
function renderProducts() {
    if (!productListEl) return;
    productListEl.innerHTML = products.map(product => `
        <div class="product-card fade-section">
            <div class="product-image-container">
                <img src="${product.imageUrl}" alt="${product.name}" class="cursor-zoom-in" onclick="openLightbox('${product.imageUrl}', '${product.name}')" onerror="this.onerror=null;this.src='https://placehold.co/400x300/4A90E2/ffffff?text=Water'">
            </div>
            <div class="p-6 space-y-4">
                <div>
                    <h3 class="text-xl font-bold">${product.name}</h3>
                    <p class="text-sm opacity-60">${product.desc}</p>
                </div>
                <div class="flex justify-between items-center border-t border-black/5 dark:border-white/5 pt-4">
                    <span class="text-2xl font-extrabold text-water-blue">¥ ${product.price.toFixed(2)}</span>
                    <button class="px-4 py-2 bg-water-blue/10 text-water-blue rounded-full text-sm font-bold hover:bg-water-blue hover:text-white transition-all" onclick="alert('请联系客服：0750-8811111')">
                        预定
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderBrands() {
    if (!brandGridEl) return;
    brandGridEl.innerHTML = brands.map(b => `
        <div class="product-card p-10 fade-section group overflow-hidden">
            <div class="flex flex-col h-full">
                <div class="flex items-center gap-4 mb-8">
                    <div class="w-16 h-16 bg-water-blue/10 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-water-blue group-hover:text-white transition-all duration-500">
                        ${b.icon}
                    </div>
                    <div>
                        <h4 class="text-2xl font-black text-gray-900 dark:text-gray-100">${b.name}</h4>
                        <p class="text-sm font-bold text-water-blue opacity-80">${b.philosophy}</p>
                    </div>
                </div>
                
                <div class="space-y-4 mb-8">
                    <div class="grid grid-cols-2 gap-4 text-xs">
                        <div class="p-3 bg-gray-50 dark:bg-white/5 rounded-xl border border-black/5 dark:border-white/5">
                            <p class="opacity-50 uppercase font-black text-[10px] mb-1">创始年份</p>
                            <p class="font-bold dark:text-gray-300">${b.established}</p>
                        </div>
                        <div class="p-3 bg-gray-50 dark:bg-white/5 rounded-xl border border-black/5 dark:border-white/5">
                            <p class="opacity-50 uppercase font-black text-[10px] mb-1">水源地</p>
                            <p class="font-bold truncate dark:text-gray-300">${b.origin}</p>
                        </div>
                    </div>
                    <div class="p-4 bg-orange-500/5 rounded-xl border border-orange-500/10">
                        <p class="text-orange-600 font-bold text-[11px] flex items-center gap-2">
                            ⭐ 品牌高光
                        </p>
                        <p class="text-sm font-medium mt-1 leading-relaxed dark:text-gray-300">${b.highlights}</p>
                    </div>
                </div>

                <p class="text-sm leading-relaxed text-gray-500 dark:text-gray-400 flex-grow">${b.desc}</p>
            </div>
        </div>
    `).join('');
}

function renderTickets() {
    if (!ticketListEl) return;
    ticketListEl.innerHTML = tickets.map(ticket => `
        <div class="product-card p-8 fade-section flex flex-col items-center text-center relative overflow-hidden group">
            ${ticket.promo ? `<div class="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg group-hover:scale-110 transition-transform">${ticket.promo}</div>` : ''}
            <div class="w-20 h-20 bg-water-blue/10 rounded-2xl flex items-center justify-center mb-6 text-4xl group-hover:rotate-12 transition-transform">
                🎫
            </div>
            <h3 class="text-xl font-bold">${ticket.name}</h3>
            <p class="text-sm opacity-60 mt-2">规格：${ticket.volume}</p>
            <div class="my-6">
                <span class="text-4xl font-extrabold text-water-blue">¥ ${ticket.price.toFixed(0)}</span>
                <span class="text-sm opacity-40">/张</span>
            </div>
            <button class="w-full py-3 rounded-full border-2 border-water-blue text-water-blue font-bold hover:bg-water-blue hover:text-white transition-all" onclick="alert('请联系客服购买水票：0750-8811111')">
                立即咨询
            </button>
        </div>
    `).join('');
}

function renderStats() {
    if (!statsGridEl) return;
    const stats = [
        { label: '服务家庭', value: 20000, suffix: '+', desc: '深耕五邑地区卓越口碑' },
        { label: '累计配送', value: 40, suffix: '万吨', desc: '30年安全配送零事故' },
        { label: '极速送达', value: 1, suffix: 'h', desc: '智能核心调度系统支撑' },
        { label: '诚信之选', value: 23, suffix: '年', desc: '荣誉见证品牌硬核实力' }
    ];

    statsGridEl.innerHTML = stats.map((stat, idx) => `
        <div class="stat-card fade-section" data-target-value="${stat.value}" data-suffix="${stat.suffix}">
            <p class="text-sm tracking-widest opacity-60 uppercase font-bold mb-2">${stat.label}</p>
            <p class="stat-value" id="stat-${idx}">0</p>
            <p class="opacity-60 text-sm mt-2">${stat.desc}</p>
        </div>
    `).join('');
}

function animateStats() {
    if (!statsGridEl) return;
    const cards = statsGridEl.querySelectorAll('.stat-card');
    const animateCard = card => {
        const targetValue = parseFloat(card.dataset.targetValue || '0');
        const suffix = card.dataset.suffix || '';
        const displayEl = card.querySelector('.stat-value');
        let current = 0;
        const steps = 60;
        const increment = targetValue / steps;
        const interval = setInterval(() => {
            current += increment;
            if (current >= targetValue) {
                current = targetValue;
                clearInterval(interval);
            }
            const formatted = targetValue >= 1000 ? Math.round(current).toLocaleString() : current.toFixed(0);
            displayEl.textContent = `${formatted}${suffix}`;
        }, 16);
    };

    const statObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCard(entry.target);
                statObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });

    cards.forEach(card => statObserver.observe(card));
}

function renderQualityTable() {
    if (!qualityTableBody) return;
    const rows = [
        { metric: '偏硅酸', value: '35-70 mg/L', limit: '≥ 25 mg/L' },
        { metric: 'PH 值', value: '7.0 - 8.0', limit: '6.5 - 8.5' },
        { metric: '溶解性总固体', value: '200 - 400 mg/L', limit: '≤ 1000 mg/L' },
        { metric: '菌落总数', value: '未检出', limit: '< 100 CFU/mL' },
        { metric: '铜绿假单胞菌', value: '未检出', limit: '0 CFU/250mL' }
    ];

    qualityTableBody.innerHTML = rows.map(row => `
        <tr class="hover:bg-water-blue/5 transition-colors">
            <td data-label="指标">${row.metric}</td>
            <td data-label="华源实测值" class="font-bold text-water-blue">${row.value}</td>
            <td data-label="国标限值">${row.limit}</td>
        </tr>
    `).join('');
}

function renderProcess() {
    if (!processGridEl) return;
    const steps = [
        { title: '多渠道下单', desc: '支持电话、微信、办公系统多种方式，快速响应需求。' },
        { title: '严苛品控', desc: '坚持“每日鲜水”原则，所有产品批次可追溯，确保安全。' },
        { title: '智能调度', desc: '根据实时地理位置，自动匹配最优路径，极速送达。' },
        { title: '售后闭环', desc: '送货上门、空桶回收、定期消毒，全流程无忧体验。' }
    ];

    processGridEl.innerHTML = steps.map((step, index) => `
        <div class="product-card p-8 fade-section">
            <div class="text-water-blue font-black text-4xl opacity-20 mb-4">0${index + 1}</div>
            <h3 class="text-xl font-bold mb-3">${step.title}</h3>
            <p class="opacity-70">${step.desc}</p>
        </div>
    `).join('');
}

// Interactions
function setupScrollInteractions() {
    window.addEventListener('scroll', () => {
        // Scroll Progress
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (scrollProgress) scrollProgress.style.width = scrolled + "%";

        // Back to top visibility
        if (backToTopBtn) {
            if (winScroll > 500) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

function setupMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('nav-container');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
        nav.classList.toggle('hidden');
        document.body.style.overflow = nav.classList.contains('hidden') ? '' : 'hidden';
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.add('hidden');
            document.body.style.overflow = '';
        });
    });
}

// Toast Notification System
function showToast(message, icon = '✅') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// 3D Tilt Effect
function setup3DTilt() {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (centerY - y) / 15;
            const rotateY = (x - centerX) / 15;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });
}

// Scroll Spy
function setupScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });
}

function setupCopyContact() {
    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.title = '点击复制';
        card.addEventListener('click', () => {
            const textElement = card.querySelector('.font-bold, .font-semibold');
            if (!textElement) return;
            const text = textElement.textContent;
            navigator.clipboard.writeText(text).then(() => {
                showToast(`已成功复制：${text}`, '📋');
            });
        });
    });
}

function setupFAQInteractions() {
    if (!faqListEl) return;
    faqListEl.addEventListener('click', event => {
        const item = event.target.closest('.faq-item');
        if (!item) return;
        const answer = item.querySelector('.faq-answer');
        const isActive = item.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(el => {
            el.classList.remove('active');
            el.querySelector('.faq-answer').style.maxHeight = null;
        });

        if (!isActive) {
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
}

function setupCalculator() {
    if (!consumptionForm || !calculatorResultEl) return;

    // Fill product select
    const productSelect = document.getElementById('product-select');
    if (productSelect) {
        productSelect.innerHTML = products.map(p => `<option value="${p.id}">${p.name} - ¥${p.price.toFixed(1)}</option>`).join('');
    }

    // Quick select function
    window.setCalc = (people, intake, frequency, productId = 1) => {
        document.getElementById('people-count').value = people;
        document.getElementById('water-intake').value = intake;
        document.getElementById('weekdays').value = frequency;
        if (productSelect) productSelect.value = productId;
        // Trigger submit
        consumptionForm.dispatchEvent(new Event('submit'));
    };

    consumptionForm.addEventListener('submit', event => {
        event.preventDefault();

        // Show loading state for UX
        calculatorResultEl.innerHTML = `
            <div class="flex flex-col items-center justify-center py-12 gap-4 animate-in fade-in duration-500">
                <div class="spinner"></div>
                <p class="text-sm font-bold text-water-blue animate-pulse">华源 AI 正在为您规划方案...</p>
            </div>
        `;

        setTimeout(() => {
            const people = parseInt(document.getElementById('people-count').value);
            const intake = parseFloat(document.getElementById('water-intake').value);
            const weekly = parseInt(document.getElementById('weekdays').value);
            const productId = parseInt(document.getElementById('product-select').value);

            const selectedProduct = products.find(p => p.id === productId) || products[0];

            const volMatch = selectedProduct.name.match(/(\d+\.?\d*)L/);
            const unitVolume = volMatch ? parseFloat(volMatch[1]) : 18.9;

            const dailyTotalLiters = people * intake;
            const dailyBuckets = dailyTotalLiters / unitVolume;
            const perDelivery = Math.ceil((dailyBuckets * 7) / weekly);
            const monthlyBuckets = Math.round(dailyBuckets * 30);
            const monthlyCost = monthlyBuckets * selectedProduct.price;
            const unitLabel = (selectedProduct.name.includes('支') || selectedProduct.name.includes('装')) ? '箱' : '桶';

            calculatorResultEl.innerHTML = `
                <div class="animate-in fade-in zoom-in duration-500">
                    <div class="mb-6 p-4 bg-water-blue/5 rounded-2xl flex items-center gap-4 border border-water-blue/10">
                        <div class="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                            <img src="${selectedProduct.imageUrl}" class="w-full h-full object-cover">
                        </div>
                        <div>
                            <p class="text-xs font-bold opacity-50 uppercase">当前选择产品推荐</p>
                            <h4 class="font-bold text-lg">${selectedProduct.name}</h4>
                        </div>
                    </div>

                    <div class="grid md:grid-cols-3 gap-4 mb-8">
                        <div class="bg-water-blue/10 p-5 rounded-2xl text-center border border-water-blue/10">
                            <p class="text-[10px] font-bold uppercase tracking-wider opacity-60 mb-2">建议单次配送</p>
                            <p class="text-3xl font-black text-water-blue">${perDelivery}<span class="text-xs ml-1">${unitLabel}</span></p>
                        </div>
                        <div class="bg-gray-100 dark:bg-white/5 p-5 rounded-2xl text-center border border-black/5">
                            <p class="text-[10px] font-bold uppercase tracking-wider opacity-60 mb-2">预估月消耗</p>
                            <p class="text-2xl font-black">${monthlyBuckets}<span class="text-xs ml-1">${unitLabel}</span></p>
                        </div>
                        <div class="bg-water-dark/5 p-5 rounded-2xl text-center border border-black/5">
                            <p class="text-[10px] font-bold uppercase tracking-wider opacity-60 mb-2">预估月结算</p>
                            <p class="text-2xl font-black text-water-blue">¥${monthlyCost.toFixed(0)}</p>
                        </div>
                    </div>
                    
                    <div class="bg-water-light/20 dark:bg-white/5 p-6 rounded-2xl border border-dashed border-water-blue/30">
                        <h4 class="font-bold mb-4 flex items-center gap-2 text-water-blue">
                            ✨ 方案深度分析
                        </h4>
                        <div class="space-y-4 text-sm">
                            <div class="flex items-start gap-3">
                                <span class="text-xl">📊</span>
                                <p><span class="opacity-60">您的团队每月总需水量约为</span> <span class="font-bold">${(dailyTotalLiters * 30).toFixed(0)} 升</span>。根据您选择的 <strong>${selectedProduct.name}</strong>，这意味着每月大约需要配送 <strong>${monthlyBuckets}</strong> ${unitLabel} 补给。</p>
                            </div>
                            <div class="flex items-start gap-3">
                                <span class="text-xl">💰</span>
                                <p><span class="opacity-60">成本建议：</span> 按此方案，如果您购买 <strong>水票</strong>（通常买 10 送 2 或送 4），您的月度预算可降至约 <span class="text-green-600 font-bold font-mono">¥${(monthlyCost * 0.8).toFixed(0)}</span> 左右。</p>
                            </div>
                            ${monthlyBuckets >= 30 || productId === 9 || productId === 8 ? `
                            <div class="mt-4 p-4 bg-red-500/5 border border-red-500/20 rounded-xl">
                                <p class="text-red-600 font-bold flex items-center gap-2">
                                    📢 大宗需求特别优惠
                                </p>
                                <p class="mt-2 text-xs opacity-80">针对运动比赛或大型活动（月耗 >30 单位），我们提供特殊的<strong>大客户阶梯定价</strong>。建议购买“活动专项水票”，折扣力度更大！请直接拨打：0750-8811111 咨询项目价。</p>
                            </div>
                            ` : ''}
                        </div>
                    </div>
                </div>
            `;

            if (window.innerWidth < 768) {
                calculatorResultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }, 800);
    });
}

// Lightbox Logic
const lightbox = document.getElementById('image-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    if (lightboxCaption) lightboxCaption.textContent = alt;
    lightbox.classList.remove('hidden');
    setTimeout(() => lightbox.classList.add('active'), 10);
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    setTimeout(() => {
        lightbox.classList.add('hidden');
        lightboxImg.src = '';
    }, 300);
    document.body.style.overflow = '';
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target.classList.contains('lightbox-overlay') || e.target.classList.contains('lightbox-close')) {
            closeLightbox();
        }
    });
}

function setupThemeToggle() {
    const applyTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('site-theme', theme);
        const icons = document.querySelectorAll('#theme-toggle-desktop, #theme-toggle-mobile');
        icons.forEach(icon => icon.textContent = theme === 'dark' ? '🌙' : '☀️');
    };

    const initialTheme = localStorage.getItem('site-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(initialTheme);

    document.querySelectorAll('#theme-toggle-desktop, #theme-toggle-mobile').forEach(btn => {
        btn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            applyTheme(current === 'dark' ? 'light' : 'dark');
        });
    });
}

function setupNavLinks() {
    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetEl = document.querySelector(targetId);
                if (targetEl) {
                    const headerHeight = headerEl.offsetHeight;
                    window.scrollTo({
                        top: targetEl.offsetTop - headerHeight,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

function init() {
    renderProducts();
    renderBrands();
    renderTickets();
    renderStats();
    renderQualityTable();
    renderProcess();
    renderTestimonials();
    renderFAQ();
    renderTeam();
    renderResources();

    setupScrollInteractions();
    setupMobileMenu();
    setupFAQInteractions();
    setupCalculator();
    setupThemeToggle();
    setupCopyContact();
    setupNavLinks();
    setupScrollSpy();
    setup3DTilt();
    registerFadeSections();
    animateStats();

    if (footerYearEl) footerYearEl.textContent = new Date().getFullYear();
    console.log('华源水业网页系统初始化成功。');
}

document.addEventListener('DOMContentLoaded', init);

// Export for global access (like lightbox)
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;

function renderTestimonials() {
    if (!testimonialListEl) return;
    const items = [
        { quote: '自1994年起就在华源订水，品质始终如一，师傅送水也很有礼貌。', author: '张阿姨', title: '资深老客户' },
        { quote: '公司几十个网点都采用华源的批量采购方案，成本节省了20%以上。', author: '李经理', title: '行政总监' }
    ];
    testimonialListEl.innerHTML = items.map(t => `
        <div class="product-card p-10 fade-section italic opacity-80 relative">
            <span class="absolute top-4 left-4 text-6xl text-water-blue opacity-10">“</span>
            <p class="mb-6 relative z-10 text-lg">${t.quote}</p>
            <div class="not-italic font-bold text-water-blue">— ${t.author} (${t.title})</div>
        </div>
    `).join('');
}

function renderFAQ() {
    if (!faqListEl) return;
    const items = [
        { q: '水票如何使用？', a: '购买水票后，每次送水时只需将水票交给配送师傅即可，无需再次支付现金，方便快捷。' },
        { q: '订购桶装水，空桶如何处理？', a: '首次订购 18.9L（五加仑）桶装水，需执行“空桶循环政策”：1. 支付 30 元/个的按押金，后期退桶时凭押金单全额无损退还（按押）；2. 若计划长期使用且不退桶，可选择以 50 元/个的价格直接买断空瓶。' },
        { q: '支持哪些配送区域？', a: '目前覆盖鹤山全境及周边主要乡镇，核心城区承诺 1 小时内送达，确保您的需求在日落前得到响应。' },
        { q: '什么是“日落原则”？', a: '这是我们的服务核心：所有接到的服务需求，必在当日日落前完成或给出明确答复，绝不推诿。' }
    ];
    faqListEl.innerHTML = items.map(i => `
        <div class="faq-item">
            <div class="faq-question px-8 py-5 cursor-pointer font-bold flex justify-between items-center group">
                <span>${i.q}</span>
                <span class="text-water-blue transition-transform duration-300 group-hover:scale-125">⌄</span>
            </div>
            <div class="faq-answer px-8 overflow-hidden max-h-0 transition-all duration-500 ease-in-out">
                <p class="py-6 opacity-70 leading-relaxed border-t border-black/5 dark:border-white/5">${i.a}</p>
            </div>
        </div>
    `).join('');
}

function renderTeam() {
    if (!teamGridEl) return;
    const members = [
        { name: '冯负责人', role: '运营总监', desc: '30年行业经验，主导全自动流水线引入与智能化配送体系。' },
        { name: '李主任', role: '水质实验室', desc: '严格执行36项理化指标检测，确保每一口水都新鲜纯净。' },
        { name: '麦总监', role: '大客户服务', desc: '专为企业用户定制高效饮水方案，提供定期水机清洗维保。' }
    ];
    teamGridEl.innerHTML = members.map(m => `
        <div class="product-card p-8 group">
            <h4 class="font-bold text-xl mb-1 group-hover:text-water-blue transition-colors">${m.name}</h4>
            <div class="text-water-blue text-sm font-bold mb-4 px-3 py-1 bg-water-blue/10 inline-block rounded-full">${m.role}</div>
            <p class="text-sm opacity-60 leading-relaxed">${m.desc}</p>
        </div>
    `).join('');
}

function renderResources() {
    if (!resourceListEl) return;
    const docs = [
        { title: '2025最新价目表', type: 'Excel', url: 'images/2025年最新价目表.xlsx' },
        { title: '水质检测报告', type: 'PDF', url: 'images/18.9L天然泉水202509.pdf' },
        { title: '营业执照', type: 'IMAGE', url: 'images/营业执照副本复印件有盖章无标志.pdf' },
        { title: '备案信息', type: 'IMAGE', url: 'images/仅销售预包装食品经营者备案信息采集表 (1).pdf' }
    ];
    resourceListEl.innerHTML = docs.map(d => `
        <a href="${d.url}" target="_blank" class="product-card p-8 flex items-center justify-between group hover:border-water-blue transition-all">
            <div class="flex items-center gap-6">
                <div class="w-12 h-12 bg-water-blue/10 rounded-xl flex items-center justify-center text-2xl group-hover:bg-water-blue group-hover:text-white transition-all">
                    ${d.type === 'PDF' ? '📄' : d.type === 'Excel' ? '📊' : '🖼️'}
                </div>
                <div>
                    <h4 class="font-bold text-lg">${d.title}</h4>
                    <div class="text-xs opacity-40 uppercase tracking-widest mt-1">${d.type} DOCUMENT</div>
                </div>
            </div>
            <div class="opacity-0 group-hover:opacity-100 transition-opacity">
                <svg class="w-6 h-6 text-water-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l7-7m-7 7H3"></path>
                </svg>
            </div>
        </a>
    `).join('');
}
