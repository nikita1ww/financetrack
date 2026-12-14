let currentUser = localStorage.getItem('currentUser');
let transactions = [];
let pieChart = null;
let dailyChart = null;
let currentPeriod = 'today';
let currentLang = localStorage.getItem('lang') || 'ru';
let currentCurrency = localStorage.getItem('currency') || '₽';
let currentType = 'expense';
let userPlan = localStorage.getItem('userPlan') || 'free';
let goalData = { name: '', target: 100000, saved: 0 };

const expenseCategories = ['food', 'transport', 'entertainment', 'shopping', 'housing'];
const incomeCategories = ['salary', 'freelance', 'gift'];

const translations = {
    ru: {
        login_title: 'Откройте силу финансовой аналитики',
        login_sub: 'Введите ваше имя, чтобы открыть персональный дашборд',
        login_placeholder: 'Ваше имя',
        login_btn: 'Начать работу →',
        nav_home: 'Главная', nav_stats: 'Статистика', nav_about: 'О проекте', logout_btn: 'Выйти',
        hero_badge: 'Умный учёт финансов',
        hero_title: 'Раскройте силу финансовой аналитики',
        hero_sub: 'Фиксируйте доходы и расходы, копите на цели и управляйте личным бюджетом.',
        hero_cta: 'Добавить операцию', hero_stats_btn: 'Открыть аналитику',
        stat_balance: 'Текущий баланс', stat_balance_sub: 'Доходы минус все расходы',
        stat_total: 'Всего потрачено', stat_total_sub: 'Сумма всех расходов',
        stat_income: 'Всего доходов', stat_income_sub: 'Сумма всех поступлений',
        stat_month: 'Траты за месяц', stat_month_sub: 'Расходы за текущий месяц',
        form_title: 'Новая операция', label_amount: 'Сумма', label_category: 'Категория',
        label_date: 'Дата', label_comment: 'Комментарий', comment_placeholder: 'Необязательно',
        btn_add: 'Добавить операцию',
        type_expense: '➖ Расход', type_income: '➕ Доход',
        cat_food: '🍔 Еда и кафе', cat_transport: '🚌 Транспорт', cat_entertainment: '🎮 Развлечения',
        cat_shopping: '🛍️ Покупки', cat_housing: '🏠 Жильё и связь',
        cat_salary: '💰 Зарплата', cat_freelance: '💻 Фриланс', cat_gift: '🎁 Подарок',
        cat_custom: '✏️ Своя категория', custom_cat_placeholder: 'Введите название категории',
        history_title: 'История операций', empty_expenses: 'Пока нет операций.',
        delete_btn: 'Удалить', confirm_delete: 'Удалить эту операцию?',
        alert_name: 'Введите имя', alert_amount: 'Введите корректную сумму', alert_date: 'Выберите дату',
        alert_custom_cat: 'Напишите название категории',
        search_placeholder: 'Поиск...', filter_all: 'Все категории',
        goal_title: '🎯 Финансовая цель', goal_edit: 'Настроить', goal_save: 'Сохранить цель',
        goal_name_label: 'Название цели', goal_target_label: 'Нужная сумма',
        goal_deposit: '+ В копилку', goal_default_name: 'Новая цель',
        bento_badge: 'Финансовая система', bento_title: 'Управляйте финансами без лишних усилий',
        bento_sub: 'Базовые принципы распределения бюджета.',
        tip1_title: 'Правило 50 / 30 / 20', tip1_desc: '50% на нужды, 30% на желания, 20% в накопления.',
        tip2_title: 'Контроль мелких трат', tip2_desc: 'Мелкие траты складываются в крупные суммы.',
        tip3_title: 'Еженедельный аудит', tip3_desc: 'Проверяйте статистику раз в неделю.',
        faq_title: 'Часто задаваемые вопросы', faq_sub: 'Ответы на популярные вопросы',
        faq1_q: 'Где хранятся данные?', faq1_a: 'Локально в браузере (LocalStorage).',
        faq2_q: 'Можно ли учитывать доходы?', faq2_a: 'Да, переключите режим на «Доход».',
        faq3_q: 'Как работает статистика?', faq3_a: 'Фильтры: сегодня, неделя, месяц, год, всё время.',
        stats_badge: 'Аналитика', stats_title: 'Распределение расходов',
        period_today: 'Сегодня', period_week: 'Неделя', period_month: 'Месяц', period_year: 'Год', period_all: 'Всё время',
        period_week_label: 'Последние 7 дней', period_year_suffix: ' год', period_all_label: 'За всё время',
        chart_title: 'Диаграмма трат', daily_chart_title: 'Динамика по дням',
        cat_stats_title: 'По категориям', no_data_period: 'Нет данных за период', no_data_chart: 'Нет данных',
        about_badge: 'О проекте', about_desc: 'Учебный проект для контроля личных финансов и накопления на цели.',
        footer_desc: 'Персональная финансовая аналитика.',
        locale: 'ru-RU'
    },
    en: {
        login_title: 'Unlock The Power Of Finance Analytics',
        login_sub: 'Enter your name to access your personal dashboard',
        login_placeholder: 'Your name', login_btn: 'Get Started →',
        nav_home: 'Dashboard', nav_stats: 'Analytics', nav_about: 'About', logout_btn: 'Log out',
        hero_badge: 'Smart Finance Tracking',
        hero_title: 'Unlock The Power Of Finance Analytics',
        hero_sub: 'Track income and expenses, save for goals and manage your budget.',
        hero_cta: 'Add transaction', hero_stats_btn: 'View Analytics',
        stat_balance: 'Current Balance', stat_balance_sub: 'Income minus all expenses',
        stat_total: 'Total Spent', stat_total_sub: 'Sum of all expenses',
        stat_income: 'Total Income', stat_income_sub: 'Sum of all income',
        stat_month: 'This Month', stat_month_sub: 'Expenses this month',
        form_title: 'New Transaction', label_amount: 'Amount', label_category: 'Category',
        label_date: 'Date', label_comment: 'Note', comment_placeholder: 'Optional',
        btn_add: 'Add Transaction',
        type_expense: '➖ Expense', type_income: '➕ Income',
        cat_food: '🍔 Food & Dining', cat_transport: '🚌 Transport', cat_entertainment: '🎮 Entertainment',
        cat_shopping: '🛍️ Shopping', cat_housing: '🏠 Housing & Bills',
        cat_salary: '💰 Salary', cat_freelance: '💻 Freelance', cat_gift: '🎁 Gift',
        cat_custom: '✏️ Custom category', custom_cat_placeholder: 'Enter category name',
        history_title: 'Transaction History', empty_expenses: 'No transactions yet.',
        delete_btn: 'Delete', confirm_delete: 'Delete this transaction?',
        alert_name: 'Please enter your name', alert_amount: 'Enter a valid amount', alert_date: 'Select a date',
        alert_custom_cat: 'Enter a category name',
        search_placeholder: 'Search...', filter_all: 'All categories',
        goal_title: '🎯 Savings Goal', goal_edit: 'Edit', goal_save: 'Save Goal',
        goal_name_label: 'Goal name', goal_target_label: 'Target amount',
        goal_deposit: '+ Add to savings', goal_default_name: 'New Goal',
        bento_badge: 'Financial System', bento_title: 'Manage finances effortlessly',
        bento_sub: 'Core budgeting principles.',
        tip1_title: '50 / 30 / 20 Rule', tip1_desc: '50% needs, 30% wants, 20% savings.',
        tip2_title: 'Track Small Expenses', tip2_desc: 'Small expenses add up over time.',
        tip3_title: 'Weekly Audit', tip3_desc: 'Review analytics once a week.',
        faq_title: 'FAQ', faq_sub: 'Common questions',
        faq1_q: 'Where is my data stored?', faq1_a: 'Locally in your browser (LocalStorage).',
        faq2_q: 'Can I track income?', faq2_a: 'Yes, switch to Income mode in the form.',
        faq3_q: 'How do period filters work?', faq3_a: 'Filter by Today, Week, Month, Year or All time.',
        stats_badge: 'Analytics', stats_title: 'Expense Breakdown',
        period_today: 'Today', period_week: 'Week', period_month: 'Month', period_year: 'Year', period_all: 'All Time',
        period_week_label: 'Last 7 days', period_year_suffix: ' year', period_all_label: 'All time',
        chart_title: 'Spending Chart', daily_chart_title: 'Daily Trend',
        cat_stats_title: 'By Category', no_data_period: 'No data for this period', no_data_chart: 'No data',
        about_badge: 'About', about_desc: 'Educational project for personal finance control and savings goals.',
        footer_desc: 'Next-gen personal finance analytics.',
        locale: 'en-US'
    },
    es: {
        login_title: 'Desbloquea el poder de la analítica financiera',
        login_sub: 'Introduce tu nombre para abrir tu panel',
        login_placeholder: 'Tu nombre', login_btn: 'Comenzar →',
        nav_home: 'Inicio', nav_stats: 'Estadísticas', nav_about: 'Proyecto', logout_btn: 'Salir',
        hero_badge: 'Control Inteligente',
        hero_title: 'Desbloquea el poder de la analítica financiera',
        hero_sub: 'Registra ingresos y gastos, ahorra y gestiona tu presupuesto.',
        hero_cta: 'Añadir operación', hero_stats_btn: 'Ver analítica',
        stat_balance: 'Balance actual', stat_balance_sub: 'Ingresos menos gastos',
        stat_total: 'Total gastado', stat_total_sub: 'Suma de gastos',
        stat_income: 'Total ingresos', stat_income_sub: 'Suma de ingresos',
        stat_month: 'Este mes', stat_month_sub: 'Gastos del mes',
        form_title: 'Nueva operación', label_amount: 'Importe', label_category: 'Categoría',
        label_date: 'Fecha', label_comment: 'Comentario', comment_placeholder: 'Opcional',
        btn_add: 'Guardar operación',
        type_expense: '➖ Gasto', type_income: '➕ Ingreso',
        cat_food: '🍔 Comida', cat_transport: '🚌 Transporte', cat_entertainment: '🎮 Ocio',
        cat_shopping: '🛍️ Compras', cat_housing: '🏠 Hogar',
        cat_salary: '💰 Salario', cat_freelance: '💻 Freelance', cat_gift: '🎁 Regalo',
        cat_custom: '✏️ Categoría propia', custom_cat_placeholder: 'Nombre de categoría',
        history_title: 'Historial', empty_expenses: 'Aún no hay operaciones.',
        delete_btn: 'Eliminar', confirm_delete: '¿Eliminar esta operación?',
        alert_name: 'Introduce tu nombre', alert_amount: 'Importe válido', alert_date: 'Selecciona fecha',
        alert_custom_cat: 'Escribe el nombre',
        search_placeholder: 'Buscar...', filter_all: 'Todas las categorías',
        goal_title: '🎯 Meta de ahorro', goal_edit: 'Editar', goal_save: 'Guardar meta',
        goal_name_label: 'Nombre de la meta', goal_target_label: 'Cantidad objetivo',
        goal_deposit: '+ Añadir al ahorro', goal_default_name: 'Nueva meta',
        bento_badge: 'Sistema Financiero', bento_title: 'Gestiona tus finanzas sin esfuerzo',
        bento_sub: 'Principios básicos de presupuesto.',
        tip1_title: 'Regla 50 / 30 / 20', tip1_desc: '50% necesidades, 30% deseos, 20% ahorro.',
        tip2_title: 'Controla gastos pequeños', tip2_desc: 'Los gastos pequeños suman mucho.',
        tip3_title: 'Revisión semanal', tip3_desc: 'Revisa tus estadísticas cada semana.',
        faq_title: 'Preguntas frecuentes', faq_sub: 'Respuestas útiles',
        faq1_q: '¿Dónde se guardan los datos?', faq1_a: 'Localmente en el navegador.',
        faq2_q: '¿Puedo registrar ingresos?', faq2_a: 'Sí, cambia a modo Ingreso.',
        faq3_q: '¿Cómo funcionan los filtros?', faq3_a: 'Hoy, Semana, Mes, Año o Todo.',
        stats_badge: 'Analítica', stats_title: 'Distribución de gastos',
        period_today: 'Hoy', period_week: 'Semana', period_month: 'Mes', period_year: 'Año', period_all: 'Todo',
        period_week_label: 'Últimos 7 días', period_year_suffix: ' año', period_all_label: 'Todo el tiempo',
        chart_title: 'Gráfico de gastos', daily_chart_title: 'Tendencia diaria',
        cat_stats_title: 'Por categorías', no_data_period: 'Sin datos', no_data_chart: 'Sin datos',
        about_badge: 'Sobre el proyecto', about_desc: 'Proyecto educativo de finanzas personales.',
        footer_desc: 'Analítica financiera personal.',
        locale: 'es-ES'
    },
    de: {
        login_title: 'Entdecken Sie die Kraft der Finanzanalyse',
        login_sub: 'Geben Sie Ihren Namen ein',
        login_placeholder: 'Ihr Name', login_btn: 'Starten →',
        nav_home: 'Übersicht', nav_stats: 'Statistik', nav_about: 'Über uns', logout_btn: 'Abmelden',
        hero_badge: 'Smarte Finanzkontrolle',
        hero_title: 'Entdecken Sie die Kraft der Finanzanalyse',
        hero_sub: 'Erfassen Sie Einnahmen und Ausgaben und sparen Sie für Ziele.',
        hero_cta: 'Buchung hinzufügen', hero_stats_btn: 'Analyse öffnen',
        stat_balance: 'Aktueller Saldo', stat_balance_sub: 'Einnahmen minus Ausgaben',
        stat_total: 'Gesamtausgaben', stat_total_sub: 'Summe aller Ausgaben',
        stat_income: 'Gesamteinnahmen', stat_income_sub: 'Summe aller Einnahmen',
        stat_month: 'Dieser Monat', stat_month_sub: 'Ausgaben im Monat',
        form_title: 'Neue Buchung', label_amount: 'Betrag', label_category: 'Kategorie',
        label_date: 'Datum', label_comment: 'Kommentar', comment_placeholder: 'Optional',
        btn_add: 'Speichern',
        type_expense: '➖ Ausgabe', type_income: '➕ Einnahme',
        cat_food: '🍔 Essen', cat_transport: '🚌 Transport', cat_entertainment: '🎮 Freizeit',
        cat_shopping: '🛍️ Einkäufe', cat_housing: '🏠 Wohnen',
        cat_salary: '💰 Gehalt', cat_freelance: '💻 Freelance', cat_gift: '🎁 Geschenk',
        cat_custom: '✏️ Eigene Kategorie', custom_cat_placeholder: 'Kategoriename',
        history_title: 'Verlauf', empty_expenses: 'Noch keine Buchungen.',
        delete_btn: 'Löschen', confirm_delete: 'Diese Buchung löschen?',
        alert_name: 'Bitte Namen eingeben', alert_amount: 'Gültigen Betrag eingeben', alert_date: 'Datum wählen',
        alert_custom_cat: 'Kategorienamen eingeben',
        search_placeholder: 'Suchen...', filter_all: 'Alle Kategorien',
        goal_title: '🎯 Sparziel', goal_edit: 'Bearbeiten', goal_save: 'Ziel speichern',
        goal_name_label: 'Zielname', goal_target_label: 'Zielbetrag',
        goal_deposit: '+ Einzahlen', goal_default_name: 'Neues Ziel',
        bento_badge: 'Finanzsystem', bento_title: 'Finanzen mühelos verwalten',
        bento_sub: 'Bewährte Budgetregeln.',
        tip1_title: '50 / 30 / 20 Regel', tip1_desc: '50% Bedürfnisse, 30% Wünsche, 20% Sparen.',
        tip2_title: 'Kleine Ausgaben prüfen', tip2_desc: 'Kleine Ausgaben summieren sich.',
        tip3_title: 'Wöchentlicher Check', tip3_desc: 'Prüfen Sie die Statistik jede Woche.',
        faq_title: 'Häufige Fragen', faq_sub: 'Wichtige Antworten',
        faq1_q: 'Wo werden Daten gespeichert?', faq1_a: 'Lokal im Browser (LocalStorage).',
        faq2_q: 'Kann ich Einnahmen erfassen?', faq2_a: 'Ja, wechseln Sie in den Einnahmen-Modus.',
        faq3_q: 'Wie funktionieren Filter?', faq3_a: 'Heute, Woche, Monat, Jahr oder Gesamt.',
        stats_badge: 'Analytik', stats_title: 'Ausgabenverteilung',
        period_today: 'Heute', period_week: 'Woche', period_month: 'Monat', period_year: 'Jahr', period_all: 'Gesamt',
        period_week_label: 'Letzte 7 Tage', period_year_suffix: ' Jahr', period_all_label: 'Gesamter Zeitraum',
        chart_title: 'Ausgabendiagramm', daily_chart_title: 'Tagesverlauf',
        cat_stats_title: 'Nach Kategorien', no_data_period: 'Keine Daten', no_data_chart: 'Keine Daten',
        about_badge: 'Über das Projekt', about_desc: 'Studienarbeit zur Verwaltung persönlicher Finanzen.',
        footer_desc: 'Persönliche Finanzanalyse.',
        locale: 'de-DE'
    }
};

