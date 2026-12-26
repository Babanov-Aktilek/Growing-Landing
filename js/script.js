// Лабораторная №9
const developer = {
    name : 'Актилек',
    position : 'Java-script разработчик',
    age : 17,                              
    projectCount : 7,
    monthsLearning : 2,
    isAvailable : true,
}
developer.contacts = {                
    email : 'aktilekscript.dev',            
    phone : '0 501 28-62-82',
    city : 'Бишкек',
}
developer['position'] = 'Javascript Developer';
developer['projectCount'] += 1;
developer['monthsLearning'] += 2;
developer.status = 'Учусь и работаю';
developer.contacts['telegram'] = '@student.nemo';

developer.middleName;
developer.contacts['telegram'] = null;
developer.tempNote = 'delete';
delete developer.tempNote;

let text;
document.querySelector('.hero-kicker').textContent = `Привет! Я ${developer.name} 👋`;
document.querySelector('.hero-position').textContent = developer.position;
document.querySelector('.my-city').textContent =`Город: ${developer.contacts.city}.`;
document.querySelector('.my-email').textContent = `Email: ${developer.contacts.email}.`;
if (developer.isAvailable === true) {
    text = `Открыт к новым проектам`;
} else {
    text = 'Доступ к проектам закрыт';
}
document.querySelector('.my-isavailable').textContent = text;
document.querySelector('.my-isavailable').textContent = 'Открыт к новым проектам';
document.querySelector('#stat-projects').textContent = developer.projectCount;
document.querySelector('#stat-experience').textContent = developer.monthsLearning;  

developer.skills = ['HTML', 'CSS', 'JavaScript', 'Git', 'Figma'];
let secondskill = developer.skills[2];
developer.skills[2] = 'TypeScript';
document.querySelector('#stat-skills').textContent = developer.skills.length;

developer.skills.push('React');
document.querySelector('#stat-skills').textContent = developer.skills.length;

const removedSkill = developer.skills.pop();
document.querySelector('#stat-skills').textContent = developer.skills.length;

const skillslist = document.querySelector('.pill-row');
for (let i = 0; i < developer.skills.length; i++) {
    const skill = document.createElement('span');
    skill.textContent = developer.skills[i];
    skillslist.appendChild(skill);
}

developer.services = [
    {
        icon:'◈',
        title:'Лендинги',
        description: 'Современные одностраничные сайты с понятной структурой.'
    },
    {
        icon:'▦', 
        title:'Адаптивная вёрстка', 
        description: 'Аккуратные интерфейсы для телефона, планшета и компьютера.'
    },
    {
        icon:'⌘', 
        title:'Интерактивность', 
        description: 'Кнопки, формы и динамические элементы — скоро на JavaScript.'
    },
]
developer.services.push({
        icon:'⚙',
        title:'Веб-приложения', 
        description: 'Разработка интерактивных веб-приложений.'
    })

const serviceslist = document.querySelector('#services-list');
for (let i = 0; i < developer.services.length; i++) {
    const card = document.createElement('article');
    card.classList.add('service-card');
    const icon = document.createElement('span');
    icon.classList.add('service-icon');
    icon.textContent = developer.services[i].icon;
    const number = document.createElement('span');
    number.classList.add('card-number');
    number.textContent = String(i + 1).padStart(2, '0');
    const title = document.createElement('h3');
    title.textContent = developer.services[i].title;
    const description = document.createElement('p');
    description.textContent = developer.services[i].description;
    const arrow = document.createElement('p');
    arrow.classList.add('card-arrow');
    arrow.textContent = '↗';
    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(arrow);
    serviceslist.appendChild(card);
}


