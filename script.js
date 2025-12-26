// Данные предложений по категориям
const offerings = {
    1: [
        {
            id: 1,
            name: 'Предложение 1-1',
            description: 'Краткое описание первого предложения',
            price: '999 руб',
            details: 'Подробное описание предложения 1-1. Здесь вы можете рассказать о всех преимуществах, особенностях и деталях этого предложения.'
        },
        {
            id: 2,
            name: 'Предложение 1-2',
            description: 'Краткое описание второго предложения',
            price: '1499 руб',
            details: 'Подробное описание предложения 1-2. Рассказ о качестве, преимуществах и уникальных особенностях.'
        },
        {
            id: 3,
            name: 'Предложение 1-3',
            description: 'Краткое описание третьего предложения',
            price: '2499 руб',
            details: 'Подробное описание предложения 1-3. Информация о специальных условиях и особенностях.'
        }
    ],
    2: [
        {
            id: 4,
            name: 'Предложение 2-1',
            description: 'Краткое описание предложения',
            price: '799 руб',
            details: 'Полная информация о предложении 2-1.'
        },
        {
            id: 5,
            name: 'Предложение 2-2',
            description: 'Краткое описание предложения',
            price: '1999 руб',
            details: 'Полная информация о предложении 2-2.'
        }
    ],
    3: [
        {
            id: 6,
            name: 'Предложение 3-1',
            description: 'Краткое описание предложения',
            price: '1299 руб',
            details: 'Полная информация о предложении 3-1.'
        },
        {
            id: 7,
            name: 'Предложение 3-2',
            description: 'Краткое описание предложения',
            price: '1799 руб',
            details: 'Полная информация о предложении 3-2.'
        }
    ],
    4: [
        {
            id: 8,
            name: 'Предложение 4-1',
            description: 'Краткое описание предложения',
            price: '899 руб',
            details: 'Полная информация о предложении 4-1.'
        },
        {
            id: 9,
            name: 'Предложение 4-2',
            description: 'Краткое описание предложения',
            price: '2199 руб',
            details: 'Полная информация о предложении 4-2.'
        }
    ]
};

let currentCategory = '1';

// Инициализация приложения
document.addEventListener('DOMContentLoaded', function() {
    // Инициализируем Telegram Web App
    if (window.Telegram && window.Telegram.WebApp) {
        const tg = window.Telegram.WebApp;
        tg.expand(); // Разворачиваем приложение на весь экран
        tg.ready(); // Сообщаем Telegram, что приложение готово
    }

    renderOfferings('1');
    setupEventListeners();
});

// Отрисовка предложений
function renderOfferings(categoryId) {
    currentCategory = categoryId;
    const container = document.getElementById('offerings');
    const items = offerings[categoryId] || [];

    container.innerHTML = items.map(item => 
        <div class="offering-card" onclick="showDetails(${item.id})">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="price">${item.price}</div>
            <button class="btn-details" onclick="event.stopPropagation(); showDetails(${item.id})">
                Подробнее
            </button>
        </div>
    ).join('');
}

// Показать полную информацию в модале
function showDetails(offerId) {
    // Ищем предложение во всех категориях
    let offering = null;
    for (const categoryId in offerings) {
        offering = offerings[categoryId].find(o => o.id === offerId);
        if (offering) break;
    }

    if (!offering) return;

    const modalBody = document.getElementById('modalBody');

modalBody.innerHTML = 
        <h2>${offering.name}</h2>
        <p><strong>Цена:</strong> ${offering.price}</p>
        <p><strong>Описание:</strong></p>
        <p>${offering.details}</p>
        <button class="btn-all-offers" onclick="closeModal()">
            Закрыть
        </button>
    ;

    document.getElementById('detailModal').classList.add('show');
}

// Закрыть модальное окно
function closeModal() {
    document.getElementById('detailModal').classList.remove('show');
}

// Обработчики событий
function setupEventListeners() {
    // Кнопки категорий
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            renderOfferings(this.dataset.category);
        });
    });

    // Кнопка "Все предложения"
    document.getElementById('allOffersBtn').addEventListener('click', function() {
        let allOfferingsHtml = '<h2>Все предложения</h2>';
        for (const categoryId in offerings) {
            allOfferingsHtml += <h3>Категория ${categoryId}</h3>;
            offerings[categoryId].forEach(offer => {
                allOfferingsHtml += 
                    <div style="margin-bottom: 12px; padding: 12px; background: var(--color-light-gray); border-radius: 6px;">
                        <strong>${offer.name}</strong> - ${offer.price}<br>
                        <small>${offer.description}</small>
                    </div>
                ;
            });
        }
        allOfferingsHtml += <button class="btn-all-offers" onclick="closeModal()" style="margin-top: 20px;">
            Закрыть
        </button>;

        document.getElementById('modalBody').innerHTML = allOfferingsHtml;
        document.getElementById('detailModal').classList.add('show');
    });

    // Закрытие модала по клику на X
    document.querySelector('.close').addEventListener('click', closeModal);

    // Закрытие модала по клику вне него
    document.getElementById('detailModal').addEventListener('click', function(event) {
        if (event.target === this) {
            closeModal();
        }
    });
}