const categoryKeyMap = {
    food: 'cat_food', transport: 'cat_transport', entertainment: 'cat_entertainment',
    shopping: 'cat_shopping', housing: 'cat_housing',
    salary: 'cat_salary', freelance: 'cat_freelance', gift: 'cat_gift'
};

function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || translations.ru[key] || key;
}
function getCategoryLabel(cat) {
    if (categoryKeyMap[cat]) return t(categoryKeyMap[cat]).replace(/^[^\s]+\s/, '');
    return cat;
}
// Amounts are stored in RUB; convert only for display
const currencyRates = { '₽': 1, '$': 1/90, '€': 1/98 };
function toDisplay(amountRub) {
    const rate = currencyRates[currentCurrency] || 1;
    return amountRub * rate;
}
function formatMoney(num) {
    const display = toDisplay(num);
    const rounded = Math.round(display * 100) / 100;
    return new Intl.NumberFormat(t('locale'), { maximumFractionDigits: 2 }).format(rounded) + ' ' + currentCurrency;
}

// DOM
const loginScreen = document.getElementById('loginScreen');
const app = document.getElementById('app');
const usernameInput = document.getElementById('usernameInput');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const currentUserEl = document.getElementById('currentUser');
const themeSelect = document.getElementById('themeSelect');
const langSelect = document.getElementById('langSelect');
const currencySelect = document.getElementById('currencySelect');
const amountInput = document.getElementById('amount');
const categorySelect = document.getElementById('category');
const customCategoryInput = document.getElementById('customCategory');
const dateInput = document.getElementById('date');
const commentInput = document.getElementById('comment');
const addBtn = document.getElementById('addBtn');
const expensesList = document.getElementById('expensesList');
const searchInput = document.getElementById('searchInput');
const filterCategorySelect = document.getElementById('filterCategorySelect');
const opsBadge = document.getElementById('opsBadge');
const balanceAmountEl = document.getElementById('balanceAmount');
const totalSpentEl = document.getElementById('totalSpent');
const totalIncomeEl = document.getElementById('totalIncome');
const monthSpentEl = document.getElementById('monthSpent');
const heroBalanceMirror = document.getElementById('heroBalanceMirror');
const heroTotalMirror = document.getElementById('heroTotalMirror');
const categoryStats = document.getElementById('categoryStats');
const periodLabel = document.getElementById('periodLabel');
const editGoalBtn = document.getElementById('editGoalBtn');
const goalSetup = document.getElementById('goalSetup');
const goalNameInput = document.getElementById('goalNameInput');
const goalTargetInput = document.getElementById('goalTargetInput');
const saveGoalBtn = document.getElementById('saveGoalBtn');
const goalTitleText = document.getElementById('goalTitleText');
const goalPercentText = document.getElementById('goalPercentText');
const goalFill = document.getElementById('goalFill');
const goalSavedText = document.getElementById('goalSavedText');
const goalTargetText = document.getElementById('goalTargetText');
const goalDepositInput = document.getElementById('goalDepositInput');
const depositGoalBtn = document.getElementById('depositGoalBtn');

