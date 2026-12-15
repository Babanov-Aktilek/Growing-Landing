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
Themebtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isdark = document.body.classList.contains('dark');
    Themebtn.textContent = isdark ? '☀' : '☾' ;
    heroTitle.textContent = isdark ? 'Разработка современных сайтов' : 'Создаю сайты, которые впечатляют';
    Themebtn.setAttribute('aria-pressed', String(isdark));
    Themebtn.setAttribute('aria-label', 
    isdark ? 'Переключить на светлую тему' : 'Переключить на темную тему');
    console.log(Themebtn);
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

// Лабораторная №12
// ===== Задание 1. Массив projects: 12 объектов (4 лендинга, 4 магазина, 4 приложения) =====
// Поля как в лекции: id, title, description, category, technologies, rating, year, image
const projects = [
    { id: 1, title: 'Creative Studio', description: 'Лендинг дизайн-студии с выразительным первым экраном и блоком услуг.', category: 'landing', technologies: ['HTML', 'CSS'], rating: 5, year: 2025, image: 'images/images/project-01.svg' },
    { id: 2, title: 'Coffee Bloom', description: 'Одностраничный сайт кофейни: меню, галерея и карта проезда.', category: 'landing', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 4, year: 2025, image: 'images/images/project-02.svg' },
    { id: 3, title: 'Fit Planet', description: 'Промо-страница фитнес-клуба с тарифами и расписанием занятий.', category: 'landing', technologies: ['HTML', 'CSS'], rating: 3, year: 2024, image: 'images/images/project-03.svg' },
    { id: 4, title: 'Travel Wave', description: 'Лендинг турагентства с галереей направлений и формой заявки.', category: 'landing', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 4, year: 2026, image: 'images/images/project-04.svg' },
    { id: 5, title: 'Sneaker Hub', description: 'Интернет-магазин кроссовок с каталогом, корзиной и избранным.', category: 'shop', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 5, year: 2026, image: 'images/images/project-05.svg' },
    { id: 6, title: 'Book Nook', description: 'Книжная лавка: каталог по жанрам и страница товара.', category: 'shop', technologies: ['HTML', 'CSS'], rating: 3, year: 2024, image: 'images/project-06.svg' },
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
const categoryBtns = document.querySelectorAll('.category');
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
        updateProjects();
    });
});

// Технология (change)
techSelect.addEventListener('change', () => {
    technology = techSelect.value;
    limit = LIMIT_STEP;
    updateProjects();
});

// Сортировка (change): фильтры не сбрасываются, потому что они хранятся в состоянии
sortSelect.addEventListener('change', () => {
    sortBy = sortSelect.value;
    limit = LIMIT_STEP;
    updateProjects();
});

// Показать ещё (click)
showMoreBtn.addEventListener('click', showMore);

// Первый вызов — после подключения всех событий
updateProjects();


// 13 Лабораторная
// 2 задание
const searchInput = document.getElementById('project-search');
const clearSearchBtn = document.getElementById('clear-search');

searchInput.addEventListener('input', () => {
    query = searchInput.value;
    limit = LIMIT_STEP;

    updateProjects();
});

clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    query = '';
    limit = LIMIT_STEP;

    updateProjects();
});

// 3 задание
function searchProjects(projects, query = "") {
    const searchQuery = query.toLowerCase().trim();
    
    if (searchQuery === "") {
        return projects;
    }
    return projects.filter(project => {
        return (
            project.title.toLowerCase().includes(searchQuery) ||

            project.description.toLowerCase().includes(searchQuery) ||

            project.technologies.some(technology =>
                technology.toLowerCase().includes(searchQuery)
            )
        );
    });
}

console.log(searchProjects(projects, "smart"));
console.log(searchProjects(projects, "FIT "));
console.log(searchProjects(projects, "school"));
console.log(searchProjects(projects, "css"));
console.log(searchProjects(projects, "Creative studio"));
console.log(searchProjects(projects, ""));


// ===== Задание 07. Получение данных =====

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (event) => {

    // 1. Отменяем стандартную отправку
    event.preventDefault();

    // 2. Получаем данные формы
    const formData = new FormData(contactForm);

    // 3. Преобразуем данные в объект
    const formObject = Object.fromEntries(formData.entries());

    // 4. Проверяем checkbox
    const isChecked = formData.has('consent');

    // 5. Выводим результат
    console.log(formObject);
    console.log('Checkbox отмечен:', isChecked);

});









