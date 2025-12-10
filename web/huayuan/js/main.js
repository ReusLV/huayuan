const products = [
    { id: 1, name: "华山泉天然泉水 (18.9L)", price: 18.0, desc: "经典桶装，家庭企事业单位首选。", imageUrl: "images/华山泉五加仑.jpg" },
    { id: 2, name: "华山泉 (12.3L)", price: 20.0, desc: "小桶装更轻便，适合小型家庭。", imageUrl: "images/华山泉12.3L.jpg" },
    { id: 3, name: "华山泉 (16L)", price: 18.0, desc: "适中容量，满足不同饮水需求。", imageUrl: "images/16L.jpg" },
    { id: 4, name: "珍井一号 (18L)", price: 18.0, desc: "源自深山，甘甜醇厚，品质之选。", imageUrl: "images/珍井一号2.jpg" },
    { id: 5, name: "加仑加山泉水 (17.8L)", price: 18.0, desc: "口感清冽，经济实惠。", imageUrl: "images/加仑加桶装水1.jpg" },
    { id: 6, name: "十里方圆桶装水 (18.9L)", price: 15.0, desc: "性价比之选。", imageUrl: "images/十里方圆桶装水.jpg" },
    { id: 7, name: "农夫山泉 (19L)", price: 32.0, desc: "知名品牌，品质保证。", imageUrl: "images/农夫山泉桶装水.jpg" },
    { id: 8, name: "华山泉 (380ml*24支)", price: 23.0, desc: "整箱24支，会议接待首选。", imageUrl: "images/380ml24支.jpg" },
    { id: 9, name: "华山泉 (600ml*24支)", price: 32.0, desc: "整箱24支，户外活动必备。", imageUrl: "images/600ML24支.jpg" },
    { id: 10, name: "华山泉 (1.5L*12支)", price: 26.0, desc: "整箱12支，居家旅行两相宜。", imageUrl: "images/华山泉1.5L高清.jpg" },
    { id: 11, name: "加仑加支装水 (428ml*24支)", price: 23.0, desc: "整箱24支，便携好水。", imageUrl: "images/加仑加支装水428ML.jpg" },
    { id: 12, name: "华山泉 (5.2L*4支)", price: 36.0, desc: "大容量家庭装，烹饪泡茶皆宜。", imageUrl: "https://placehold.co/400x300/4A90E2/ffffff?text=No+Image" },
    { id: 13, name: "华山泉 (380ml*12支)", price: 9.0, desc: "小包装，便携实惠。", imageUrl: "https://placehold.co/400x300/4A90E2/ffffff?text=No+Image" },
    { id: 14, name: "农夫山泉一次性 (12.9L)", price: 24.0, desc: "一次性桶装，免押金更卫生。", imageUrl: "https://placehold.co/400x300/4A90E2/ffffff?text=No+Image" },
    { id: 15, name: "农夫山泉 (5L*4支)", price: 40.5, desc: "家庭常备，煮饭煲汤。", imageUrl: "https://placehold.co/400x300/4A90E2/ffffff?text=No+Image" },
    { id: 16, name: "农夫山泉支装水 (380ml*24支)", price: 35.0, desc: "经典红盖，商务会议首选。", imageUrl: "https://placehold.co/400x300/4A90E2/ffffff?text=No+Image" },
    { id: 17, name: "农夫山泉武夷泡茶水 (4L*4支)", price: 60.0, desc: "源自武夷山，泡茶专用。", imageUrl: "https://placehold.co/400x300/4A90E2/ffffff?text=No+Image" },
    { id: 18, name: "八达珍蒸馏水 (18.9L)", price: 20.0, desc: "高纯度蒸馏水，纯净无杂质。", imageUrl: "https://placehold.co/400x300/4A90E2/ffffff?text=No+Image" }
];

const tickets = [
    { name: "华山泉天然泉水水票", volume: "18.9L", price: 18.0, promo: "买 10 送 4" },
    { name: "珍井一号山泉水水票", volume: "18L", price: 18.0, promo: "买 10 送 4" },
    { name: "加仑加山泉水水票", volume: "17.8L", price: 18.0, promo: "买 10 送 2" },
    { name: "十里方圆桶装水水票", volume: "18.9L", price: 15.0, promo: "买 10 送 10" }
];