function populateCategoryDropdowns() {
    const list = currentType === 'expense' ? expenseCategories : incomeCategories;
    categorySelect.innerHTML = '';
    list.forEach(code => {
        const opt = document.createElement('option');
        opt.value = code;
        opt.textContent = t('cat_' + code);
        categorySelect.appendChild(opt);
    });
    const customOpt = document.createElement('option');
    customOpt.value = 'custom';
    customOpt.textContent = t('cat_custom');
    categorySelect.appendChild(customOpt);

    const prev = filterCategorySelect.value;
    filterCategorySelect.innerHTML = `<option value="all">${t('filter_all')}</option>`;
    const unique = new Set([...expenseCategories, ...incomeCategories, ...transactions.map(x => x.category)]);
    unique.forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat;
        opt.textContent = getCategoryLabel(cat);
        filterCategorySelect.appendChild(opt);
    });
    if ([...filterCategorySelect.options].some(o => o.value === prev)) filterCategorySelect.value = prev;
}

document.querySelectorAll('.type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentType = btn.dataset.type;
        customCategoryInput.style.display = 'none';
        populateCategoryDropdowns();
    });
});

function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : 'ru';
    localStorage.setItem('lang', currentLang);
    if (langSelect) langSelect.value = currentLang;
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
    });
    populateCategoryDropdowns();
    if (currentUser) {
        render();
        renderGoal();
        if (document.getElementById('stats')?.classList.contains('active')) updateStatsByPeriod();
    }
}
if (langSelect) langSelect.addEventListener('change', () => applyLanguage(langSelect.value));

