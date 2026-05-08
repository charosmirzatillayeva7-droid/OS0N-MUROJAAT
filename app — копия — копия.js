/* VERSION: 25 - REVISED TRACKING LOGIC */
// --- Database Logic ---
const DB = {
    getAppeals: () => JSON.parse(localStorage.getItem('osonMurojaatApps') || '[]'),
    saveAppeal: (appeal) => {
        const apps = DB.getAppeals();
        apps.unshift(appeal);
        localStorage.setItem('osonMurojaatApps', JSON.stringify(apps));
    },
    getStats: () => {
        const apps = DB.getAppeals();
        const now = new Date();
        const todayStr = String(now.getDate()).padStart(2, '0') + '.' + String(now.getMonth() + 1).padStart(2, '0') + '.' + now.getFullYear();
        return { 
            total: apps.length, 
            pending: apps.filter(a => a.status !== 'resolved').length, 
            resolved: apps.filter(a => a.status === 'resolved').length,
            resolvedToday: apps.filter(a => a.status === 'resolved' && (a.date && a.date.includes(todayStr))).length
        };
    },
    getProfile: () => JSON.parse(localStorage.getItem('osonMurojaatProfile') || '{"name":"","phone":"","age":"","email":"","region":"Toshkent","category":"Ishchi","languages":[]}'),
    saveProfile: (p) => localStorage.setItem('osonMurojaatProfile', JSON.stringify(p)),
    updateAppealStatus: (id, status) => {
        const apps = DB.getAppeals();
        const index = apps.findIndex(a => a.id === id);
        if(index !== -1) {
            apps[index].status = status;
            localStorage.setItem('osonMurojaatApps', JSON.stringify(apps));
        }
    },
    saveReply: (id, replyData) => {
        const apps = DB.getAppeals();
        const index = apps.findIndex(a => a.id === id);
        if(index !== -1) {
            apps[index].replies = apps[index].replies || [];
            apps[index].replies.push(replyData);
            apps[index].status = 'resolved';
            localStorage.setItem('osonMurojaatApps', JSON.stringify(apps));
        }
    }
};