// Лабораторная №10
function SayHello() {
    console.log('Привет, Growing Landing!');
}
// SayHello();
// SayHello();
function greet(name) {
    console.log(`Привет, ${name}!`);
}
// console.log('\n');
// greet('Айбек');
// greet('Алина');
function CalculateTotal(price, quantity) {
    const total = price * quantity;
    return total;
}
// console.log('\n');
// console.log(CalculateTotal(500, 3));
function CalculateDiscount(price, persent) {
    const total = price - price * persent / 100;
    return total;
}
const finalPrice = CalculateDiscount(1000, 15);
// console.log('\n');
// console.log(finalPrice);
function printNumber() {
    console.log(10);
}
function returnNumber() {
    return 10;
}
// const a = printNumber();
// const b = returnNumber();
// console.log('\n');
// console.log(a);
// console.log(b);
function getDeveloperinfo() {
    const info = `Меня зовут ${developer.name}. Я веб-разработчик!`;
    return info;
}
// console.log('\n');
// console.log(getDeveloperinfo());
// console.log(info);
const getProjectCount = function() {
    return developer.projectCount;
}
// console.log('\n');
// console.log(getProjectCount());
const getExperience = () => developer.monthsLearning;
// console.log('\n');
// console.log(getExperience());
function Declaration() {
    return 'JavaScript';
}
const Expression = function() {
    return 'JavaScript';
}
const Arrawfun = () => 'JavaScript';
// console.log('\n');
// console.log(Declaration());
// console.log(Expression());
// console.log(Arrawfun());
function Showskill(skills) {
    for (let i = 0; i < skills.length; i++){
        console.log(skills[i]);
    }
}
// console.log('\n');
// Showskill(developer.skills);
function createSkillTag(skill) {
    const skilltag = document.createElement('span');
    skilltag.textContent = skill;
    return skilltag;
}
function RenderSkills(skills) {
    const skillstag = document.querySelector('.pill-row');
    skillstag.replaceChildren();
    for (let i = 0; i < skills.length; i++) {
        const skill = createSkillTag(skills[i]);
        skillstag.appendChild(skill);
    }
}
// RenderSkills(developer.skills);
function createServiceCard(service, index) {
    const card = document.createElement('article');
    card.classList.add('service-card');
    const icon = document.createElement('span');
    icon.classList.add('service-icon');
    icon.textContent = service.icon;
    const number = document.createElement('span');
    number.classList.add('card-number');
    number.textContent = String(index + 1).padStart(2, '0');
    const title = document.createElement('h3');
    title.textContent = service.title;
    const description = document.createElement('p');
    description.textContent = service.description;
    const arrow = document.createElement('p');
    arrow.classList.add('card-arrow');
    arrow.textContent = '↗';
    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(arrow);

    const orderButton = document.createElement('button');
    orderButton.type = 'button';
    orderButton.classList.add('service-order-button');
    orderButton.textContent = 'Заказать услугу ↗';
    const serviceValues = {
        'Лендинги': 'landing',
        'Адаптивная вёрстка': 'responsive',
        'Интерактивность': 'interactive',
        'Веб-приложения': 'webapp'
    };
    orderButton.dataset.service = serviceValues[service.title] || '';
    card.appendChild(orderButton);
    return card;
}
function RenderServices(services) {
    const serviceslist = document.querySelector('#services-list');
    serviceslist.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        const card = createServiceCard(services[i], i);
        serviceslist.appendChild(card);
    }
}
RenderServices(developer.services);
// developer.services[2].title = 'Ультра-веб-приложения';
// RenderServices(developer.services);

// Лабораторная №11
const Themebtn = document.querySelector('.theme-toggle');
console.log(Themebtn);
console.log('\n');
Themebtn.addEventListener('click', (event) => {
    console.log(`HTML-элемент: ${event.target}`);
    console.log(`Тип-элемента: ${event.type}`);
    console.log(`Класс-элемента: ${event.target.className}`);
});
const heroTitle = document.querySelector('#hero-title');


// ЛБ №14, задание 03: тема сохраняется в LocalStorage
function applyTheme(isDark) {
    document.body.classList.toggle('dark', isDark);
    Themebtn.textContent = isDark ? '☀' : '☾';
    heroTitle.textContent = isDark ? 'Разработка современных сайтов' : 'Создаю сайты, которые впечатляют';
    Themebtn.setAttribute('aria-pressed', String(isDark));
    Themebtn.setAttribute('aria-label',
        isDark ? 'Переключить на светлую тему' : 'Переключить на темную тему');
}
applyTheme(localStorage.getItem('theme') === 'dark');
Themebtn.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark');
    applyTheme(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});