if (currencySelect) {
    currencySelect.value = currentCurrency;
    currencySelect.addEventListener('change', () => {
        currentCurrency = currencySelect.value;
        localStorage.setItem('currency', currentCurrency);
        updatePlanPrices();
        if (currentUser) {
            render();
            renderGoal();
            if (document.getElementById('stats')?.classList.contains('active')) updateStatsByPeriod();
        }
    });
}

function checkAuth() {
    if (currentUser) {
        loginScreen.classList.add('hidden');
        app.classList.remove('hidden');
        currentUserEl.textContent = currentUser;
        loadUserData();
        populateCategoryDropdowns();
        render();
        renderGoal();
    } else {
        loginScreen.classList.remove('hidden');
        app.classList.add('hidden');
    }
}
loginBtn.addEventListener('click', () => {
    const name = usernameInput.value.trim();
    if (!name) return alert(t('alert_name'));
    currentUser = name;
    localStorage.setItem('currentUser', name);
    checkAuth();
});
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    currentUser = null;
    checkAuth();
});
usernameInput.addEventListener('keypress', e => { if (e.key === 'Enter') loginBtn.click(); });

function switchSection(sectionId) {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const link = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
    if (link) link.classList.add('active');
    document.getElementById(sectionId)?.classList.add('active');
    if (sectionId === 'stats') updateStatsByPeriod();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        switchSection(link.dataset.section);
    });
});