// --- Translations ---
const translations = {
    uz: {
        home: "Bosh sahifa", stats: "Statistika", submit: "Ariza yuborish", history: "Mening arizalarim", track: "Holatni kuzatish", cabinet: "Shaxsiy kabinet",
        menu: "ASOSIY MENU", contact: "BOG'LANISH", weather: "Toshkent +30°", hero_t: "<span>Oson Murojaat</span>", 
        hero_d: "Davlat idoralariga arizangizni uyingizdan chiqmasdan yuboring. Shaffof va tezkor tizim.", hero_b1: "Ariza yuborish", hero_b2: "Kuzatish",
        svc1: "Xizmatlar Qidiruvi", svc2: "Murojaat Yuborish", svc3: "Hujjat Topshirish", svc4: "Raqamli Imzo", svc5: "Ariza Holati", svc6: "Shaxsiy Kabinet", svc7: "Xavfsizlik & Himoya", svc8: "Qo'llab-quvvatlash",
        dash_t: "Tahliliy Statistika", stat_users: "Foydalanuvchilar", stat_total: "Jami murojaatlar", stat_new: "Yangi murojaatlar", stat_today: "Bugun yechilgan",
        chart_l: "Murojaatlar dinamikasi", chart_p_l: "Holatlar tahlili", table_l: "So'nggi harakatlar", th_user: "FOYDALANUVCHI", th_title: "TASHKILOT", th_status: "STATUS", th_date: "SANA",
        sub_t: "Yangi ariza", sub_sel: "Idorani tanlang", sub_btn: "Yuborish", hist_t: "Mening arizalarim", track_t: "Arizalar holati",
        prof_t: "Shaxsiy ma'lumotlar", lbl_name: "Ism va Familiya", lbl_phone: "Telefon raqam", lbl_region: "Viloyat", lbl_age: "Yoshi (tug'ilgan yili)", lbl_category: "Toifasi", lbl_languages: "Til bilish darajasi",
        opt_cat_worker: "Ishchi xodim", opt_cat_student: "Talaba", opt_cat_pensioner: "Nafaqaxo'r", opt_cat_business: "Tadbirkor", opt_cat_unemployed: "Vaqtincha ishsiz",
        btn_save: "Saqlash", btn_saved: "Saqlandi!", btn_edit: "Tahrirlash", hero_img: "hero_uz.png",
        status_pending: "Jarayonda", status_resolved: "Bajarildi", no_apps: "Hozircha arizalar mavjud emas",
        opt_type_sel: "Shaxs turini tanlang", opt_type_phys: "Jismoniy shaxs", opt_type_legal: "Yuridik shaxs",
        disp_age: "Yoshi:", disp_reg: "Viloyat:", disp_cat: "Toifa:", disp_lang: "Tillar:",
        app_id_lbl: "Ariza raqami:", app_sent_via: "oson.uz orqali yuborilgan",
        tab_apps: "Arizalarim", tab_docs: "Hujjatlar", tab_drafts: "Qoralamalar",
        no_docs: "Hozircha hujjatlar mavjud emas", no_drafts: "Hozircha qoralamalar mavjud emas",
        admin_panel: "Admin Panel", admin_t: "Admin Panel - Barcha murojaatlar",
        th_admin_user: "FOYDALANUVCHI", th_admin_org: "TASHKILOT", th_admin_date: "SANA", th_admin_status: "STATUS",
        reply_title: "Murojaatga javob yozish", lbl_reply_text: "Javob matni:", lbl_reply_file: "Ilova (ixtiyoriy):",
        btn_back: "Ortga", btn_send_reply: "Yuborish", reply_placeholder: "Javob matnini kiriting...",
        reply_success: "Javob muvaffaqiyatli yuborildi!", file_placeholder: "Fayl tanlang..."
    },
    ru: {
        home: "Главная", stats: "Статистика", submit: "Подать заявку", history: "Мои заявки", track: "Статус заявок", cabinet: "Личный кабинет",
        menu: "ОСНОВНОЕ МЕНЮ", contact: "КОНТАКТЫ", weather: "Ташкент +30°", hero_t: "<span>Осон Мурожаат</span>", 
        hero_d: "Отправляйте заявки в госорганы не выходя из дома. Прозрачная и быстрая система.", hero_b1: "Подать заявку", hero_b2: "Отследить",
        svc1: "Поиск услуг", svc2: "Отправка обращения", svc3: "Подача документов", svc4: "Цифровая подпись", svc5: "Статус заявки", svc6: "Личный кабинет", svc7: "Безопасность и защита", svc8: "Поддержка",
        dash_t: "Аналитическая статистика", stat_users: "Пользователи", stat_total: "Всего заявок", stat_new: "Новые заявки", stat_today: "Решено сегодня",
        chart_l: "Динамика обращений", chart_p_l: "Анализ статусов", table_l: "Последние действия", th_user: "ПОЛЬЗОВАТЕЛЬ", th_title: "ОРГАНИЗАЦИЯ", th_status: "СТАТУС", th_date: "ДАТА",
        sub_t: "Новая заявка", sub_sel: "Выберите ведомство", sub_btn: "Отправить", hist_t: "Мои заявки", track_t: "Статус заявок",
        prof_t: "Личные данные", lbl_name: "Имя и Фамилия", lbl_phone: "Номер телефона", lbl_region: "Регион", lbl_age: "Возраст (год рождения)", lbl_category: "Категория", lbl_languages: "Знание языков",
        opt_cat_worker: "Сотрудник/Рабочий", opt_cat_student: "Студент", opt_cat_pensioner: "Пенсионер", opt_cat_business: "Предприниматель", opt_cat_unemployed: "Временно безработный",
        btn_save: "Сохранить", btn_saved: "Сохранено!", btn_edit: "Изменить", hero_img: "hero_ru.png",
        status_pending: "В процессе", status_resolved: "Завершено", no_apps: "Заявок пока нет",
        opt_type_sel: "Выберите тип лица", opt_type_phys: "Физическое лицо", opt_type_legal: "Юридическое лицо",
        disp_age: "Возраст:", disp_reg: "Регион:", disp_cat: "Категория:", disp_lang: "Языки:",
        app_id_lbl: "Номер заявки:", app_sent_via: "отправлено через oson.uz",
        tab_apps: "Мои заявки", tab_docs: "Документы", tab_drafts: "Черновики",
        no_docs: "Документов пока нет", no_drafts: "Черновиков пока нет",
        admin_panel: "Панель админа", admin_t: "Панель админа - Все заявки",
        th_admin_user: "ПОЛЬЗОВАТЕЛЬ", th_admin_org: "ОРГАНИЗАЦИЯ", th_admin_date: "ДАТА", th_admin_status: "СТАТУС",
        reply_title: "Написать ответ на обращение", lbl_reply_text: "Текст ответа:", lbl_reply_file: "Приложение (необязательно):",
        btn_back: "Назад", btn_send_reply: "Отправить", reply_placeholder: "Введите текст ответа...",
        reply_success: "Ответ успешно отправлен!", file_placeholder: "Выберите файл..."
    },
    en: {
        home: "Home", stats: "Statistics", submit: "Submit Application", history: "My Applications", track: "Application Status", cabinet: "Personal Cabinet",
        menu: "MAIN MENU", contact: "CONTACT", weather: "Tashkent +30°", hero_t: "<span>Oson Murojaat</span>", 
        hero_d: "Submit applications to government agencies without leaving home. Transparent and fast system.", hero_b1: "Submit Now", hero_b2: "Track",
        svc1: "Service Search", svc2: "Submit Appeal", svc3: "Document Submission", svc4: "Digital Signature", svc5: "App Status", svc6: "Personal Cabinet", svc7: "Security & Protection", svc8: "Support",
        dash_t: "Analytical Statistics", stat_users: "Users", stat_total: "Total Appeals", stat_new: "New Appeals", stat_today: "Resolved Today",
        chart_l: "Appeals Dynamics", chart_p_l: "Status Analysis", table_l: "Recent Activities", th_user: "USER", th_title: "ORGANIZATION", th_status: "STATUS", th_date: "DATE",
        sub_t: "New Application", sub_sel: "Select Organization", sub_btn: "Submit", hist_t: "My Applications", track_t: "Application Status",
        prof_t: "Personal Information", lbl_name: "Full Name", lbl_phone: "Phone Number", lbl_region: "Region", lbl_age: "Age (birth year)", lbl_category: "Category", lbl_languages: "Language proficiency",
        opt_cat_worker: "Employee/Worker", opt_cat_student: "Student", opt_cat_pensioner: "Pensioner", opt_cat_business: "Entrepreneur", opt_cat_unemployed: "Unemployed",
        btn_save: "Save", btn_saved: "Saved!", btn_edit: "Edit", hero_img: "hero_en.png",
        status_pending: "Processing", status_resolved: "Resolved", no_apps: "No applications yet",
        opt_type_sel: "Select Person Type", opt_type_phys: "Individual", opt_type_legal: "Legal Entity",
        disp_age: "Age:", disp_reg: "Region:", disp_cat: "Category:", disp_lang: "Languages:",
        app_id_lbl: "Application ID:", app_sent_via: "sent via oson.uz",
        tab_apps: "My Applications", tab_docs: "Documents", tab_drafts: "Drafts",
        no_docs: "No documents yet", no_drafts: "No drafts yet",
        admin_panel: "Admin Panel", admin_t: "Admin Panel - All Appeals",
        th_admin_user: "USER", th_admin_org: "ORGANIZATION", th_admin_date: "DATE", th_admin_status: "STATUS",
        reply_title: "Write a response to the appeal", lbl_reply_text: "Response text:", lbl_reply_file: "Attachment (optional):",
        btn_back: "Back", btn_send_reply: "Send", reply_placeholder: "Enter response text...",
        reply_success: "Response sent successfully!", file_placeholder: "Choose file..."
    }
};