const productListEl = document.getElementById('product-list');
const ticketListEl = document.getElementById('ticket-list');
const navLinks = document.querySelectorAll('header nav a');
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

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
});

function registerFadeSections() {
    document.querySelectorAll('.fade-section').forEach(el => revealObserver.observe(el));
}

function renderProducts() {
    if (!productListEl) return;
    productListEl.innerHTML = products.map(product => `
        <div class="product-card fade-section bg-white rounded-xl shadow-xl hover:shadow-water-blue/50 transition-all duration-300">
            <img src="${product.imageUrl}" alt="${product.name}" class="w-full h-48 object-cover object-center cursor-zoom-in" onclick="openLightbox('${product.imageUrl}', '${product.name}')" onerror="this.onerror=null;this.src='https://placehold.co/400x300/4A90E2/ffffff?text=Water'">
            <div class="p-6 space-y-3">
                <div>
                    <h3 class="text-xl font-bold text-gray-900">${product.name}</h3>
                    <p class="text-sm text-gray-500">${product.desc}</p>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-2xl font-extrabold text-red-600">¥ ${product.price.toFixed(2)}</span>
                    <span class="text-sm text-gray-400">仅展示 · 暂不下单</span>
                </div>
            </div>
        </div>
    `).join('');
}

function renderTickets() {
    if (!ticketListEl) return;
    ticketListEl.innerHTML = tickets.map(ticket => `
        <div class="ticket-card fade-section bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden">
            ${ticket.promo ? `<div class="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg shadow-sm">${ticket.promo}</div>` : ''}
            <div class="w-16 h-16 bg-water-light rounded-full flex items-center justify-center mb-4 text-2xl">
                🎫
            </div>
            <h3 class="text-lg font-bold text-gray-900">${ticket.name}</h3>
            <p class="text-sm text-gray-500 mt-1">规格：${ticket.volume}</p>
            <div class="my-4">
                <span class="text-3xl font-extrabold text-water-blue">¥ ${ticket.price.toFixed(0)}</span>
                <span class="text-sm text-gray-400">/ 张</span>
            </div>
            <button class="w-full py-2 rounded-lg border border-water-blue text-water-blue font-semibold hover:bg-water-blue hover:text-white transition-colors" onclick="alert('请联系客服购买水票：0750-8811111')">
                联系购买
            </button>
        </div>
    `).join('');
}