const Questions = document.querySelectorAll('.faq-question');
console.log(Questions.length);
for (const quest of Questions) {
    console.log(`Вопрос: ${quest.textContent.trim()}`);
}
for (const quest of Questions) {
    quest.addEventListener('click', () => {
        const item = quest.closest('.faq-item');
        const isOpen = item.classList.contains('active');
        
        for (const other of Questions) {
            const otherItem = other.closest('.faq-item');
            otherItem.classList.remove('active');
            other.setAttribute('aria-expanded', String(false));
            other.querySelector('.icon').textContent = '＋';
        }

        if (!isOpen) {
            item.classList.add('active');
            quest.querySelector('.icon').textContent = '−';
            quest.setAttribute('aria-expanded', String(true));
        }
    })
}
const reviews = [
    { 
        text:'Нравится практический подход. Сразу применяю знания на проекте',
        author: 'Алина М.',
        avatar: 'АМ',
        rating: 5,
    },
    { 
        text:'Очень классный проект для постепенного изучения веб-разработки',
        author: 'Дастан Э.',
        avatar: 'ДЭ',
        rating: 4,
    },
    { 
        text:'Отличный ресурс для обучения веб-разработке. Все понятно и по шагам',
        author: 'Азамат И.',
        avatar: 'АИ',
        rating: 5,
    }
]
let currentIndex = 0;
console.log(reviews[currentIndex]);
const text1 = document.querySelector('#review-text');
const authorName = document.querySelector('#review-author');
const avatar = document.querySelector('.review-avatar');
const rating1 = document.querySelector('.review-stars');
const counter1 = document.querySelector('#review-counter');
function renderSlide() {
    const review = reviews[currentIndex];
    text1.textContent = review.text;
    authorName.textContent = review.author;
    avatar.textContent = review.avatar;
    rating1.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    counter1.textContent = String(currentIndex + 1).padStart(2, '0') + ` / ${reviews.length.toString().padStart(2, '0')}`;
}
const btnNext = document.querySelector('#next-review'); 
const btnPrev = document.querySelector('#prev-review'); 

function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}
function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}
btnNext.addEventListener('click', nextSlide);
btnPrev.addEventListener('click', prevSlide);
renderSlide();


// ЛБ №14, задания 09–10: автопрокрутка отзывов
const reviewsSlider = document.querySelector('.reviews-slider');
let intervalId = null;