let statsChart = null;
let statusPieChart = null;
let currentHistoryTab = 'apps';

// --- Helper Functions ---
window.copyToClipboard = function(text) {
    navigator.clipboard.writeText(text).then(() => alert("ID nusxalandi: " + text));
};

function formatDateFull(dateStr) {
    const l = localStorage.getItem('osonLang') || 'uz';
    const months = {
        uz: ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"],
        ru: ["Января", "Февраля", "Марта", "Апреля", "Мая", "Июня", "Июля", "Августа", "Сентября", "Октября", "Ноября", "Декабря"],
        en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    };
    if(!dateStr || dateStr === '---') {
        const now = new Date();
        return `${now.getDate()} ${months[l][now.getMonth()]} ${now.getFullYear()}`; 
    }
    const cleanDate = dateStr.split(' ')[0].replace(/-/g, '.');
    const dParts = cleanDate.split('.');
    if(dParts.length < 3) return dateStr;
    const monthIndex = parseInt(dParts[1]) - 1;
    return `${parseInt(dParts[0])} ${months[l][monthIndex]} ${dParts[2]}`;
}

function fixOrgName(name) {
    if(!name) return '---';
    const n = name.toLowerCase().trim();
    if(n.includes('sogliq') || n === 'sogliqni saqlash') return "Sog'liqni saqlash vazirligi";
    if(n.includes('maktabgacha')) return "Maktabgacha ta'lim agentligi";
    if(n.includes('oliy ta')) return "Oliy ta'lim, fan va innovatsiyalar vazirligi";
    if(n.includes('pensiya')) return "Budjetdan tashqari pensiya jamg'armasi";
    if(n.includes('adliya')) return "Adliya vazirligi";
    if(n.includes('ichki ishlar')) return "Ichki ishlar vazirligi";
    if(n.includes('davlat xizmat')) return "Davlat xizmatlari agentligi";
    return name;
}