function applyTheme(theme) {
    document.body.className = '';
    if (theme !== 'fire') document.body.classList.add('theme-' + theme);
    localStorage.setItem('theme', theme);
    if (themeSelect) themeSelect.value = theme;
    if (document.getElementById('stats')?.classList.contains('active')) updateStatsByPeriod();
}
applyTheme(localStorage.getItem('theme') || 'fire');
if (themeSelect) themeSelect.addEventListener('change', () => applyTheme(themeSelect.value));

document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => btn.parentElement.classList.toggle('active'));
});

function getStorageKey() { return `expenses_${currentUser}`; }
function getGoalKey() { return `goal_${currentUser}`; }

function loadUserData() {
    const raw = JSON.parse(localStorage.getItem(getStorageKey())) || [];
    transactions = raw.map(item => ({ type: item.type || 'expense', ...item }));
    goalData = JSON.parse(localStorage.getItem(getGoalKey())) || { name: '', target: 100000, saved: 0 };
}
function saveUserData() { localStorage.setItem(getStorageKey(), JSON.stringify(transactions)); }
function saveGoalData() { localStorage.setItem(getGoalKey(), JSON.stringify(goalData)); }

function renderGoal() {
    const title = goalData.name || t('goal_default_name');
    const target = Math.max(1, Number(goalData.target) || 100000);
    const saved = Math.max(0, Number(goalData.saved) || 0);
    const pct = Math.min(100, Math.round((saved / target) * 100));
    if (goalTitleText) goalTitleText.textContent = title;
    if (goalPercentText) goalPercentText.textContent = pct + '%';
    if (goalFill) goalFill.style.width = pct + '%';
    if (goalSavedText) goalSavedText.textContent = formatMoney(saved);
    if (goalTargetText) goalTargetText.textContent = formatMoney(target);
}
if (editGoalBtn) editGoalBtn.addEventListener('click', () => {
    goalSetup.classList.toggle('hidden');
    goalNameInput.value = goalData.name || '';
    goalTargetInput.value = goalData.target || 100000;
});
if (saveGoalBtn) saveGoalBtn.addEventListener('click', () => {
    const target = parseFloat(goalTargetInput.value);
    if (!target || target <= 0) return alert(t('alert_amount'));
    goalData.name = goalNameInput.value.trim();
    goalData.target = target;
    saveGoalData();
    goalSetup.classList.add('hidden');
    renderGoal();
});
if (depositGoalBtn) depositGoalBtn.addEventListener('click', () => {
    const val = parseFloat(goalDepositInput.value);
    if (!val || val <= 0) return alert(t('alert_amount'));
    goalData.saved = (Number(goalData.saved) || 0) + val;
    goalDepositInput.value = '';
    saveGoalData();
    renderGoal();
});