function startSlider() {
    if (intervalId !== null) return;          // второй интервал не создаётся
    intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

reviewsSlider.addEventListener('mouseenter', stopSlider);
reviewsSlider.addEventListener('mouseleave', startSlider);
startSlider();

// Лабораторная №12
// ===== Задание 1. Массив projects: 12 объектов (4 лендинга, 4 магазина, 4 приложения) =====
// Поля как в лекции: id, title, description, category, technologies, rating, year, image
const projects = [
    { id: 1, title: 'Creative Studio', description: 'Лендинг дизайн-студии с выразительным первым экраном и блоком услуг.', category: 'landing', technologies: ['HTML', 'CSS'], rating: 5, year: 2025, image: 'images/images/project-01.svg' },
    { id: 2, title: 'Coffee Bloom', description: 'Одностраничный сайт кофейни: меню, галерея и карта проезда.', category: 'landing', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 4, year: 2025, image: 'images/images/project-02.svg' },
    { id: 3, title: 'Fit Planet', description: 'Промо-страница фитнес-клуба с тарифами и расписанием занятий.', category: 'landing', technologies: ['HTML', 'CSS'], rating: 3, year: 2024, image: 'images/images/project-03.svg' },
    { id: 4, title: 'Travel Wave', description: 'Лендинг турагентства с галереей направлений и формой заявки.', category: 'landing', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 4, year: 2026, image: 'images/images/project-04.svg' },
    { id: 5, title: 'Sneaker Hub', description: 'Интернет-магазин кроссовок с каталогом, корзиной и избранным.', category: 'shop', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 5, year: 2026, image: 'images/images/project-05.svg' },
    { id: 6, title: 'Book Nook', description: 'Книжная лавка: каталог по жанрам и страница товара.', category: 'shop', technologies: ['HTML', 'CSS'], rating: 3, year: 2024, image: 'images/images/project-06.svg' },
    { id: 7, title: 'Green Market', description: 'Магазин эко-товаров с фильтрами и быстрым оформлением заказа.', category: 'shop', technologies: ['HTML', 'CSS', 'JavaScript', 'React'], rating: 4, year: 2025, image: 'images/images/project-07.svg' },
    { id: 8, title: 'Tech Store', description: 'Магазин электроники со сравнением характеристик товаров.', category: 'shop', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 2, year: 2024, image: 'images/images/project-08.svg' },
    { id: 9, title: 'Task Flow', description: 'Планировщик задач с проектами, приоритетами и дедлайнами.', category: 'app', technologies: ['HTML', 'CSS', 'JavaScript', 'React'], rating: 5, year: 2026, image: 'images/images/project-09.svg' },
    { id: 10, title: 'Weather Now', description: 'Приложение погоды с прогнозом на неделю и сменой города.', category: 'app', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 4, year: 2025, image: 'images/images/project-10.svg' },
    { id: 11, title: 'Budget Buddy', description: 'Учёт личных расходов с категориями и наглядной статистикой.', category: 'app', technologies: ['HTML', 'CSS', 'JavaScript', 'React'], rating: 4, year: 2026, image: 'images/images/project-11.svg' },
    { id: 12, title: 'Quiz Arena', description: 'Викторина с таймером, уровнями сложности и подсчётом очков.', category: 'app', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 3, year: 2025, image: 'images/images/project-12.svg' },
];
console.log(`Проектов в массиве: ${projects.length}`);

// ===== Задание 4. map(): названия проектов (новый массив строк) =====
const projectTitles = projects.map(project => project.title);
console.log(projectTitles);

// ===== Задание 5. find(): проект по ID =====
const foundProject = projects.find(project => project.id === 5);
console.log(foundProject);                      // объект проекта
const missingProject = projects.find(project => project.id === 999);
console.log(missingProject);                    // undefined
// find() не нашёл элемент и вернул undefined. У undefined нет свойств, поэтому
// missingProject.title вызвал бы TypeError. Сначала проверяем, что результат есть.
if (missingProject) {
    console.log(missingProject.title);
} else {
    console.log('Проект с таким ID не найден');
}

// ===== Задание 6. some() + includes(): есть ли проект с технологией =====
const hasReact = projects.some(project => project.technologies.includes('React'));
const hasVue = projects.some(project => project.technologies.includes('Vue'));
console.log(`Есть проект с React: ${hasReact}`); // true
console.log(`Есть проект с Vue: ${hasVue}`);     // false

// ===== Задание 7. createProjectCard(project): одна функция — одна карточка =====
const categoryNames = { landing: 'Лендинг', shop: 'Магазин', app: 'Приложение' };

function createProjectCard(project) {
    // 1. Контейнер карточки
    const card = document.createElement('article');
    card.classList.add('project-card');

    // 2. Изображение (+ бейдж категории)
    const media = document.createElement('div');
    media.classList.add('project-card__media');
    const img = document.createElement('img');
    img.src = project.image;
    img.alt = project.title;
    img.loading = 'lazy';
    img.classList.add('project-card__image');
    const badge = document.createElement('span');
    badge.classList.add('project-card__badge');
    badge.textContent = categoryNames[project.category];
    media.appendChild(img);
    media.appendChild(badge);

    // 3. Название и описание
    const body = document.createElement('div');
    body.classList.add('project-card__body');
    const title = document.createElement('h3');
    title.classList.add('project-card__title');
    title.textContent = project.title;
    const desc = document.createElement('p');
    desc.classList.add('project-card__desc');
    desc.textContent = project.description;

    // 4. Теги технологий — из массива project.technologies
    const techList = document.createElement('div');
    techList.classList.add('project-card__techs');
    project.technologies.forEach(tech => {
        const tag = document.createElement('span');
        tag.classList.add('tech-tag');
        tag.textContent = tech;
        techList.appendChild(tag);
    });

    // 5. Рейтинг и год
    const footer = document.createElement('div');
    footer.classList.add('project-card__footer');
    const rating = document.createElement('span');
    rating.classList.add('project-card__rating');
    rating.textContent = '★'.repeat(project.rating) + '☆'.repeat(5 - project.rating);
    rating.setAttribute('aria-label', `Рейтинг: ${project.rating} из 5`);
    const year = document.createElement('span');
    year.classList.add('project-card__year');
    year.textContent = project.year;
    footer.appendChild(rating);
    footer.appendChild(year);

    // 6. Собираем карточку и возвращаем готовый элемент
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(techList);
    body.appendChild(footer);
    card.appendChild(media);
    card.appendChild(body);


    // ЛБ №14, задание 07: кнопка «Избранное»
    const isFavorite = favorites.includes(project.id);
    const heart = document.createElement('button');
    heart.type = 'button';
    heart.classList.add('favorite-button');
    heart.dataset.id = project.id;
    heart.textContent = isFavorite ? '♥' : '♡';
    heart.setAttribute('aria-pressed', String(isFavorite));
    heart.setAttribute('aria-label', `Избранное: ${project.title}`);
    heart.addEventListener('click', () => toggleFavorite(project.id));
    card.appendChild(heart);

    return card;
}


// ===== Задание 8. renderProjects(projects, limit = 4): динамический вывод =====
function renderProjects(projects, limit = 4) {
    const list = document.getElementById('projects-list');

    // 1. Очищаем контейнер перед выводом (иначе карточки задублируются)
    list.textContent = '';

    // 2. Берём первые limit проектов
    const visibleProjects = projects.slice(0, limit);

    // 3. Создаём и добавляем карточки
    visibleProjects.forEach(project => {
        const card = createProjectCard(project);
        list.appendChild(card);
    });
}

// ===== Задание 9. filterProjects(projects, category = 'all'): категории =====
function filterProjects(projects, category = 'all') {
    if (category === 'all') {
        return projects;
    }
    return projects.filter(project => project.category === category);
}

// ===== Задание 10. filterByTechnology(projects, technology = 'all'): технологии =====
function filterByTechnology(projects, technology = 'all') {
    if (technology === 'all') {
        return projects;
    }
    // includes() в массиве сравнивает значения точно: 'React' найдётся, 'react' — нет
    return projects.filter(project => project.technologies.includes(technology));
}

// ===== Задание 11. sortProjects(projects, sortBy = 'default'): сортировка =====
function sortProjects(projects, sortBy = 'default') {
    // 1. Копия массива через Spread: sort() меняет массив, а оригинал должен остаться
    const result = [...projects];

    // 2. Сортируем по выбранному критерию
    switch (sortBy) {
        case 'name-asc':    // По названию (А → Я)
            result.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'name-desc':   // По названию (Я → А)
            result.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case 'rating-desc': // По рейтингу (высокий → низкий)
            result.sort((a, b) => b.rating - a.rating);
            break;
        case 'year-desc':   // По году (новые → старые)
            result.sort((a, b) => b.year - a.year);
            break;
        default:            // Без сортировки: исходный порядок
            break;
    }
    return result;
}

// ===== Единое состояние (задания 13 и 15) =====
let query = "";   
let category = 'all';      // all | landing | shop | app
let technology = 'all';    // all | HTML | CSS | JavaScript | React
let sortBy = 'default';    // default | name-asc | name-desc | rating-desc | year-desc
let limit = 4;             // сколько проектов показываем
const LIMIT_STEP = 4;


// ЛБ №14: чтение JSON из LocalStorage; повреждённые данные не ломают сайт
function readStorage(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch (error) {
        console.warn(`Повреждённые данные в ключе ${key}`);
        return fallback;
    }
}

// Задания 07–08: избранное хранит только ID проектов
const storedFavorites = readStorage('favorites', []);
let favorites = Array.isArray(storedFavorites) ? storedFavorites : [];
let onlyFavorites = false;

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoritesCounter();
    updateProjects();
    // Карточки созданы заново: возвращаем фокус на то же сердечко
    document.querySelector(`.favorite-button[data-id="${id}"]`)?.focus({ preventScroll: true });
}