// --- Navigation Fix ---
function navigateTo(v) {
    // 1. Hide all views aggressively
    document.querySelectorAll('.view').forEach(el => {
        el.classList.remove('active');
        el.style.display = 'none';
    });

    // 2. Show the target view
    const target = document.getElementById(`view-${v}`);
    if (target) {
        target.style.display = 'block';
        setTimeout(() => target.classList.add('active'), 10);
        
        if(v === 'submit') {
            const prof = DB.getProfile();
            if(prof.name) document.getElementById('fullName').value = prof.name;
            if(prof.email) document.getElementById('email').value = prof.email;
            if(prof.age) document.getElementById('age').value = prof.age;
        }
    }
    
    // 3. Update nav active state
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    const navItem = document.getElementById(`nav-${v}`);
    if (navItem) navItem.classList.add('active');
    
    // 4. Load data for specific views
    if(v==='dashboard') renderDashboard(); 
    if(v==='history') renderHistory(); 
    if(v==='profile') loadProfile();
    if(v==='track') renderTracking();
    if(v==='admin') renderAdminPanel();
    window.scrollTo({top:0, behavior:'smooth'});
}

window.switchHistoryTab = function(tab) {
    currentHistoryTab = tab;
    document.querySelectorAll('.hist-tab').forEach(el => el.classList.remove('active'));
    document.getElementById(`tab-${tab}`).classList.add('active');
    renderHistory();
};

// --- Language ---
window.changeLanguage = function(lang) {
    const t = translations[lang]; if (!t) return;
    localStorage.setItem('osonLang', lang);
    const set = (id, html) => { const el = document.getElementById(id); if(el) el.innerHTML = html; };
    const setVal = (id, val) => { const el = document.getElementById(id); if(el) el.placeholder = val; };

    set('nav-home', `<i class="fa-solid fa-house"></i> ${t.home}`);
    set('nav-dashboard', `<i class="fa-solid fa-chart-line"></i> ${t.stats}`);
    set('nav-submit', `<i class="fa-solid fa-plus-circle"></i> ${t.submit}`);
    set('nav-history', `<i class="fa-solid fa-list-ul"></i> ${t.history}`);
    set('nav-track', `<i class="fa-solid fa-magnifying-glass"></i> ${t.track}`);
    set('label-menu', t.menu); set('label-contact', t.contact);
    set('header-weather', `<i class="fa-solid fa-cloud-sun"></i> ${t.weather}`);
    set('btn-cabinet-header', `<i class="fa-solid fa-user-circle"></i> ${t.cabinet}`);
    set('current-lang', `${lang==='uz'?'O\'zbekcha':lang==='ru'?'Русский':'English'} <i class="fa-solid fa-chevron-down"></i>`);
    set('hero-title', t.hero_t); set('hero-desc', t.hero_d); set('hero-btn-submit', t.hero_b1); set('hero-btn-track', t.hero_b2);
    document.getElementById('main-hero-img').src = t.hero_img;
    for(let i=1; i<=8; i++) set(`svc-${i}`, t[`svc${i}`]);
    set('dash-title', t.dash_t); set('stat-label-users', t.stat_users); set('stat-label-total', t.stat_total); set('stat-label-new', t.stat_new); set('stat-label-today', t.stat_today);
    set('chart-label', t.chart_l); set('chart-pie-label', t.chart_p_l); set('table-label', t.table_l);
    set('th-user', t.th_user); set('th-title', t.th_title); set('th-status', t.th_status); set('th-date', t.th_date);
    set('submit-title', t.sub_t); set('opt-select', t.sub_sel); set('btn-send-appeal', t.sub_btn);
    setVal('fullName', lang==='en'?'Full Name':lang==='ru'?'Ф.И.О':'F.I.SH');
    setVal('appealText', lang==='en'?'Message...':lang==='ru'?'Текст обращения...':'Murojaat matni...');
    setVal('age', lang==='en'?'Age':lang==='ru'?'Возраст':'Yoshi');
    setVal('email', lang==='en'?'Email address (for response)':lang==='ru'?'Электронная почта (для ответа)':'Email manzilingiz (javob yuborish uchun)');
    set('opt-type-select', t.opt_type_sel); set('opt-type-physical', t.opt_type_phys); set('opt-type-legal', t.opt_type_legal);
    set('tab-apps', t.tab_apps); set('tab-docs', t.tab_docs); set('tab-drafts', t.tab_drafts); set('track-title', t.track_t);
    set('prof-title', t.prof_t); set('lbl-name', t.lbl_name); set('lbl-phone', t.lbl_phone); set('lbl-region', t.lbl_region); set('lbl-age', t.lbl_age); set('lbl-category', t.lbl_category); set('lbl-languages', t.lbl_languages);
    set('lbl-disp-age', t.disp_age); set('lbl-disp-region', t.disp_reg); set('lbl-disp-category', t.disp_cat); set('lbl-disp-lang', t.disp_lang);
    set('save-profile-btn', t.btn_save); set('btn-edit-profile', t.btn_edit);
    
    set('nav-admin', `<i class="fa-solid fa-user-shield"></i> ${t.admin_panel}`);
    set('admin-title', t.admin_t);
    set('th-admin-user', t.th_admin_user); set('th-admin-org', t.th_admin_org); set('th-admin-date', t.th_admin_date); set('th-admin-status', t.th_admin_status);
    set('lbl-reply-text', t.lbl_reply_text); set('lbl-reply-file', t.lbl_reply_file);
    setVal('reply-text', t.reply_placeholder);
    document.querySelector('.file-custom-label').textContent = t.file_placeholder;
    
    // Refresh current view
    const activeView = document.querySelector('.view.active');
    if(activeView) navigateTo(activeView.id.replace('view-',''));
}