function getFilteredExpenses() {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    return transactions.filter(e => {
        if (e.type === 'income') return false;
        if (currentPeriod === 'today') return e.date === todayStr;
        if (currentPeriod === 'week') {
            const weekAgo = new Date();
            weekAgo.setDate(now.getDate() - 7);
            return new Date(e.date) >= weekAgo;
        }
        if (currentPeriod === 'month') {
            const d = new Date(e.date);
            return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
        }
        if (currentPeriod === 'year') return new Date(e.date).getFullYear() === now.getFullYear();
        return true;
    });
}

function updatePeriodLabel() {
    if (!periodLabel) return;
    const now = new Date();
    const loc = t('locale');
    if (currentPeriod === 'today') periodLabel.textContent = now.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    else if (currentPeriod === 'week') periodLabel.textContent = t('period_week_label');
    else if (currentPeriod === 'month') periodLabel.textContent = now.toLocaleDateString(loc, { month: 'long', year: 'numeric' });
    else if (currentPeriod === 'year') periodLabel.textContent = now.getFullYear() + t('period_year_suffix');
    else periodLabel.textContent = t('period_all_label');
}

document.querySelectorAll('.period-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentPeriod = btn.dataset.period;
        updateStatsByPeriod();
    });
});

function updateStatsByPeriod() {
    updatePeriodLabel();
    const filtered = getFilteredExpenses();
    renderCategoryBars(filtered);
    updateChart(filtered);
    updateDailyChart(filtered);
}

if (dateInput) dateInput.valueAsDate = new Date();