function setFavoritesMode(isOn) {
    const button = document.getElementById('favorites-filter');
    onlyFavorites = isOn;
    button.classList.toggle('active', isOn);
    button.setAttribute('aria-pressed', String(isOn));
}

function filterFavorites(items) {
    return onlyFavorites
        ? items.filter(project => favorites.includes(project.id))
        : items;
}

function updateFavoritesCounter() {
    document.getElementById('favorites-count').textContent = favorites.length;
}

// Задание 04: фильтры и сортировка
function saveFilters() {
    localStorage.setItem('filters', JSON.stringify({ category, technology, sortBy }));
}


// ===== Задание 12. updateCounter(count): счётчик =====
function getProjectWord(n) {
    const lastTwo = n % 100;
    const last = n % 10;
    if (lastTwo >= 11 && lastTwo <= 14) return 'проектов';
    if (last === 1) return 'проект';
    if (last >= 2 && last <= 4) return 'проекта';
    return 'проектов';
}

function updateCounter(count) {
    const counter = document.getElementById('count');
    const shown = Math.min(count, limit); // показано — меньшее из «найдено» и «лимит»
    counter.textContent = `Найдено: ${count} ${getProjectWord(count)} из ${projects.length} · Показано: ${shown}`;
}

// ===== Задание 14. updateEmptyState(projects): Empty State и кнопка «Показать ещё» =====
function updateEmptyState(projects) {
    const emptyState = document.getElementById('empty-state');
    const showMoreBtn = document.getElementById('show-more');

    const isEmpty = projects.length === 0;
    // Сообщение видно только когда проектов нет
    emptyState.classList.toggle('hidden', !isEmpty);
    // Кнопка скрыта, если все найденные проекты уже показаны (в том числе при нуле)
    showMoreBtn.classList.toggle('hidden', limit >= projects.length);
}