function renderStats() {
    if (!statsGridEl) return;
    const stats = [
        { label: '服务家庭', value: 20000, suffix: '+', desc: '鹤山及周边地区信赖之选' },
        { label: '累计配送 (万吨)', value: 40, suffix: '+', desc: '30年服务品质见证' },
        { label: '配送承诺', value: 1, suffix: 'h', desc: '一小时内送达终端' },
        { label: '诚信经营', value: 23, suffix: '年', desc: '自2002年起守合同重信用' }
    ];

    statsGridEl.innerHTML = stats.map((stat, idx) => `
        <div class="stat-card fade-section" data-target-value="${stat.value}" data-suffix="${stat.suffix}">
            <p class="text-sm tracking-widest text-gray-500 uppercase">${stat.label}</p>
            <p class="stat-value" id="stat-${idx}">0</p>
            <p class="stat-label">${stat.desc}</p>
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
            const formatted = targetValue >= 1000 ? Math.round(current).toLocaleString() : current.toFixed(targetValue % 1 === 0 ? 0 : 1);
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
        { metric: '偏硅酸 (黄金元素)', value: '35-70 mg/L', limit: '≥ 25 mg/L' },
        { metric: 'PH 值 (天然弱碱性)', value: '7.0 - 8.0', limit: '6.5 - 8.5' },
        { metric: '溶解性总固体', value: '200 - 400 mg/L', limit: '≤ 1000 mg/L' },
        { metric: '菌落总数', value: '未检出', limit: '< 100 CFU/mL' },
        { metric: '铜绿假单胞菌', value: '未检出', limit: '0 CFU/250mL' }
    ];

    qualityTableBody.innerHTML = rows.map(row => `
        <tr>
            <td>${row.metric}</td>
            <td>${row.value}</td>
            <td>${row.limit}</td>
        </tr>
    `).join('');
}

function renderProcess() {
    if (!processGridEl) return;
    const steps = [
        { title: '下单/需求收集', desc: '在线提交或客服协助登记，系统生成需求单。' },
        { title: '每日鲜水入库', desc: '每日从各大品牌水厂直运新鲜水源至仓库，确保日期新鲜。' },
        { title: '极速响应配送', desc: '接单后仓库直接出货，结合实时路况规划路线，快速送达。' },
        { title: '送达与回桶', desc: '配送师傅送货上门，同时回收空桶，让您省心省力。' }
    ];

    processGridEl.innerHTML = steps.map((step, index) => `
        <div class="process-step fade-section">
            <span class="step-index">${index + 1}</span>
            <h3 class="text-xl font-semibold text-gray-900">${step.title}</h3>
            <p class="text-gray-600 mt-2">${step.desc}</p>
        </div>
    `).join('');
}

function renderTestimonials() {
    if (!testimonialListEl) return;
    const testimonials = [
        { quote: '华源帮助我们园区搭建了无接触扫码取水系统，减少 30% 的人工巡检成本。', author: '李晨', title: '产业园区运营经理', org: '昆山智造园' },
        { quote: '每季度的水质报告都能在线下载，配合 ESG 报告披露非常方便。', author: 'Angela Wong', title: '行政负责人', org: '上海创研中心' },
        { quote: '我们采取夜间配送，华源团队可根据楼宇门禁灵活安排，非常靠谱。', author: '王国强', title: '物业经理', org: '杭州星澜住宅区' },
        { quote: '婴幼儿系列水有专属贴标和批次追溯码，让新手爸妈也能安心。', author: '周媛', title: '母婴店主理人', org: '苏州乐家母婴' }
    ];

    testimonialListEl.innerHTML = testimonials.map(testimonial => `
        <article class="testimonial-card fade-section">
            <p class="text-gray-700 leading-relaxed">${testimonial.quote}</p>
            <div class="testimonial-meta">
                <strong class="text-gray-900">${testimonial.author}</strong>
                <span>${testimonial.title} · ${testimonial.org}</span>
            </div>
        </article>
    `).join('');
}

function renderTeam() {
    if (!teamGridEl) return;
    const team = [
        { name: '冯丁玲', role: '全国运营负责人', desc: '负责调度体系与安全审核' },
        { name: '李文珊', role: '水质实验室主任', desc: '把控 36 项指标与报告发布' },
        { name: '麦卓文', role: '客户成功总监', desc: '企业客户入驻与续约' },
        { name: '冯笑坤', role: '华东区域仓配经理', desc: '仓储、配送与回桶管理' }
    ];

    teamGridEl.innerHTML = team.map(member => `
        <div class="team-card fade-section">
            <h4>${member.name}</h4>
            <p class="font-semibold text-gray-800">${member.role}</p>
            <p class="text-sm text-gray-500 mt-2">${member.desc}</p>
        </div>
    `).join('');
}

function renderFAQ() {
    if (!faqListEl) return;
    const faqItems = [
        { question: '桶押金如何计算？', answer: '首次配送会收取每桶 30 元押金，可在退桶并确认无损后原路退回。' },
        { question: '配送多久可以到？', answer: '核心城市 2 小时极速达，其他城市 4-12 小时，具体取决于下单时间与区域。' },
        { question: '如何开具发票？', answer: '企业客户可在企业中心上传开票信息，系统会自动生成电子发票并邮件推送。' },
        { question: '空桶如何回收？', answer: '配送师傅会在送新桶时一并回收旧桶，也可预约集中回收日。' },
        { question: '什么是“日落原则”？', answer: '这是华源的服务承诺：所有在工作时间内接到的客户需求或投诉，我们承诺在当天日落前（下班前）给予答复或解决，绝不推诿。' },
        { question: '桶装水的保质期是多久？', answer: '未开封状态下保质期通常为 3 个月。开封后建议在 1-2 周内饮用完毕，避免细菌滋生，保证最佳口感。' },
        { question: '饮水机需要定期清洗吗？', answer: '建议每 3-6 个月深度清洗消毒一次。长期不洗容易滋生细菌。我们提供专业的上门清洗服务，可联系客服预约。' },
        { question: '节假日是否正常配送？', answer: '我们全年无休，春节等法定节假日也安排值班配送，但时效可能略有调整，建议提前储备或预约。' },
        { question: '支持哪些支付方式？', answer: '支持微信支付、支付宝在线支付。企业客户支持对公转账，长期签约客户可申请月结服务。' },
        { question: '订水有起送数量限制吗？', answer: '市区范围内通常 1 桶起送。偏远园区或高楼层无电梯情况，建议 2 桶起送或咨询客服确认配送费标准。' },
        { question: '公司是否正规？', answer: '华源贸易有限公司成立于1994年，注册资本50万元，是合法注册的有限责任公司。自2002年起连续获评“守合同重信用”企业，所有经营资质齐全，请放心选购。' }
    ];

    faqListEl.innerHTML = faqItems.map((item, idx) => `
        <div class="faq-item fade-section" data-index="${idx}">
            <div class="faq-question">
                <span>${item.question}</span>
                <button aria-label="展开" class="text-water-blue text-xl">+</button>
            </div>
            <div class="faq-answer">
                <p>${item.answer}</p>
            </div>
        </div>
    `).join('');
}

function renderResources() {
    if (!resourceListEl) return;
    const resources = [
        { title: '2025年最新价目表', desc: '包含所有产品的最新价格信息。', cta: '下载 Excel', url: 'images/2025年最新价目表.xlsx' },
        { title: '18.9L 天然泉水检测报告', desc: '2025年9月最新批次水质检测报告。', cta: '下载 PDF', url: 'images/18.9L天然泉水202509.pdf' },
        { title: '18.9L 矿泉水检测报告', desc: '2025年8月矿物质含量与理化指标报告。', cta: '下载 PDF', url: 'images/18.9L矿泉水202508.PDF' },
        { title: '营业执照副本', desc: '华源水业合法经营资质证明文件。', cta: '查看资质', url: 'images/营业执照副本复印件有盖章无标志.pdf' },
        { title: '食品经营备案信息', desc: '预包装食品经营者备案信息采集表。', cta: '查看备案', url: 'images/仅销售预包装食品经营者备案信息采集表 (1).pdf' }
    ];

    resourceListEl.innerHTML = resources.map(resource => `
        <div class="resource-card fade-section">
            <h3 class="text-xl font-semibold text-gray-900">${resource.title}</h3>
            <p class="text-gray-600">${resource.desc}</p>
            <a href="${resource.url}" target="_blank" rel="noopener noreferrer">${resource.cta}</a>
        </div>
    `).join('');
}

function setupFAQInteractions() {
    if (!faqListEl) return;
    faqListEl.addEventListener('click', event => {
        const item = event.target.closest('.faq-item');
        if (!item) return;
        const answer = item.querySelector('.faq-answer');
        const questionBtn = item.querySelector('.faq-question button');
        const isActive = item.classList.contains('active');
        faqListEl.querySelectorAll('.faq-item').forEach(entry => {
            entry.classList.remove('active');
            const ans = entry.querySelector('.faq-answer');
            const btn = entry.querySelector('.faq-question button');
            if (ans && btn) {
                ans.style.maxHeight = null;
                btn.textContent = '+';
            }
        });
        if (!isActive && answer && questionBtn) {
            item.classList.add('active');
            answer.style.maxHeight = `${answer.scrollHeight}px`;
            questionBtn.textContent = '−';
        }
    });
}

function setupCalculator() {
    if (!consumptionForm || !calculatorResultEl) return;
    consumptionForm.addEventListener('submit', event => {
        event.preventDefault();
        const people = parseInt(document.getElementById('people-count').value, 10);
        const intake = parseFloat(document.getElementById('water-intake').value);
        const weekly = parseInt(document.getElementById('weekdays').value, 10);
        if (Number.isNaN(people) || Number.isNaN(intake) || Number.isNaN(weekly)) return;
        const dailyLiters = people * intake;
        const dailyBuckets = dailyLiters / 18.9;
        const perDeliveryBuckets = Math.ceil((dailyLiters * 7 / weekly) / 18.9);
        calculatorResultEl.innerHTML = `
            <p class="text-lg font-semibold">建议每天准备 <span class="text-water-blue">${dailyBuckets.toFixed(1)}</span> 桶水。</p>
            <p class="mt-2">按每周配送 <strong>${weekly}</strong> 次计算，每次需配送约 <strong>${perDeliveryBuckets}</strong> 桶。</p>
            <p class="mt-4 text-sm text-gray-600">提示：若人均饮水量高于 2.5L，可考虑选择山泉或矿泉系列，并提前预约。</p>
        `;
    });
}

function updateFooterYear() {
    if (footerYearEl) {
        footerYearEl.textContent = new Date().getFullYear();
    }
}

function smoothScrollToSection(targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;
    const headerHeight = headerEl?.offsetHeight || 0;
    const offset = 24;
    const scrollTarget = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - offset;
    window.scrollTo({ top: scrollTarget, behavior: 'smooth' });
}

function setupNavLinks() {
    if (!navLinks.length) return;
    navLinks.forEach(link => {
        link.addEventListener('click', event => {
            const href = link.getAttribute('href');
            if (!href || !href.startsWith('#')) return;
            event.preventDefault();
            const targetId = href.replace('#', '');
            smoothScrollToSection(targetId);
        });
    });
}

function setupScrollSpy() {
    if (!navLinks.length) return;
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    if (!sections.length) return;

    const setActiveLink = activeId => {
        navLinks.forEach(link => {
            const targetId = link.getAttribute('href')?.replace('#', '');
            link.classList.toggle('active', targetId === activeId);
        });
    };

    const evaluateSections = () => {
        const headerHeight = headerEl?.offsetHeight || 0;
        const scrollPosition = window.scrollY + headerHeight + 32;
        let activeId = sections[0].id;

        sections.forEach(section => {
            if (scrollPosition >= section.offsetTop) {
                activeId = section.id;
            }
        });

        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 8) {
            activeId = sections[sections.length - 1].id;
        }

        setActiveLink(activeId);
    };

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                evaluateSections();
                ticking = false;
            });
            ticking = true;
        }
    });

    evaluateSections();
}

// Lightbox Logic
const lightbox = document.getElementById('image-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    if (lightboxCaption) lightboxCaption.textContent = alt;
    
    lightbox.classList.remove('hidden');
    // Small delay to allow display:block to apply before opacity transition
    setTimeout(() => {
        lightbox.classList.add('active');
    }, 10);
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    setTimeout(() => {
        lightbox.classList.add('hidden');
        if (lightboxImg) lightboxImg.src = ''; // Clear source
    }, 300); // Match transition duration
    document.body.style.overflow = ''; // Restore scrolling
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});

// Close on click (overlay or close button)
if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target.classList.contains('lightbox-overlay') || 
            e.target.classList.contains('lightbox-close')) {
            closeLightbox();
        }
    });
}

function setupMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('nav-container');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
        nav.classList.toggle('hidden');
    });
    
    // Close menu when clicking a link
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 768) { // md breakpoint
                nav.classList.add('hidden');
            }
        });
    });
}

// Initialize
function initShowcase() {
    renderProducts();
    renderTickets();
    renderStats();
    renderQualityTable();
    renderProcess();
    renderTeam();
    renderTestimonials();
    renderFAQ();
    renderResources();
    updateFooterYear();
    registerFadeSections();
    animateStats();
    setupNavLinks();
    setupScrollSpy();
    setupFAQInteractions();
    setupCalculator();
    setupThemeToggle();
    setupMobileMenu();
    console.log('展示模式已启用，订购功能暂未开放。');
}

document.addEventListener('DOMContentLoaded', initShowcase);

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const toggles = document.querySelectorAll('.theme-toggle');
    const isLight = theme === 'light';
    toggles.forEach(toggle => {
        toggle.setAttribute('aria-pressed', isLight ? 'true' : 'false');
        toggle.textContent = isLight ? '☀️' : '🌙';
    });
}

function setThemePreference(theme) {
    try {
        localStorage.setItem('site-theme', theme);
    } catch (error) {
        console.warn('无法保存主题偏好', error);
    }
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    setThemePreference(next);
}

function setupThemeToggle() {
    const saved = (() => {
        try {
            return localStorage.getItem('site-theme');
        } catch (e) {
            return null;
        }
    })();
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = saved || (prefersDark ? 'dark' : 'light');
    applyTheme(initial);

    const toggles = document.querySelectorAll('.theme-toggle');
    toggles.forEach(toggle => {
        toggle.addEventListener('click', toggleTheme);
        toggle.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleTheme();
            }
        });
    });
}