function render() {
    if (!expensesList) return;
    const query = (searchInput?.value || '').trim().toLowerCase();
    const catFilter = filterCategorySelect?.value || 'all';
    const visible = transactions.filter(item => {
        const matchCat = catFilter === 'all' || item.category === catFilter;
        const catText = getCategoryLabel(item.category).toLowerCase();
        const comm = (item.comment || '').toLowerCase();
        const matchSearch = !query || catText.includes(query) || comm.includes(query);
        return matchCat && matchSearch;
    });
    if (opsBadge) opsBadge.textContent = visible.length;
    expensesList.innerHTML = '';
    if (visible.length === 0) {
        expensesList.innerHTML = `<p style="color:var(--text-secondary);text-align:center;padding:32px 0;">${t('empty_expenses')}</p>`;
    } else {
        [...visible].sort((a, b) => new Date(b.date) - new Date(a.date)).forEach(exp => {
            const idx = transactions.findIndex(e => e.id === exp.id);
            const isIncome = exp.type === 'income';
            const div = document.createElement('div');
            div.className = 'expense-item' + (isIncome ? ' is-income' : '');
            div.innerHTML = `
                <div>
                    <div class="expense-amount ${isIncome ? 'income-val' : ''}">${isIncome ? '+' : '−'} ${formatMoney(exp.amount)}</div>
                    <div class="expense-meta">${getCategoryLabel(exp.category)} • ${exp.date}${exp.comment ? ' • ' + exp.comment : ''}</div>
                </div>
                <button class="delete-btn" onclick="deleteExpense(${idx})">${t('delete_btn')}</button>`;
            expensesList.appendChild(div);
        });
    }
    const totalExp = transactions.filter(e => e.type !== 'income').reduce((s, e) => s + e.amount, 0);
    const totalInc = transactions.filter(e => e.type === 'income').reduce((s, e) => s + e.amount, 0);
    const balance = totalInc - totalExp;
    if (balanceAmountEl) balanceAmountEl.textContent = formatMoney(balance);
    if (totalSpentEl) totalSpentEl.textContent = formatMoney(totalExp);
    if (totalIncomeEl) totalIncomeEl.textContent = formatMoney(totalInc);
    if (heroBalanceMirror) heroBalanceMirror.textContent = formatMoney(balance);
    if (heroTotalMirror) heroTotalMirror.textContent = formatMoney(totalExp);
    const now = new Date();
    const monthTotal = transactions.filter(e => {
        if (e.type === 'income') return false;
        const d = new Date(e.date);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).reduce((s, e) => s + e.amount, 0);
    if (monthSpentEl) monthSpentEl.textContent = formatMoney(monthTotal);
}
if (searchInput) searchInput.addEventListener('input', render);
if (filterCategorySelect) filterCategorySelect.addEventListener('change', render);

function renderCategoryBars(list) {
    if (!categoryStats) return;
    const cats = {};
    list.forEach(e => {
        const label = getCategoryLabel(e.category);
        cats[label] = (cats[label] || 0) + e.amount;
    });
    categoryStats.innerHTML = '';
    const max = Object.values(cats).length ? Math.max(...Object.values(cats)) : 1;
    for (const cat in cats) {
        const pct = Math.round((cats[cat] / max) * 100);
        const div = document.createElement('div');
        div.className = 'category-row';
        div.innerHTML = `<div class="category-header"><span>${cat}</span><span>${formatMoney(cats[cat])}</span></div>
            <div class="category-bar"><div class="category-fill" style="width:${pct}%"></div></div>`;
        categoryStats.appendChild(div);
    }
    if (!Object.keys(cats).length) {
        categoryStats.innerHTML = `<p style="color:var(--text-secondary);">${t('no_data_period')}</p>`;
    }
}

function updateChart(list) {
    const canvas = document.getElementById('pieChart');
    if (!canvas || typeof Chart === 'undefined') {
        if (typeof Chart === 'undefined') setTimeout(() => updateChart(list), 400);
        return;
    }
    const cats = {};
    list.forEach(e => {
        const label = getCategoryLabel(e.category);
        cats[label] = (cats[label] || 0) + e.amount;
    });
    const labels = Object.keys(cats);
    const data = Object.values(cats);
    const isLight = document.body.classList.contains('theme-light');
    if (pieChart) { try { pieChart.destroy(); } catch(e) {} pieChart = null; }
    try {
        pieChart = new Chart(canvas, {
            type: 'doughnut',
            data: {
                labels: labels.length ? labels : [t('no_data_chart')],
                datasets: [{
                    data: data.length ? data : [1],
                    backgroundColor: ['#ff5a1f','#3b82f6','#10b981','#f59e0b','#8b5cf6','#ec4899'],
                    borderWidth: 2,
                    borderColor: isLight ? '#fff' : '#101014',
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '65%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: isLight ? '#0f172a' : '#e2e8f0', padding: 14, font: { size: 13 }, boxWidth: 12 }
                    }
                }
            }
        });
    } catch (err) { console.error(err); }
}

function updateDailyChart(list) {
    const canvas = document.getElementById('dailyChart');
    if (!canvas || typeof Chart === 'undefined') return;
    const byDate = {};
    list.forEach(e => { byDate[e.date] = (byDate[e.date] || 0) + e.amount; });
    const dates = Object.keys(byDate).sort();
    const values = dates.map(d => byDate[d]);
    const isLight = document.body.classList.contains('theme-light');
    const grid = isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.08)';
    const text = isLight ? '#64748b' : '#94a3b8';
    if (dailyChart) { try { dailyChart.destroy(); } catch(e) {} dailyChart = null; }
    dailyChart = new Chart(canvas, {
        type: 'line',
        data: {
            labels: dates.length ? dates : [t('no_data_chart')],
            datasets: [{
                data: values.length ? values : [0],
                borderColor: '#ff5a1f',
                backgroundColor: 'rgba(255,90,31,0.18)',
                borderWidth: 3,
                pointBackgroundColor: '#ff8a3d',
                pointRadius: 4,
                fill: true,
                tension: 0.35
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { ticks: { color: text }, grid: { color: grid } },
                y: { beginAtZero: true, ticks: { color: text }, grid: { color: grid } }
            }
        }
    });
}

function addTransaction() {
    const amount = parseFloat(amountInput.value);
    if (!amount || amount <= 0) return alert(t('alert_amount'));
    if (!dateInput.value) return alert(t('alert_date'));
    let category = categorySelect.value;
    if (category === 'custom') {
        category = customCategoryInput.value.trim();
        if (!category) return alert(t('alert_custom_cat'));
    }
    transactions.push({
        id: Date.now(),
        type: currentType,
        amount,
        category,
        date: dateInput.value,
        comment: commentInput.value.trim()
    });
    saveUserData();
    populateCategoryDropdowns();
    amountInput.value = '';
    commentInput.value = '';
    customCategoryInput.value = '';
    customCategoryInput.style.display = 'none';
    dateInput.valueAsDate = new Date();
    render();
}

function deleteExpense(index) {
    if (confirm(t('confirm_delete'))) {
        transactions.splice(index, 1);
        saveUserData();
        populateCategoryDropdowns();
        render();
    }
}

if (categorySelect) categorySelect.addEventListener('change', () => {
    if (categorySelect.value === 'custom') {
        customCategoryInput.style.display = 'block';
        customCategoryInput.focus();
    } else {
        customCategoryInput.style.display = 'none';
        customCategoryInput.value = '';
    }
});
if (addBtn) addBtn.addEventListener('click', addTransaction);



// ===== Тарифы и промокоды =====
const planModal = document.getElementById('planModal');
const planBadgeBtn = document.getElementById('planBadgeBtn');
const closePlanModal = document.getElementById('closePlanModal');
const applyPromoBtn = document.getElementById('applyPromoBtn');
const promoInput = document.getElementById('promoInput');
const promoMessage = document.getElementById('promoMessage');
const exportCsvBtn = document.getElementById('exportCsvBtn');
const oracleCard = document.getElementById('oracleCard');
const oracleBtn = document.getElementById('oracleBtn');
const oracleText = document.getElementById('oracleText');


function updatePlanPrices() {
    const rates = { '₽': 1, '$': 1/90, '€': 1/98 };
    const rate = rates[currentCurrency] || 1;
    document.querySelectorAll('.plan-price-val').forEach(el => {
        const rub = parseFloat(el.dataset.rub) || 0;
        const converted = Math.round(rub * rate);
        el.textContent = new Intl.NumberFormat(t('locale')).format(converted);
    });
    document.querySelectorAll('.curr-sym').forEach(el => {
        el.textContent = currentCurrency;
    });
}

function applyPlan(plan) {
    userPlan = plan;
    localStorage.setItem('userPlan', plan);
    if (planBadgeBtn) {
        planBadgeBtn.textContent = plan === 'vip' ? '👑 VIP' : plan === 'comfort' ? '⚡ COMFORT' : 'FREE';
        planBadgeBtn.className = 'plan-badge-btn ' + (plan === 'free' ? '' : plan);
    }
    document.querySelectorAll('.btn-comfort-only').forEach(el => {
        el.classList.toggle('hidden', !(plan === 'comfort' || plan === 'vip'));
    });
    document.querySelectorAll('.btn-vip-only').forEach(el => {
        el.classList.toggle('hidden', plan !== 'vip');
    });
    renderAchievements();
}

if (planBadgeBtn) planBadgeBtn.addEventListener('click', () => planModal?.classList.remove('hidden'));
if (closePlanModal) closePlanModal.addEventListener('click', () => planModal?.classList.add('hidden'));
planModal?.addEventListener('click', e => { if (e.target === planModal) planModal.classList.add('hidden'); });

document.querySelectorAll('.select-plan-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const plan = btn.dataset.plan;
        if (plan === 'free') {
            applyPlan('free');
            planModal.classList.add('hidden');
            return;
        }
        if (promoMessage) {
            promoMessage.className = 'promo-msg err';
            promoMessage.textContent = 'Введите промокод ниже, чтобы активировать ' + plan.toUpperCase();
        }
    });
});

