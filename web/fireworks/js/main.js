const products = [
    {
        id: 1,
        name: "星河交响",
        price: 0,
        desc: "15 分钟湖面音乐烟花秀，配合水幕与灯光，适合文旅夜游。",
        imageUrl: "https://placehold.co/600x400/140a2a/ffffff?text=Galaxy+Symphony"
    },
    {
        id: 2,
        name: "云霄环线",
        price: 0,
        desc: "360° 城市天际线联动燃放，含屋顶与塔吊联控，适合跨年。",
        imageUrl: "https://placehold.co/600x400/1d0933/ffffff?text=Skyline+Loop"
    },
    {
        id: 3,
        name: "序曲之光",
        price: 0,
        desc: "婚礼/品牌发布会经典仪式段落，3 分钟可编曲点燃。",
        imageUrl: "https://placehold.co/600x400/1c1035/ffffff?text=Prelude+of+Light"
    },
    {
        id: 4,
        name: "幻海秘境",
        price: 0,
        desc: "岛屿或湖心舞台沉浸式烟花+激光+无人机一体演出。",
        imageUrl: "https://placehold.co/600x400/0d122c/ffffff?text=Illusion+Lagoon"
    },
    {
        id: 5,
        name: "童梦星雨",
        price: 0,
        desc: "亲子乐园驻场节目，强调色彩与卡通图案造型烟花。",
        imageUrl: "https://placehold.co/600x400/120f2b/ffffff?text=Dream+Rain"
    },
    {
        id: 6,
        name: "黎明序章",
        price: 0,
        desc: "清晨赛事/马拉松鸣枪仪式，烟雾特效与日出同步。",
        imageUrl: "https://placehold.co/600x400/1a1138/ffffff?text=Dawn+Prelude"
    }
];

const stats = [
    { label: "年度完成演出", value: 180, suffix: "+", desc: "大型/中型烟花秀" },
    { label: "平均审批通过率", value: 97, suffix: "%", desc: "一次性通过公安/应急审查" },
    { label: "自研镜头脚本", value: 4200, suffix: "+", desc: "可复用烟花镜头库" },
    { label: "实时安全监测点", value: 68, suffix: "+", desc: "部署于基地与场地" }
];

const safetyRows = [
    { metric: "风速监控", value: "≤ 8m/s 自动锁定", limit: "≤ 10m/s" },
    { metric: "药量误差", value: "±1% 内", limit: "±3%" },
    { metric: "发射角度偏差", value: "≤ 0.5°", limit: "≤ 1°" },
    { metric: "弹壳追溯", value: "RFID + GPS 双记录", limit: "可追溯" },
    { metric: "现场保险", value: "100% 已购责任险", limit: "建议投保" }
];

const processSteps = [
    { title: "概念与音乐脚本", desc: "结合场地故事线，完成烟花/音乐/灯光的结构设计。" },
    { title: "审批与安全评估", desc: "准备公安、应急、文旅、版权材料并生成风向模拟。" },
    { title: "排练与联机测试", desc: "在基地进行实弹/冷焰测试，完成线上排期与联机。" },
    { title: "现场执行", desc: "多指挥席位联控，实时监控气象与烟尘，完成燃放。" }
];

const teamMembers = [
    { name: "袁乐", role: "首席燃放总监", desc: "负责全国大型项目的脚本审核与燃放指挥。" },
    { name: "Sarah Liu", role: "音乐与光效导演", desc: "编排烟花与音乐节奏，负责多媒体联动。" },
    { name: "赵斌", role: "安全运营负责人", desc: "统筹审批、仓储、运输和现场安全。" },
    { name: "陈晨", role: "客户成功总监", desc: "服务文旅、品牌、婚礼渠道伙伴。" }
];

const testimonials = [
    { quote: "华焰把苏州湖面烟花与无人机结合，游船观众 360° 沉浸，满意度破表。", author: "李晨", title: "文旅集团运营总监" },
    { quote: "跨年倒计时需要秒级配合，华焰调度精确到帧，令人放心。", author: "Alex Wang", title: "城市地标项目经理" },
    { quote: "婚礼烟花脚本提前三次彩排，真正做到了安全又浪漫。", author: "Sophie", title: "婚礼策划人" },
    { quote: "他们提供的审批资料模板极大减轻我们与政府沟通压力。", author: "周媛", title: "品牌活动负责人" }
];

const faqItems = [
    { question: "线上能直接购买烟花吗？", answer: "不能。所有烟花燃放需线下评估并由持证团队执行，本页面仅展示方案。" },
    { question: "审批周期多久？", answer: "常规项目 10-15 个工作日，节假日或重点区域需更长，请提前沟通。" },
    { question: "遇到恶劣天气怎么办？", answer: "我们会根据气象监测判断是否延期，并协助客户调整脚本与宣发。" },
    { question: "音乐版权怎么处理？", answer: "若使用商用音乐，我们可协助授权或推荐免版权曲库。" }
];