// --- Dashboard ---
function renderDashboard() {
    const s = DB.getStats();
    const l = localStorage.getItem('osonLang') || 'uz';
    const t = translations[l];
    document.getElementById('stat-total-count').textContent = s.total;
    document.getElementById('stat-new-count').textContent = s.pending;
    document.getElementById('stat-today-count').textContent = s.resolvedToday;
    initChart(); initPieChart();
    const table = document.getElementById('latest-appeals-table');
    const apps = DB.getAppeals().slice(0, 10);
    table.innerHTML = apps.length ? '' : `<tr><td colspan="4" style="text-align:center">${t.no_apps}</td></tr>`;
    apps.forEach(a => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${a.name}</td><td>${fixOrgName(a.org)}</td><td><span class="status-badge ${a.status === 'resolved' ? 'done' : 'new'}">${t[`status_${a.status}`] || a.status}</span></td><td>${a.date || '---'}</td>`;
        table.appendChild(tr);
    });
}

function initChart() {
    const canvas = document.getElementById('statsChart'); if(!canvas) return;
    const ctx = canvas.getContext('2d');
    const apps = DB.getAppeals();
    const labels = []; const data = [];
    for(let i=6; i>=0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        const ds = `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
        labels.push(ds.substring(0,5)); 
        data.push(apps.filter(a => a.date && a.date.includes(ds)).length);
    }
    if (statsChart) statsChart.destroy();
    statsChart = new Chart(ctx, {
        type: 'line',
        data: { labels: labels, datasets: [{ 
            data: data, 
            borderColor: '#fff', 
            backgroundColor: 'rgba(255,255,255,0.1)', 
            borderWidth: 4, 
            tension: 0.4, 
            fill: true, 
            pointRadius: 6,
            pointBackgroundColor: '#fff' 
        }] },
        options: { 
            responsive: true, 
            maintainAspectRatio: false, 
            plugins: { legend: { display: false } }, 
            scales: { 
                y: { display: false, beginAtZero: true }, 
                x: { ticks: { color: '#fff', font: { weight: 'bold' } }, grid: { display: false } } 
            } 
        }
    });
}

