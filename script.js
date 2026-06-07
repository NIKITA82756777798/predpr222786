function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function showDoc(docId) {
    const modal = document.getElementById('docModal');
    const title = document.getElementById('modalTitle');
    const text = document.getElementById('modalText');

    let docTitle = '';
    let docText = '';

    switch (docId) {
        case 'doc1':
            docTitle = 'Протокол "Аврора"';
            docText = 'Эксперимент по синхронизации сознания с Коллективом 2.0. Результаты: частичная потеря памяти у испытуемых. Статус: ЗАСЕКРЕЧЕНО.';
            break;
        case 'doc2':
            docTitle = 'Доклад: Состояние Полимера';
            docText = 'Уровень полимера в реакторе стабилен (87%). Риск кристаллизации снижен. Требуется регулярный мониторинг. Статус: АКТИВНО.';
            break;
        case 'doc3':
            docTitle = 'Журнал: Инцидент 3826-B';
            docText = 'Нарушение периметра сектором Б. ВОВ-А6 вышел из-под контроля. Эвакуация персонала. Статус: КРИТИЧЕСКИЙ.';
            break;
    }

    title.textContent = docTitle;
    text.textContent = docText;
    modal.style.display = 'flex';
}

function closeDoc() {
    document.getElementById('docModal').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', () => {
    const logWall = document.getElementById('log-wall');
    if (logWall) {
        const logs = [
            'SYSTEM_INIT...', 'LOADING CORE DATA...', 'CONNECTING TO COLLECTIVE 2.0...',
            'ERROR 404: FILE NOT FOUND', 'WARNING: HIGH POLYMER LEVEL',
            'ALERT: UNAUTHORIZED ACCESS DETECTED', 'SYNCING ARCHIVE...',
            'DATA RECOVERY: 78% COMPLETE', 'SECURITY PROTOCOL ENGAGED',
            'CONNECTION LOST... RETRYING...'
        ];
        for (let i = 0; i < 50; i++) {
            const line = document.createElement('div');
            line.className = 'log-line';
            line.textContent = logs[Math.floor(Math.random() * logs.length)];
            logWall.appendChild(line);
        }
    }

    const sysMsg = document.getElementById('sys-msg');
    if (sysMsg) {
        const messages = ['SYSTEM READY...', 'ONLINE', 'STANDBY MODE', 'AWAITING COMMANDS'];
        let msgIndex = 0;
        setInterval(() => {
            msgIndex = (msgIndex + 1) % messages.length;
            sysMsg.textContent = messages[msgIndex];
        }, 3000);
    }

    const reactorStatus = document.getElementById('reactor-status');
    if (reactorStatus) {
        const statusOptions = ['СТАБИЛЬНО', 'НЕСТАБИЛЬНО', 'КРИТИЧЕСКИЙ УРОВЕНЬ'];
        setInterval(() => {
            reactorStatus.textContent = statusOptions[Math.floor(Math.random() * statusOptions.length)];
            if (reactorStatus.textContent === 'КРИТИЧЕСКИЙ УРОВЕНЬ') {
                reactorStatus.style.color = 'var(--red)';
            } else if (reactorStatus.textContent === 'НЕСТАБИЛЬНО') {
                reactorStatus.style.color = 'var(--yellow)';
            } else {
                reactorStatus.style.color = 'var(--green)';
            }
        }, 5000);
    }

    // --- ТАЙМЕР ОБРАТНОГО ОТСЧЕТА (до 00:00) ---
    const countdownEl = document.getElementById('countdown-timer');
    if (countdownEl) {
        let timeLeft = 60 * 5; // 5 минут
        const updateTimer = () => {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            countdownEl.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

            if (timeLeft <= 0) {
                countdownEl.textContent = '00:00';
                countdownEl.style.color = 'var(--red)';
                return;
            }
            timeLeft--;
        };
        updateTimer();
        setInterval(updateTimer, 1000);
    }

    // --- ГЕНЕРАЦИЯ 25 ФАКТОВ ---
    const factsContainer = document.querySelector('.facts-grid');
    if (factsContainer) {
        const factList = [
            'Предприятие 3826 основано в 1955 году.',
            'Главный реактор питается энергией полимера.',
            'Система "Коллектив 2.0" управляет всеми роботами.',
            'На объекте работает более 2000 сотрудников.',
            'Секретные архивы занимают 3 подземных этажа.',
            'Роботы ВОВ серии А способны поднимать 5 тонн.',
            'Полимер нестабилен при температуре выше 120°C.',
            'Связь с Москвой осуществляется через квантовый канал.',
            'В столовой подают борщ по спецрецепту.',
            'Охрана объекта — элитные отряды НКВД.',
            'Архивные документы хранятся в свинцовых контейнерах.',
            'Энергопотребление объекта равно небольшому городу.',
            'Первый прототип робота собран в 1949 году.',
            'Лаборатория "Х" изучает аномальные свойства материи.',
            'Все сотрудники подписывают договор о неразглашении.',
            'Система вентиляции имеет 12 уровней фильтрации.',
            'Лифты спускаются на глубину 300 метров.',
            'Камеры наблюдения работают в инфракрасном спектре.',
            'Питание подается от резервных дизель-генераторов.',
            'Научные отчеты пишутся на русском и английском.',
            'Объект имеет собственный метеорадар.',
            'Вход в реакторный зал разрешен только в спецкостюмах.',
            'Библиотека содержит 50 000 томов.',
            'Сигнал тревоги транслируется на всех частотах.',
            'Территория охраняется автоматическими турелями.'
        ];

        factList.forEach(text => {
            const div = document.createElement('div');
            div.className = 'fact-item';
            div.textContent = text;
            factsContainer.appendChild(div);
        });
    }

    // --- АНИМАЦИЯ ФЛАГА (ПУЛЬСАЦИЯ) ---
    const flag = document.querySelector('.ussr-flag');
    if (flag) {
        let pulse = true;
        const animateFlag = () => {
            pulse = !pulse;
            if (pulse) {
                flag.style.boxShadow = 'inset 0 0 20px rgba(255,0,0,0.8)';
                flag.style.filter = 'brightness(1.1)';
            } else {
                flag.style.boxShadow = 'inset 0 0 10px rgba(0,0,0,0.5)';
                flag.style.filter = 'brightness(1)';
            }
        };
        setInterval(animateFlag, 800);
    }
});