if (applyPromoBtn) applyPromoBtn.addEventListener('click', () => {
    const code = (promoInput?.value || '').trim().toLowerCase();
    if (code === 'comfort') {
        applyPlan('comfort');
        if (promoMessage) { promoMessage.className = 'promo-msg ok'; promoMessage.textContent = 'Тариф COMFORT активирован!'; }
        setTimeout(() => planModal?.classList.add('hidden'), 800);
    } else if (code === 'admin' || code === 'vip') {
        applyPlan('vip');
        if (promoMessage) { promoMessage.className = 'promo-msg ok'; promoMessage.textContent = '👑 VIP активирован!'; }
        setTimeout(() => planModal?.classList.add('hidden'), 800);
    } else {
        if (promoMessage) { promoMessage.className = 'promo-msg err'; promoMessage.textContent = 'Неверный промокод'; }
    }
});

// ===== Экспорт CSV =====
if (exportCsvBtn) exportCsvBtn.addEventListener('click', () => {
    if (userPlan !== 'comfort' && userPlan !== 'vip') {
        alert('Экспорт доступен на тарифе COMFORT или VIP');
        planModal?.classList.remove('hidden');
        return;
    }
    const header = ['Тип', 'Сумма', 'Валюта', 'Категория', 'Дата', 'Комментарий'];
    const lines = [header.join(';')];
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    sorted.forEach(t => {
        const type = t.type === 'income' ? 'Доход' : 'Расход';
        const cat = getCategoryLabel(t.category).replace(/;/g, ',');
        const comment = (t.comment || '').replace(/;/g, ',').replace(/\n/g, ' ');
        lines.push([type, t.amount, currentCurrency, cat, t.date, comment].join(';'));
    });
    const csv = '\ufeff' + lines.join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'financetrack_' + (currentUser || 'export') + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// ===== ИИ-Оракул =====
if (oracleBtn) oracleBtn.addEventListener('click', () => {
    const totalExp = transactions.filter(e => e.type !== 'income').reduce((s, e) => s + e.amount, 0);
    const totalInc = transactions.filter(e => e.type === 'income').reduce((s, e) => s + e.amount, 0);
    const foodExp = transactions.filter(e => e.type !== 'income' && e.category === 'food').reduce((s, e) => s + e.amount, 0);
    let verdict = '';
    if (!transactions.length) {
        verdict = '🔮 Кошелёк пока пуст. Добавьте операции — и звёзды заговорят!';
    } else if (totalExp > 0 && foodExp / totalExp > 0.45) {
        verdict = `🍔 ${Math.round(foodExp / totalExp * 100)}% трат уходит на еду. Вы тайный спонсор кафе.`;
    } else if (totalInc > totalExp * 1.3) {
        verdict = '👑 Отличный баланс! Скрудж Макдак уже завидует.';
    } else if (totalExp > totalInc) {
        verdict = '⚠️ Расходы обгоняют доходы. Включите режим экономии.';
    } else {
        verdict = '⚡ Стабильный поток. Продолжайте копить — цель близко!';
    }
    if (oracleText) oracleText.textContent = verdict;
});

// ===== Ачивки =====
function renderAchievements() {
    // removed
}


// Показывать модалку тарифов при первом входе
const _origCheckAuth = checkAuth;
checkAuth = function(justLoggedIn) {
    _origCheckAuth();
    applyPlan(userPlan);
    renderAchievements();
    if (justLoggedIn && planModal) planModal.classList.remove('hidden');
};

// Перехват login чтобы передать justLoggedIn
loginBtn.addEventListener('click', () => {
    // already bound earlier; we patch after
}, { once: true });

// Patch login click more carefully
const loginHandler = () => {
    const name = usernameInput.value.trim();
    if (!name) return;
    // existing handler already sets user; we just open modal after short delay
    setTimeout(() => {
        if (currentUser && planModal && !localStorage.getItem('planModalSeen_' + currentUser)) {
            planModal.classList.remove('hidden');
            localStorage.setItem('planModalSeen_' + currentUser, '1');
        }
        applyPlan(userPlan);
        renderAchievements();
    }, 100);
};
loginBtn.addEventListener('click', loginHandler);

// call achievements on about tab
const _origSwitch = switchSection;
switchSection = function(id) {
    _origSwitch(id);
    if (id === 'about') renderAchievements();
};

// Initial
applyPlan(userPlan);

applyLanguage(currentLang);
checkAuth();
applyPlan(userPlan);
updatePlanPrices();
renderAchievements();