function initPieChart() {
    const canvas = document.getElementById('statusPieChart'); if(!canvas) return;
    const ctx = canvas.getContext('2d');
    const apps = DB.getAppeals();
    const pending = apps.filter(a => a.status === 'pending').length;
    const resolved = apps.filter(a => a.status === 'resolved').length;
    if (statusPieChart) statusPieChart.destroy();
    statusPieChart = new Chart(ctx, {
        type: 'doughnut',
        data: { labels: ['P','R'], datasets: [{ data: [pending || 1, resolved], backgroundColor: ['#f59e0b', '#10b981'], borderWidth: 0 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '70%' }
    });
    document.getElementById('pie-legend').innerHTML = `<div style="display:flex; justify-content:space-between;"><span>Pending: ${pending}</span><span>Resolved: ${resolved}</span></div>`;
}

// --- History & Track ---
function renderHistory() {
    const list = document.getElementById('user-appeals-list'); if(!list) return;
    const l = localStorage.getItem('osonLang') || 'uz';
    const t = translations[l];
    const apps = DB.getAppeals();
    
    list.innerHTML = apps.length ? '<div class="history-grid"></div>' : `<p style="text-align:center; padding:50px; color:#94a3b8; background: white; border-radius: 20px;">${t.no_apps}</p>`;
    
    if(apps.length) {
        const grid = list.querySelector('.history-grid');
        apps.forEach(a => {
            const c = document.createElement('div'); c.className = 'modern-app-card';
            c.onclick = () => {
                document.getElementById('track-id-input').value = a.id;
                navigateTo('track');
                renderTracking();
            };
            c.innerHTML = `
                <div class="app-card-top">
                    <div class="app-id-pill">ID: ${a.id}</div>
                    <div class="app-date">${a.date || '---'}</div>
                </div>
                <div class="app-title">${fixOrgName(a.org)}</div>
                <div class="app-card-bottom">
                    <div class="app-portal-info">oson.uz orqali yuborilgan</div>
                    <div class="app-status-pill ${a.status}">${t[`status_${a.status}`] || a.status}</div>
                </div>
            `;
            grid.appendChild(c);
        });
    }
}

window.renderTracking = function() {
    const input = document.getElementById('track-id-input');
    const resultArea = document.getElementById('track-result-area');
    if(!input || !resultArea) return;
    
    const searchId = input.value.trim().toUpperCase();
    const l = localStorage.getItem('osonLang') || 'uz';
    const t = translations[l];
    const apps = DB.getAppeals();

    if(!apps.length) {
        resultArea.innerHTML = `<div class="status-card"><p style="text-align:center; padding:50px; color:#94a3b8;">${t.no_apps}</p></div>`;
        return;
    }

    let filteredApps = apps;
    if(searchId) {
        filteredApps = apps.filter(a => a.id.toUpperCase().includes(searchId));
    }

    let html = `<h3 style="margin: 30px 0 20px; color: #1e293b; font-weight: 800; font-size: 1.5rem; text-align: center;">Arizalar holati</h3>`;
    
    filteredApps.forEach(app => {
        let replyHtml = '';
        const hasReplies = app.replies && app.replies.length > 0;
        const hasOldReply = app.reply && app.reply.text;

        if(hasReplies || hasOldReply) {
            const latestReply = hasReplies ? app.replies[app.replies.length - 1] : app.reply;
            replyHtml = `
                <div style="margin-top: 15px; background: #f0fdf4; border-radius: 12px; padding: 15px; border: 1px solid #10b981;">
                    <p style="color: #166534; font-weight: 800; font-size: 0.9rem; margin-bottom: 5px;"><i class="fa-solid fa-comment-check"></i> JAVOB:</p>
                    <p style="color: #065f46; font-size: 0.95rem; font-weight: 600;">${latestReply.text}</p>
                </div>
            `;
        }

        html += `
            <div class="status-card" style="margin-bottom: 20px; animation: slideUp 0.4s ease;">
                <div style="padding-bottom: 10px; border-bottom: 1px solid #f1f5f9; margin-bottom: 15px; display: flex; justify-content: space-between; align-items: center;">
                    <div style="font-size: 1.1rem; font-weight: 800; color: var(--primary);">ID: ${app.id}</div>
                    <div style="font-size: 0.85rem; color: #94a3b8; font-weight: 600;">${app.date || '---'}</div>
                </div>
                <div style="margin-bottom: 15px;">
                    <p style="color: #1e293b; font-weight: 700; font-size: 1.1rem; margin-bottom: 5px;">${fixOrgName(app.org)}</p>
                    <p style="color: #64748b; font-size: 0.9rem;">(Yuboruvchi: ${app.name})</p>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="font-weight: 700; color: #475569;">Holat: <span class="status-pill ${app.status}" style="margin-left: 10px;">${t[`status_${app.status}`] || app.status}</span></div>
                </div>
                ${replyHtml}
            </div>
        `;
    });

    resultArea.innerHTML = html;
}

function renderAdminPanel() {
    const list = document.getElementById('admin-appeals-table'); if(!list) return;
    const l = localStorage.getItem('osonLang') || 'uz';
    const t = translations[l];
    const apps = DB.getAppeals();
    list.innerHTML = apps.length ? '' : `<tr><td colspan="6" style="text-align:center; padding:50px; background: white; border-radius: 20px;">${t.no_apps}</td></tr>`;
    
    apps.forEach(a => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong style="color:var(--primary);">${a.id}</strong></td>
            <td>
                <div style="color: #1e293b; font-weight: 800;">${a.name}</div>
                <div style="font-size:0.75rem; color:#94a3b8;">${a.email || '---'}</div>
            </td>
            <td>${fixOrgName(a.org)}</td>
            <td>${a.date ? a.date.split(' ')[0] : '---'}</td>
            <td><span class="status-pill ${a.status}">${t[`status_${a.status}`] || a.status}</span></td>
            <td>
                <div class="admin-actions">
                    <button onclick="viewAppealDetail('${a.id}')" title="Batafsil" style="background:#f0fdf4; color:var(--primary);"><i class="fa-solid fa-eye"></i></button>
                    <button onclick="openReplyForm('${a.id}')" title="Javob berish" style="background:#f0fdf4; color:#10b981;"><i class="fa-solid fa-reply"></i></button>
                    <button onclick="adminAction('${a.id}', 'cancelled')" style="background:#fef2f2; color:#ef4444;" title="Rad etish"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        `;
        list.appendChild(tr);
    });
}

window.openReplyForm = function(id) {
    const apps = DB.getAppeals();
    const app = apps.find(a => a.id === id);
    if(!app) return;
    
    document.getElementById('reply-appeal-id').value = id;
    document.getElementById('reply-text').value = '';
    navigateTo('admin-reply');
};

window.viewAppealDetail = function(id) {
    const apps = DB.getAppeals();
    const a = apps.find(x => x.id === id);
    if(!a) return;
    
    document.getElementById('detail-title').textContent = fixOrgName(a.org);
    
    const badge = document.getElementById('detail-status-badge');
    badge.className = `status-pill ${a.status}`;
    const l = localStorage.getItem('osonLang') || 'uz';
    const t = translations[l];
    badge.textContent = t[`status_${a.status}`] || a.status;
    
    document.getElementById('detail-meta').textContent = `${a.date || '---'} | ID: ${a.id}`;
    document.getElementById('detail-category').textContent = "Boshqa";
    
    const statusText = document.getElementById('detail-status-text');
    statusText.textContent = t[`status_${a.status}`] || a.status;
    statusText.style.color = a.status === 'resolved' ? '#10b981' : (a.status === 'cancelled' ? '#ef4444' : '#f59e0b');
    
    document.getElementById('detail-text').textContent = a.text || '---';
    
    const repliesList = document.getElementById('detail-replies-list');
    repliesList.innerHTML = '';
    
    if(a.replies && a.replies.length > 0) {
        a.replies.forEach(r => {
            const div = document.createElement('div');
            div.className = 'reply-item';
            div.innerHTML = `
                <div class="reply-meta">
                    <span><strong>${r.author}</strong> -- ${r.date}</span>
                </div>
                <div class="reply-content">${r.text}</div>
            `;
            repliesList.appendChild(div);
        });
    } else if (a.reply) { // Fallback for older data
        const div = document.createElement('div');
        div.className = 'reply-item';
        div.innerHTML = `
            <div class="reply-meta">
                <span><strong>Admin</strong> -- ${a.date}</span>
            </div>
            <div class="reply-content">${a.reply.text}</div>
        `;
        repliesList.appendChild(div);
    } else {
        repliesList.innerHTML = `<p style="color:#94a3b8; font-size:0.9rem;">Hozircha javoblar yo'q</p>`;
    }
    
    document.getElementById('btn-add-reply').dataset.id = a.id;
    navigateTo('appeal-detail');
};

window.openReplyFormFromDetail = function() {
    const id = document.getElementById('btn-add-reply').dataset.id;
    if(id) openReplyForm(id);
};

function initAdminReplyForm() {
    const form = document.getElementById('admin-reply-form');
    if(!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('reply-appeal-id').value;
        const text = document.getElementById('reply-text').value;
        const l = localStorage.getItem('osonLang') || 'uz';
        const t = translations[l];
        
        DB.saveReply(id, {
            text: text,
            date: new Date().toLocaleString(),
            author: 'Admin'
        });
        
        alert(t.reply_success);
        viewAppealDetail(id);
    });
}

window.adminAction = function(id, status) {
    if(!confirm(`Murojaatni ${status} holatiga o'tkazmoqchimisiz?`)) return;
    DB.updateAppealStatus(id, status);
    renderAdminPanel();
};

// --- Profile ---
function loadProfile() {
    const p = DB.getProfile();
    if(p.name) {
        document.getElementById('profile-edit-form').style.display = 'none';
        document.getElementById('profile-summary').style.display = 'block';
        document.getElementById('display-name').textContent = p.name;
        document.getElementById('display-phone').textContent = p.phone || '-';
        document.getElementById('display-email').textContent = p.email || '-';
        document.getElementById('display-age').textContent = p.age || '-';
        document.getElementById('display-region').textContent = p.region;
        document.getElementById('display-category').textContent = p.category;
        document.getElementById('display-languages').textContent = (p.languages || []).join(', ') || '-';
        
        // Update header name
        const headerName = document.getElementById('header-user-name');
        if (headerName) headerName.textContent = p.name.split(' ')[0];
    } else {
        document.getElementById('profile-edit-form').style.display = 'block';
        document.getElementById('profile-summary').style.display = 'none';
    }
    
    // Fill form for editing
    document.getElementById('prof-name').value = p.name || '';
    document.getElementById('prof-phone').value = p.phone || '';
    document.getElementById('prof-age').value = p.age || '';
    document.getElementById('prof-email').value = p.email || '';
    document.getElementById('prof-region').value = p.region || 'Toshkent';
    document.getElementById('prof-category').value = p.category || 'Ishchi';
}

function saveProfile() {
    const langs = []; document.querySelectorAll('input[name="prof-lang"]:checked').forEach(cb => langs.push(cb.value));
    const p = { 
        name: document.getElementById('prof-name').value, 
        phone: document.getElementById('prof-phone').value, 
        age: document.getElementById('prof-age').value,
        email: document.getElementById('prof-email').value,
        region: document.getElementById('prof-region').value, 
        category: document.getElementById('prof-category').value, 
        languages: langs
    };
    DB.saveProfile(p);
    const b = document.getElementById('save-profile-btn');
    b.innerHTML = 'Saqlandi!'; b.style.background = '#10b981';
    setTimeout(() => { b.innerHTML = 'Saqlash'; b.style.background = ''; loadProfile(); }, 1000);
}

// --- Onboarding Logic ---
function checkOnboarding() {
    const prof = DB.getProfile();
    if (!prof.name) {
        document.getElementById('onboarding-overlay').classList.add('active');
    }
}

function initOnboardingForm() {
    const form = document.getElementById('onboarding-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const langs = []; 
        document.querySelectorAll('input[name="onboard-lang"]:checked').forEach(cb => langs.push(cb.value));
        const p = {
            name: document.getElementById('onboard-name').value,
            phone: document.getElementById('onboard-phone').value,
            age: document.getElementById('onboard-age').value,
            email: document.getElementById('onboard-email').value,
            region: document.getElementById('onboard-region').value,
            category: 'Ishchi',
            languages: langs
        };
        DB.saveProfile(p);
        document.getElementById('onboarding-overlay').classList.remove('active');
        navigateTo('profile');
    });
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    const f = document.getElementById('appeal-form');
    if(f) f.addEventListener('submit', (e) => {
        e.preventDefault(); const id = `OM-${Math.floor(10000+Math.random()*90000)}`;
        const now = new Date();
        const ds = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()} ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
        DB.saveAppeal({ 
            id, 
            name: document.getElementById('fullName').value, 
            email: document.getElementById('email').value, 
            org: document.getElementById('organization').value, 
            text: document.getElementById('appealText').value, 
            status: 'pending', 
            date: ds 
        });
        alert("Ariza yuborildi! ID: " + id); navigateTo('history');
    });
    initAdminReplyForm();
    initOnboardingForm();
    window.changeLanguage(localStorage.getItem('osonLang') || 'uz');
    checkOnboarding();
});