// ===== Задание 15. updateProjects(): конвейер, каждый этап получает результат предыдущего =====
function updateProjects() {
    let result = projects;                              // 1. исходные данные
    result = searchProjects(result, query);
    result = filterProjects(result, category);          // 2. по категории
    result = filterByTechnology(result, technology);    // 3. по технологии
    result = sortProjects(result, sortBy);              // 4. сортировка (копия)
    result = filterFavorites(result);                   // ЛБ №14: только избранное

    renderProjects(result, limit);                      // 5. карточки с учётом limit
    updateCounter(result.length);                       // 6. счётчик
    updateEmptyState(result);                           // 7. пустое состояние и кнопка
}

// ===== Задание 13. showMore(): 4 → 8 → 12 =====
function showMore() {
    limit += LIMIT_STEP;
    updateProjects();
}

// ===== Обработчики событий: все вызывают updateProjects() =====
const categoryBtns = document.querySelectorAll('.category[data-category]');   // без кнопки «Избранное»
const techSelect = document.getElementById('tech');
const sortSelect = document.getElementById('sort');
const showMoreBtn = document.getElementById('show-more');

// Категории (click): читаем data-category, переключаем active
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        category = btn.dataset.category;
        categoryBtns.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        limit = LIMIT_STEP;                 // при смене фильтра лимит сбрасывается
        saveFilters();
        if (category === 'all') setFavoritesMode(false);   // «Все» выключает «Избранное»
        updateProjects();
    });
});

// Технология (change)
techSelect.addEventListener('change', () => {
    technology = techSelect.value;
    limit = LIMIT_STEP;
    saveFilters();
    updateProjects();
});

// Сортировка (change): фильтры не сбрасываются, потому что они хранятся в состоянии
sortSelect.addEventListener('change', () => {
    sortBy = sortSelect.value;
    limit = LIMIT_STEP;
    saveFilters();
    updateProjects();
});

// Показать ещё (click)
showMoreBtn.addEventListener('click', showMore);

// ЛБ №14, задание 08: режим «Избранное»
const favoritesBtn = document.getElementById('favorites-filter');
favoritesBtn.addEventListener('click', () => {
    setFavoritesMode(!onlyFavorites);
    limit = LIMIT_STEP;
    updateProjects();
});



// ЛБ №14, задание 04: восстановление фильтров (только допустимые значения)
function restoreFilters() {
    const saved = readStorage('filters', {});
    const hasOption = (select, value) => [...select.options].some(option => option.value === value);

    if ([...categoryBtns].some(btn => btn.dataset.category === saved.category)) category = saved.category;
    if (hasOption(techSelect, saved.technology)) technology = saved.technology;
    if (hasOption(sortSelect, saved.sortBy)) sortBy = saved.sortBy;

    categoryBtns.forEach(btn => {
        const isActive = btn.dataset.category === category;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    });
    techSelect.value = technology;
    sortSelect.value = sortBy;
}

// Первый вызов — после подключения всех событий
restoreFilters();
updateFavoritesCounter();
updateProjects();


// ==================== ЛАБОРАТОРНАЯ №13 ====================

// Задания 02–05. Поиск по названию, описанию и технологиям.
const searchInput = document.getElementById('project-search');
const clearSearchBtn = document.getElementById('clear-search');

function searchProjects(projects, query = '') {
    const searchQuery = query.toLowerCase().trim();
    if (searchQuery === '') return projects;

    return projects.filter(project =>
        project.title.toLowerCase().includes(searchQuery) ||
        project.description.toLowerCase().includes(searchQuery) ||
        project.technologies.some(technology =>
            technology.toLowerCase().includes(searchQuery)
        )
    );
}