const resources = [
    { title: "烟花燃放安全手册", desc: "覆盖人员分工、场地划设、应急预案等。", cta: "下载手册" },
    { title: "城市审批速查表", desc: "整理热门城市审批口径与联系方式。", cta: "获取资料" },
    { title: "音乐版权授权模板", desc: "常规活动音乐授权信模板，可直接套用。", cta: "下载模板" },
    { title: "多媒体联动案例集", desc: "烟花+无人机+灯光的混合编排参考。", cta: "查看案例" }
];

const productListEl = document.getElementById('product-list');
const statsGridEl = document.getElementById('stats-grid');
const qualityTableBody = document.getElementById('quality-table-body');
const processGridEl = document.getElementById('process-grid');
const teamGridEl = document.getElementById('team-grid');
const testimonialListEl = document.getElementById('testimonial-list');
const faqListEl = document.getElementById('faq-list');
const resourceListEl = document.getElementById('resource-list');
const navLinks = document.querySelectorAll('header nav a');
const headerEl = document.querySelector('header');
const consumptionForm = document.getElementById('consumption-form');
const calculatorResultEl = document.getElementById('calculator-result');
const footerYearEl = document.getElementById('current-year');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2, rootMargin: '0px 0px -80px 0px' });

function registerFadeSections() {
    document.querySelectorAll('.fade-section, .panel').forEach(el => revealObserver.observe(el));
}

function renderProducts() {
    if (!productListEl) return;
    productListEl.innerHTML = products.map(product => `
        <article class="product-card fade-section">
            <img src="${product.imageUrl}" alt="${product.name}" class="w-full h-48 object-cover" onerror="this.onerror=null;this.src='https://placehold.co/600x400/111827/ffffff?text=Fireworks';">
            <div class="p-6 space-y-3">
                <div>
                    <h3 class="text-xl font-bold">${product.name}</h3>
                    <p class="text-sm text-white/70">${product.desc}</p>
                </div>
                <div class="flex justify-between items-center text-sm text-white/50">
                    <span>线下定制 · 暂不售卖</span>
                    <span>脚本编号 #${String(product.id).padStart(3, '0')}</span>
                </div>
            </div>
        </article>
    `).join('');
}

function renderStats() {
    if (!statsGridEl) return;
    statsGridEl.innerHTML = stats.map((stat, index) => `
        <div class="stat-card fade-section" data-target-value="${stat.value}" data-suffix="${stat.suffix}" id="stat-card-${index}">
            <p class="text-xs tracking-[0.3em] text-white/50 uppercase">${stat.label}</p>
            <p class="stat-value" data-value="${stat.value}">0</p>
            <p class="stat-label">${stat.desc}</p>
        </div>
    `).join('');
}

function animateStats() {
    if (!statsGridEl) return;
    const cards = statsGridEl.querySelectorAll('.stat-card');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const value = parseFloat(entry.target.dataset.targetValue || '0');
                const suffix = entry.target.dataset.suffix || '';
                const display = entry.target.querySelector('.stat-value');
                let current = 0;
                const steps = 80;
                const increment = value / steps;
                const interval = setInterval(() => {
                    current += increment;
                    if (current >= value) {
                        current = value;
                        clearInterval(interval);
                    }
                    const formatted = value >= 1000 ? Math.round(current).toLocaleString() : current.toFixed(value % 1 === 0 ? 0 : 1);
                    display.textContent = `${formatted}${suffix}`;
                }, 16);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });

    cards.forEach(card => observer.observe(card));
}

function renderQualityTable() {
    if (!qualityTableBody) return;
    qualityTableBody.innerHTML = safetyRows.map(row => `
        <tr>
            <td>${row.metric}</td>
            <td>${row.value}</td>
            <td>${row.limit}</td>
        </tr>
    `).join('');
}

function renderProcess() {
    if (!processGridEl) return;
    processGridEl.innerHTML = processSteps.map((step, index) => `
        <div class="process-step fade-section">
            <span class="step-index">${index + 1}</span>
            <h3 class="text-xl font-semibold">${step.title}</h3>
            <p class="text-white/70 mt-2">${step.desc}</p>
        </div>
    `).join('');
}

function renderTeam() {
    if (!teamGridEl) return;
    teamGridEl.innerHTML = teamMembers.map(member => `
        <div class="team-card fade-section">
            <h4 class="text-lg font-semibold">${member.name}</h4>
            <p class="text-white/70">${member.role}</p>
            <p class="text-sm text-white/60 mt-2">${member.desc}</p>
        </div>
    `).join('');
}

function renderTestimonials() {
    if (!testimonialListEl) return;
    testimonialListEl.innerHTML = testimonials.map(item => `
        <article class="testimonial-card fade-section">
            <p class="text-white/80 leading-relaxed">${item.quote}</p>
            <div class="mt-4 text-sm text-white/60">
                <strong class="text-white">${item.author}</strong> · ${item.title}
            </div>
        </article>
    `).join('');
}

function renderFAQ() {
    if (!faqListEl) return;
    faqListEl.innerHTML = faqItems.map((item, idx) => `
        <div class="faq-item fade-section" data-index="${idx}">
            <div class="faq-question">
                <span>${item.question}</span>
                <button class="text-spark-cyan text-xl" aria-label="toggle">+</button>
            </div>
            <div class="faq-answer">
                <p class="mt-3">${item.answer}</p>
            </div>
        </div>
    `).join('');
}

