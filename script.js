let currentUser = localStorage.getItem('currentUser');
let expenses = [];
let pieChart = null;
let currentPeriod = 'today';

const loginScreen = document.getElementById('loginScreen');
const app = document.getElementById('app');
const usernameInput = document.getElementById('usernameInput');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const currentUserEl = document.getElementById('currentUser');
const themeSelect = document.getElementById('themeSelect');

const amountInput = document.getElementById('amount');
const categorySelect = document.getElementById('category');
const customCategoryInput = document.getElementById('customCategory');
const dateInput = document.getElementById('date');
const commentInput = document.getElementById('comment');
const addBtn = document.getElementById('addBtn');
const expensesList = document.getElementById('expensesList');

const totalSpentEl = document.getElementById('totalSpent');
const monthSpentEl = document.getElementById('monthSpent');
const expensesCountEl = document.getElementById('expensesCount');
const categoryStats = document.getElementById('categoryStats');
const periodLabel = document.getElementById('periodLabel');

function checkAuth() {
    if (currentUser) {
        loginScreen.classList.add('hidden');
        app.classList.remove('hidden');
        currentUserEl.textContent = currentUser;
        loadUserData();
        render();
    } else {
        loginScreen.classList.remove('hidden');
        app.classList.add('hidden');
    }
}

loginBtn.addEventListener('click', () => {
    const name = usernameInput.value.trim();
    if (!name) return alert('Введите имя');
    currentUser = name;
    localStorage.setItem('currentUser', name);
    checkAuth();
});

logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    currentUser = null;
    checkAuth();
});

usernameInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') loginBtn.click();
});

// Навигация
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const sectionId = link.dataset.section;

        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

        link.classList.add('active');
        document.getElementById(sectionId).classList.add('active');

        if (sectionId === 'stats') {
            updateStatsByPeriod();
        }
    });
});

// Темы
function applyTheme(theme) {
    document.body.className = '';
    if (theme !== 'light') {
        document.body.classList.add('theme-' + theme);
    }
    localStorage.setItem('theme', theme);
    themeSelect.value = theme;
}

const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

themeSelect.addEventListener('change', () => {
    applyTheme(themeSelect.value);
});

// Данные
function getStorageKey() {
    return `expenses_${currentUser}`;
}

function loadUserData() {
    expenses = JSON.parse(localStorage.getItem(getStorageKey())) || [];
}

function saveUserData() {
    localStorage.setItem(getStorageKey(), JSON.stringify(expenses));
}

// Периоды
function getFilteredExpenses() {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];

    return expenses.filter(e => {
        if (currentPeriod === 'today') {
            return e.date === todayStr;
        }
        if (currentPeriod === 'week') {
            const weekAgo = new Date();
            weekAgo.setDate(now.getDate() - 7);
            return new Date(e.date) >= weekAgo;
        }
        if (currentPeriod === 'month') {
            const d = new Date(e.date);
            return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
        }
        if (currentPeriod === 'year') {
            return new Date(e.date).getFullYear() === now.getFullYear();
        }
        return true;
    });
}

function updatePeriodLabel() {
    const now = new Date();
    if (currentPeriod === 'today') {
        periodLabel.textContent = now.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    } else if (currentPeriod === 'week') {
        periodLabel.textContent = 'Последние 7 дней';
    } else if (currentPeriod === 'month') {
        periodLabel.textContent = now.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' });
    } else if (currentPeriod === 'year') {
        periodLabel.textContent = now.getFullYear() + ' год';
    } else {
        periodLabel.textContent = 'За всё время';
    }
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
}

// Основные функции
dateInput.valueAsDate = new Date();

function formatMoney(num) {
    return new Intl.NumberFormat('ru-RU').format(num) + ' ₽';
}

function render() {
    expensesList.innerHTML = '';
    if (expenses.length === 0) {
        expensesList.innerHTML = '<p style="color: var(--text-secondary); text-align:center;">Пока нет расходов</p>';
    } else {
        const sorted = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));
        sorted.forEach(exp => {
            const realIndex = expenses.findIndex(e => e.id === exp.id);
            const div = document.createElement('div');
            div.className = 'expense-item';
            div.innerHTML = `
                <div>
                    <div class="expense-amount">${formatMoney(exp.amount)}</div>
                    <div class="expense-meta">${exp.category} • ${exp.date}${exp.comment ? ' • ' + exp.comment : ''}</div>
                </div>
                <button class="delete-btn" onclick="deleteExpense(${realIndex})">Удалить</button>
            `;
            expensesList.appendChild(div);
        });
    }

    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    totalSpentEl.textContent = formatMoney(total);
    expensesCountEl.textContent = expenses.length;

    const now = new Date();
    const monthTotal = expenses.filter(e => {
        const d = new Date(e.date);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).reduce((sum, e) => sum + e.amount, 0);
    monthSpentEl.textContent = formatMoney(monthTotal);
}

function renderCategoryBars(list) {
    const categories = {};
    list.forEach(e => {
        categories[e.category] = (categories[e.category] || 0) + e.amount;
    });

    categoryStats.innerHTML = '';
    const values = Object.values(categories);
    const max = values.length ? Math.max(...values) : 1;

    for (let cat in categories) {
        const percent = Math.round((categories[cat] / max) * 100);
        const div = document.createElement('div');
        div.className = 'category-row';
        div.innerHTML = `
            <div class="category-header">
                <span>${cat}</span>
                <span>${formatMoney(categories[cat])}</span>
            </div>
            <div class="category-bar">
                <div class="category-fill" style="width: ${percent}%"></div>
            </div>
        `;
        categoryStats.appendChild(div);
    }

    if (Object.keys(categories).length === 0) {
        categoryStats.innerHTML = '<p style="color: var(--text-secondary);">Нет данных за выбран период</p>';
    }
}

function updateChart(list) {
    const categories = {};
    list.forEach(e => {
        categories[e.category] = (categories[e.category] || 0) + e.amount;
    });

    const labels = Object.keys(categories);
    const data = Object.values(categories);
    const ctx = document.getElementById('pieChart').getContext('2d');

    if (pieChart) pieChart.destroy();

    pieChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels.length ? labels : ['Нет данных'],
            datasets: [{
                data: data.length ? data : [1],
                backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'],
                borderWidth: 0
            }]
        },
        options: {
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function addExpense() {
    const amount = parseFloat(amountInput.value);
    if (!amount || amount <= 0) {
        alert('Введите корректную сумму');
        return;
    }
    if (!dateInput.value) {
        alert('Выберите дату');
        return;
    }

    let category = categorySelect.value;

    if (category === 'custom') {
        category = customCategoryInput.value.trim();
        if (!category) {
            alert('Напишите название своей категории');
            return;
        }
    }

    expenses.push({
        id: Date.now(),
        amount: amount,
        category: category,
        date: dateInput.value,
        comment: commentInput.value.trim()
    });

    saveUserData();

    amountInput.value = '';
    commentInput.value = '';
    customCategoryInput.value = '';
    customCategoryInput.style.display = 'none';
    categorySelect.value = 'Еда';
    dateInput.valueAsDate = new Date();

    render();
}

function deleteExpense(index) {
    if (confirm('Удалить этот расход?')) {
        expenses.splice(index, 1);
        saveUserData();
        render();
    }
}

// Показываем поле своей категории
categorySelect.addEventListener('change', () => {
    if (categorySelect.value === 'custom') {
        customCategoryInput.style.display = 'block';
        customCategoryInput.focus();
    } else {
        customCategoryInput.style.display = 'none';
        customCategoryInput.value = '';
    }
});

addBtn.addEventListener('click', addExpense);
checkAuth();