// ЛБ №14, задание 11: Debounce
function debounce(fn, delay = 300) {
    let timerId;
    const debounced = (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
    debounced.cancel = () => clearTimeout(timerId);
    return debounced;
}

const delayedUpdate = debounce(updateProjects, 300);   // создаётся один раз

searchInput.addEventListener('input', () => {
    query = searchInput.value;                          // State обновляется сразу
    limit = LIMIT_STEP;
    if (query === '') {                                 // очистка — без задержки
        delayedUpdate.cancel();
        updateProjects();
    } else {
        delayedUpdate();
    }
});

clearSearchBtn.addEventListener('click', () => {
    delayedUpdate.cancel();
    searchInput.value = '';
    query = '';
    limit = LIMIT_STEP;
    updateProjects();
    searchInput.focus();
});

// Задания 06–07. Получение данных формы.
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('contact-name');
const emailInput = document.getElementById('contact-email');
const phoneInput = document.getElementById('contact-phone');
const serviceInput = document.getElementById('contact-service');
const messageInput = document.getElementById('contact-message');
const agreementInput = document.getElementById('contact-checkbox');
const messageCounter = document.getElementById('message-counter');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const phoneError = document.getElementById('phone-error');
const serviceError = document.getElementById('service-error');
const messageError = document.getElementById('message-error');
const agreementError = document.getElementById('checkbox-error');

// Регулярные выражения из теории.
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// Общая функция вывода ошибки под полем.
function showResult(input, errorElement, message = '') {
    const hasError = message !== '';
    errorElement.textContent = message;
    input.classList.toggle('is-invalid', hasError);
    input.classList.toggle('is-valid', !hasError);
    input.setAttribute('aria-invalid', String(hasError));
    return !hasError;
}

// Задание 08. Проверка имени.
function validateName() {
    const value = nameInput.value.trim();
    const valid = value.length >= 2 && value.length <= 50 && nameRe.test(value);
    let error = '';
    if (!value) error = 'Введите имя.';
    else if (value.length < 2 || value.length > 50) error = 'Имя должно содержать от 2 до 50 символов.';
    else if (!nameRe.test(value)) error = 'Используйте только буквы, пробелы и дефисы.';
    return showResult(nameInput, nameError, valid ? '' : error);
}

// Задание 09. Проверка email.
function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, emailError, valid ? '' : 'Введите корректный email, например student@example.com.');
}

// Задания 10–11. Нормализация и проверка телефона.
function getPhoneDigits(value) {
    let digits = value.replace(/\D/g, '');
    if (digits.startsWith('996')) digits = digits.slice(3);
    else if (digits.startsWith('0')) digits = digits.slice(1);
    return digits.slice(0, 9);
}

