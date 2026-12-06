// ==================== БАГИ ====================
const overlay = document.getElementById('modalOverlay');
const openBtn = document.getElementById('openBugs');
const closeBtn = document.getElementById('closeBugs');
const form = document.getElementById('bugForm');
const list = document.getElementById('bugsList');
const clearBtn = document.getElementById('clearBugs');

// Открыть окно багов
openBtn.addEventListener('click', () => {
    overlay.classList.add('open');
    showBugs();
});

// Закрыть крестиком или кликом по тёмному фону
closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
});

// Отправка бага
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nick = document.getElementById('nick').value.trim();
    const text = document.getElementById('bugText').value.trim();
    if (!nick || !text) return;

    const bugs = JSON.parse(localStorage.getItem('hellrp_bugs') || '[]');
    bugs.push({
        nick: nick,
        text: text,
        date: new Date().toLocaleString('ru-RU')
    });

    localStorage.setItem('hellrp_bugs', JSON.stringify(bugs));
    form.reset();
    showBugs();
});

// Показ списка багов
function showBugs() {
    const bugs = JSON.parse(localStorage.getItem('hellrp_bugs') || '[]');

    if (bugs.length === 0) {
        list.innerHTML = '<p>Пока багов нет 🎉</p>';
        return;
    }

    list.innerHTML = bugs.map(b => `
        <div class="bug-item">
            <b>${b.nick}:</b> ${b.text}
            <div class="date">${b.date}</div>
        </div>
    `).join('');
}

// Очистить баги
clearBtn.addEventListener('click', () => {
    if (confirm('Удалить все баги?')) {
        localStorage.removeItem('hellrp_bugs');
        showBugs();
    }
});

// ==================== ПОДДЕРЖКА ====================
const supportOverlay = document.getElementById('supportOverlay');
const openSupportBtn = document.getElementById('openSupport');
const closeSupportBtn = document.getElementById('closeSupport');
const supportForm = document.getElementById('supportForm');
const supportList = document.getElementById('supportList');
const clearSupportBtn = document.getElementById('clearSupport');

// Открыть окно поддержки
openSupportBtn.addEventListener('click', () => {
    supportOverlay.classList.add('open');
    showSupport();
});

// Закрыть крестиком или кликом по тёмному фону
closeSupportBtn.addEventListener('click', () => supportOverlay.classList.remove('open'));
supportOverlay.addEventListener('click', (e) => {
    if (e.target === supportOverlay) supportOverlay.classList.remove('open');
});

// Отправка обращения
supportForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nick = document.getElementById('supNick').value.trim();
    const topic = document.getElementById('supTopic').value;
    const text = document.getElementById('supText').value.trim();
    if (!nick || !text) return;

    const tickets = JSON.parse(localStorage.getItem('hellrp_support') || '[]');
    tickets.push({
        nick: nick,
        topic: topic,
        text: text,
        date: new Date().toLocaleString('ru-RU')
    });

    localStorage.setItem('hellrp_support', JSON.stringify(tickets));
    supportForm.reset();
    showSupport();
});

// Показ списка обращений
function showSupport() {
    const tickets = JSON.parse(localStorage.getItem('hellrp_support') || '[]');

    if (tickets.length === 0) {
        supportList.innerHTML = '<p>Обращений пока нет.</p>';
        return;
    }

    supportList.innerHTML = tickets.map(t => `
        <div class="bug-item">
            <b>${t.nick}</b> — ${t.topic}
            <div>${t.text}</div>
            <div class="date">${t.date}</div>
        </div>
    `).join('');
}

// Очистить обращения
clearSupportBtn.addEventListener('click', () => {
    if (confirm('Удалить все обращения?')) {
        localStorage.removeItem('hellrp_support');
        showSupport();
    }
});