// --- OsonBot Logic ---
window.toggleBot = function() {
    const panel = document.getElementById('oson-bot-panel');
    panel.classList.toggle('active');
    if(panel.classList.contains('active')) {
        document.getElementById('bot-input').focus();
    }
};

window.sendBotMessage = function() {
    const input = document.getElementById('bot-input');
    const msg = input.value.trim();
    if(!msg) return;
    
    addMessage(msg, 'user');
    input.value = '';
    
    // Simulate AI thinking
    setTimeout(() => {
        let response = "Kechirasiz, buni tushunmadim. Iltimos, tugmalardan foydalanib ko'ring yoki murojaat yuborish bo'limiga o'ting.";
        
        const m = msg.toLowerCase();
        if(m.includes('salom')) response = "Assalomu alaykum! Men OsonBot-man. Sizga qanday yordam bera olaman?";
        else if(m.includes('murojaat')) response = "Murojaat yuborish uchun o'ng tarafdagi 'Ariza yuborish' tugmasini bosing. Men sizga matnni shakllantirishda yordam berishim mumkin.";
        else if(m.includes('kuzatish')) response = "Murojaat holatini 'Holatni kuzatish' bo'limida ID orqali bilib olishingiz mumkin.";
        else if(m.includes('admin')) response = "Admin bilan bog'lanish uchun info@oson.uz elektron pochtasiga yozishingiz mumkin.";
        
        addMessage(response, 'bot');
    }, 1000);
};

function addMessage(text, type) {
    const container = document.getElementById('bot-messages');
    const div = document.createElement('div');
    div.className = type === 'bot' ? 'bot-msg' : 'user-msg';
    div.innerHTML = `<p>${text}</p>`;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

window.botAction = function(action) {
    if(action === 'track') {
        navigateTo('track');
        addMessage("Holatni kuzatish bo'limiga o'tdik. ID raqamingizni kiriting.", 'bot');
    } else if(action === 'write') {
        navigateTo('submit');
        addMessage("Yangi murojaat yaratishda sizga yordam beraman. Iltimos, formani to'ldiring.", 'bot');
    } else if(action === 'admin') {
        addMessage("Admin bilan bog'lanish: +998 71 200-00-00 yoki info@oson.uz", 'bot');
    }
};