function formatPhone(value) {
    const digits = getPhoneDigits(value);
    if (!digits) return '';

    let result = `+996 (${digits.slice(0, 3)}`;
    if (digits.length >= 3) result += ')';
    if (digits.length > 3) result += ` ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}

phoneInput.addEventListener('input', () => {
    const oldValue = phoneInput.value;
    const formatted = formatPhone(oldValue);
    phoneInput.value = formatted;
    phoneInput.setSelectionRange(formatted.length, formatted.length);
    if (phoneInput.value) validatePhone();
    else showResult(phoneInput, phoneError, '');
});

// Удаление цифры при Backspace рядом с автоматически добавленным разделителем.
phoneInput.addEventListener('keydown', event => {
    if (event.key !== 'Backspace') return;
    const start = phoneInput.selectionStart;
    const end = phoneInput.selectionEnd;
    if (start !== end || start === 0) return;
    const previousChar = phoneInput.value[start - 1];
    if (/[\s()-]/.test(previousChar)) {
        event.preventDefault();
        const digits = getPhoneDigits(phoneInput.value);
        const digitsBeforeCursor = getPhoneDigits(phoneInput.value.slice(0, start)).length;
        const nextDigits = digits.slice(0, Math.max(0, digitsBeforeCursor - 1)) + digits.slice(digitsBeforeCursor);
        phoneInput.value = formatPhone(nextDigits);
        phoneInput.setSelectionRange(phoneInput.value.length, phoneInput.value.length);
        phoneInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
});

function validatePhone() {
    const normalizedPhone = phoneInput.value.trim().replace(/[\s()-]/g, '');
    const valid = phoneRe.test(normalizedPhone);
    return showResult(phoneInput, phoneError, valid ? '' : 'Введите номер Кыргызстана: +996 и 9 цифр.');
}

// Задание 12. Услуга, сообщение и согласие.
function validateService() {
    const valid = serviceInput.value !== '';
    return showResult(serviceInput, serviceError, valid ? '' : 'Выберите услугу.');
}

function validateMessage() {
    const value = messageInput.value.trim();
    const valid = value.length >= 10 && value.length <= 500;
    let error = '';
    if (value.length < 10) error = 'Сообщение должно содержать минимум 10 символов.';
    else if (value.length > 500) error = 'Сообщение не должно превышать 500 символов.';
    return showResult(messageInput, messageError, valid ? '' : error);
}

function validateAgreement() {
    const valid = agreementInput.checked;
    agreementError.textContent = valid ? '' : 'Необходимо согласиться на обработку данных.';
    agreementInput.classList.toggle('is-invalid', !valid);
    agreementInput.setAttribute('aria-invalid', String(!valid));
    return valid;
}

function updateMessageCounter() {
    messageCounter.textContent = `${messageInput.value.length} / 500`;
}

messageInput.addEventListener('input', () => {
    updateMessageCounter();
    if (messageInput.value.trim().length > 0) validateMessage();
});

serviceInput.addEventListener('change', validateService);
agreementInput.addEventListener('change', validateAgreement);
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
phoneInput.addEventListener('blur', validatePhone);

// ЛБ №14, задание 12: имитация отправки через Promise
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) resolve('Заявка принята!');
            else reject(new Error('Ошибка отправки'));
        }, 2000);
    });
}

// Задание 14: состояния интерфейса
const formStatus = document.querySelector('#form-status');
const spinner = formStatus.querySelector('.spinner');
const statusText = document.querySelector('#status-text');
const sendBtn = document.querySelector('#send-btn');

function setState(type, message = '') {
    formStatus.classList.remove('loading', 'success', 'error');
    formStatus.classList.add(type);
    formStatus.hidden = false;
    spinner.hidden = type !== 'loading';
    statusText.textContent = message;
    sendBtn.disabled = type === 'loading';
}

function setFieldsDisabled(disabled) {
    [nameInput, emailInput, phoneInput, serviceInput, messageInput, agreementInput]
        .forEach(field => { field.disabled = disabled; });
}

function clearValidation() {
    [
        [nameInput, nameError], [emailInput, emailError], [phoneInput, phoneError],
        [serviceInput, serviceError], [messageInput, messageError]
    ].forEach(([input, errorElement]) => {
        input.classList.remove('is-invalid', 'is-valid');
        input.removeAttribute('aria-invalid');
        errorElement.textContent = '';
    });
    agreementInput.classList.remove('is-invalid');
    agreementInput.removeAttribute('aria-invalid');
    agreementError.textContent = '';
}

// Задание 13: асинхронный submit (единственный обработчик)
let sending = false;

contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;

    const checks = [validateName(), validateEmail(), validatePhone(),
        validateService(), validateMessage(), validateAgreement()];
    if (!checks.every(Boolean)) {
        setState('error', 'Проверьте поля формы: найдены ошибки.');
        return;
    }

    const data = Object.fromEntries(new FormData(contactForm));   // до блокировки полей
    console.log('Данные формы (демонстрация):', data);

    sending = true;
    setFieldsDisabled(true);
    setState('loading', 'Отправляем...');
    try {
        const result = await sendForm(Math.random() > 0.3);       // около 70 % успеха
        contactForm.reset();
        clearValidation();
        updateMessageCounter();
        localStorage.removeItem('draft');
        setState('success', result);
    } catch (error) {
        setState('error', error.message);                         // данные остаются
    } finally {
        sending = false;
        sendBtn.disabled = false;
        setFieldsDisabled(false);
    }
});

// Задание 14. Кнопки «Заказать услугу» в карточках услуг.
const servicesList = document.getElementById('services-list');
servicesList.addEventListener('click', event => {
    const orderButton = event.target.closest('[data-service]');
    if (!orderButton) return;

    serviceInput.value = orderButton.dataset.service;
    validateService();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    nameInput.focus({ preventScroll: true });
});

// ЛБ №14, задание 05: черновик сообщения
messageInput.value = localStorage.getItem('draft') ?? '';
messageInput.addEventListener('input', () => {
    localStorage.setItem('draft', messageInput.value);
});

// Начальное состояние счётчика сообщения.
updateMessageCounter();

// ЛБ №14, задание 06: счётчик загрузок страницы в текущей вкладке
const visits = Number(sessionStorage.getItem('visits') ?? 0) + 1;
sessionStorage.setItem('visits', String(visits));
document.getElementById('visits-count').textContent = `Загрузок в этой вкладке: ${visits}`;

// ЛБ №14, задание 01: JSON
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log(typeof projects, projects.length);                  // object 12
console.log(typeof jsonProjects);                               // string
console.log(typeof restoredProjects, restoredProjects.length);  // object 12