function setupFAQInteractions() {
    if (!faqListEl) return;
    faqListEl.addEventListener('click', event => {
        const item = event.target.closest('.faq-item');
        if (!item) return;
        const isActive = item.classList.contains('active');
        faqListEl.querySelectorAll('.faq-item').forEach(entry => {
            entry.classList.remove('active');
            const ans = entry.querySelector('.faq-answer');
            const btn = entry.querySelector('.faq-question button');
            if (ans) ans.style.maxHeight = null;
            if (btn) btn.textContent = '+';
        });
        if (!isActive) {
            const answer = item.querySelector('.faq-answer');
            const btn = item.querySelector('.faq-question button');
            item.classList.add('active');
            answer.style.maxHeight = `${answer.scrollHeight}px`;
            btn.textContent = '−';
        }
    });
}

function renderResources() {
    if (!resourceListEl) return;
    resourceListEl.innerHTML = resources.map(resource => `
        <div class="resource-card fade-section">
            <h3 class="text-xl font-semibold">${resource.title}</h3>
            <p class="text-white/70">${resource.desc}</p>
            <button type="button">${resource.cta}</button>
        </div>
    `).join('');
}

function smoothScrollTo(targetId) {
    const section = document.getElementById(targetId);
    if (!section) return;
    const headerHeight = headerEl?.offsetHeight || 0;
    const offset = 24;
    const top = section.getBoundingClientRect().top + window.pageYOffset - headerHeight - offset;
    window.scrollTo({ top, behavior: 'smooth' });
}

function setupNavLinks() {
    navLinks.forEach(link => {
        link.addEventListener('click', event => {
            const href = link.getAttribute('href');
            if (!href || !href.startsWith('#')) return;
            event.preventDefault();
            smoothScrollTo(href.substring(1));
        });
    });
}

function setupScrollSpy() {
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    if (!sections.length) return;
    const setActive = id => {
        navLinks.forEach(link => {
            const target = link.getAttribute('href')?.slice(1);
            link.classList.toggle('active', target === id);
        });
    };

    const onScroll = () => {
        const headerHeight = headerEl?.offsetHeight || 0;
        const scrollY = window.scrollY + headerHeight + 40;
        let activeId = sections[0].id;
        sections.forEach(section => {
            if (scrollY >= section.offsetTop) {
                activeId = section.id;
            }
        });
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
            activeId = sections[sections.length - 1].id;
        }
        setActive(activeId);
    };

    window.addEventListener('scroll', () => requestAnimationFrame(onScroll));
    onScroll();
}

function setupCalculator() {
    if (!consumptionForm || !calculatorResultEl) return;
    consumptionForm.addEventListener('submit', event => {
        event.preventDefault();
        const audience = parseInt(document.getElementById('people-count').value, 10);
        const duration = parseFloat(document.getElementById('water-intake').value);
        const weekly = parseInt(document.getElementById('weekdays').value, 10);
        if (Number.isNaN(audience) || Number.isNaN(duration) || Number.isNaN(weekly)) return;
        const shellsPerMinute = Math.max(60, Math.min(200, audience / 5));
        const totalShells = shellsPerMinute * duration;
        const boxesPerShow = Math.ceil(totalShells / 30);
        const weeklyBoxes = boxesPerShow * weekly;
        calculatorResultEl.innerHTML = `
            <p class="text-lg font-semibold">建议每场准备 <span class="text-spark-cyan">${boxesPerShow}</span> 箱专业烟花材料。</p>
            <p class="mt-2">按每周演出 <strong>${weekly}</strong> 次计算，需预留约 <strong>${weeklyBoxes}</strong> 箱库存。</p>
            <p class="mt-4 text-sm text-white/70">提示：观众超过 2000 人或时长超过 20 分钟，请同步规划无人机/激光等多媒体联动。</p>
        `;
    });
}

function updateFooterYear() {
    if (footerYearEl) {
        footerYearEl.textContent = new Date().getFullYear();
    }
}

function initShowcase() {
    renderProducts();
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
    console.log('华焰烟花展示站点已加载。');
}

document.addEventListener('DOMContentLoaded', initShowcase);

/* Theme toggle: persist preference and respect system setting */
function applyTheme(theme) {
    try {
        document.documentElement.setAttribute('data-theme', theme);
        const btn = document.getElementById('theme-toggle');
        if (btn) {
            btn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
            btn.textContent = theme === 'light' ? '☀️' : '🌙';
        }
    } catch (e) {
        console.warn('applyTheme error', e);
    }
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    try {
        localStorage.setItem('site-theme', next);
    } catch (e) {}
    applyTheme(next);
}

function setupThemeToggle() {
    const saved = (() => { try { return localStorage.getItem('site-theme'); } catch (e) { return null; } })();
    const systemLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    const initial = saved || (systemLight ? 'light' : 'dark');
    applyTheme(initial);

    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.addEventListener('click', () => toggleTheme());
        btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleTheme(); } });
    }
}
