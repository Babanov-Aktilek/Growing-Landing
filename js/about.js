// Growing Landing: старт после лекций №1–5.
// Здесь намеренно нет JavaScript-логики.
const name = 'Актилек';
const professia = 'Веб-разработчик';
const text1 = 'Создаю современные веб-проекты с Growing-Landing и учусь новому каждый день';
const text2 = 'Привет! Я начинающий Fronted-разработчик. Здесь вы можете узнать о моих проектах и навыках.';

document.querySelector('#name').textContent = name;
document.querySelector('.professia').textContent = professia;
document.querySelector('.description1').textContent = text1;
document.querySelector('.description2').textContent = text2;

let project = 6;
let experiense = 2;
let age = 19;
let adult = (age >= 18) ? 'Совершеннолетний' : 'Несовершеннолетний';
let junior;
let juniorcondition;

if (age >= 18 && experiense >= 6 && project >= 3) {
    junior = 'Можно получить Junior';
    juniorcondition = '(возраст >= 18; Опыт >= 6 месяцев; Проекты >= 3)';
}else {
    junior = 'Нельзя получить Junior';
    juniorcondition = `(Возраст: ${age} >= 18; Опыт: ${2} >= 6 месяцев; Проекты: ${project} >= 3)`;
}

document.querySelector('.allproject').textContent = project;
document.querySelector('.yourexperience').textContent = experiense;
document.querySelector('.yourage').textContent = age;
document.querySelector('.isadult').textContent = adult;
document.querySelector('.junior').textContent = junior;
document.querySelector('.ifjunior').textContent = juniorcondition;


let yourstatus;
if (project === 0) {
    yourstatus = 'Нет проектов';
    document.querySelector('.yourstatus').textContent = yourstatus;
} else if (project > 0 && project <= 2) {
    yourstatus = 'Новичок';
    document.querySelector('.yourstatus').textContent = yourstatus;
} else if (project > 2 && project <= 5) {
    yourstatus = 'Начинающий разработчик';
    document.querySelector('.yourstatus').textContent = yourstatus;
} else if (project > 5 && project <= 10) {
    yourstatus = 'Продвинутый разработчик';
    document.querySelector('.yourstatus').textContent = yourstatus;
} else if (project > 10) {
    yourstatus = 'Опытный разработчик';
    document.querySelector('.yourstatus').textContent = yourstatus;
} else {
    yourstatus = 'Неизвестный статус';
    document.querySelector('.yourstatus').textContent = yourstatus;
}


const role = 'teacher';
const isreg = 'yes';


let allprice = 10000;
let discount;
let discountprice;
let totalprice;
let noreg = 'Сначала зарегистрируйтесь!';
let access;
let resdiscount;

document.querySelector('.yourage1').textContent = age;
document.querySelector('.allprice').textContent = allprice;


if (age >= 18 && (role == 'student' || role == 'teacher' )&& isreg == 'yes') {
    access = 'Доступ разрешен!';
    
    document.querySelector('.outcome').textContent = access;
    document.querySelector('.isadult1').textContent = adult;

    if (role == 'student') {
        discount = 30;
    }else if (role == 'teacher') {
        discount = 20;
    }else {
        discount = 0;
    }
    discountprice = allprice * discount/100;
    totalprice = allprice - discountprice;
    resdiscount = String(discount + '%');
    
    document.querySelector('.discount').textContent = resdiscount;
    document.querySelector('.discount-price').textContent = discountprice;
    document.querySelector('.total-price').textContent = totalprice;
    
} else{
    access = 'Доступ запрешен!';

    if (isreg == 'no') {
        document.querySelector('.outcome').textContent = access;
        document.querySelector('.isadult1').textContent = noreg;
        discount = '-';
        totalprice = '-';
        discountprice = '-';
    }else if (age < 18) {
        document.querySelector('.outcome').textContent = access;
        document.querySelector('.isadult1').textContent = adult;
        discount = '-';
        totalprice = '-';
        discountprice = '-';
    }
    document.querySelector('.discount').textContent = discount;
    document.querySelector('.discount-price').textContent = discountprice;
    document.querySelector('.total-price').textContent = totalprice;
    
}
    
const iscattegoria = document.getElementById('iscategories');
const iscatreg = iscattegoria.value;
let categories_name;
let description_categories;
let project_example;
let your_description = 'Я Создаю веб-сайты, изучаю новые технологии и стремлюсь стать профессиальным разработчиком';

switch (iscatreg){
case 'website':
    categories_name = 'Веб-сайт';
    description_categories = 'Создание сайтов и веб-приложений';
    project_example = 'Пример: Интернет-магазин';
    break;

case 'mobile':
    categories_name = 'Мобильное приложение';
    description_categories = 'Приложения для смартфонов';
    project_example = 'Пример: Приложение доставки';
    break;

case 'game' :
    categories_name = 'Игра';
    description_categories = 'Разработка компьютерных игр';
    project_example = 'Пример: 2D-платфомер';
    break;
    
case 'desing':
    categories_name = 'UX/UI Дизайн';
    description_categories = 'Дизайн интерфейсов';
    project_example = 'Пример: Макет в figma';
    break;

case 'other':
    categories_name = 'Другое';
    description_categories = 'Другие цифровые проекты';
    project_example = 'Пример: Собственный проект';
    break;

default:
    categories_name = 'Категория не найдена';
    description_categories = '     ';
}

document.querySelector('.categories-name').textContent = categories_name;
document.querySelector('.description-categories').textContent = description_categories;
document.querySelector('.your-description').textContent = your_description;

document.querySelector('.name-1').textContent = name;
document.querySelector('.age-1').textContent = age;
document.querySelector('.allproject-1').textContent = project;
document.querySelector('.experience-1').textContent = experiense;
document.querySelector('.level').textContent = yourstatus;
document.querySelector('.status-junior').textContent = junior;
document.querySelector('.project-categories-1').textContent = categories_name;
document.querySelector('.description-1').textContent = description_categories;
document.querySelector('.project-example').textContent = project_example;
document.querySelector('.project-access').textContent = access;
document.querySelector('.allprice-1').textContent = allprice;
document.querySelector('.discount-1').textContent = discountprice;
document.querySelector('.total-price-1').textContent = totalprice;
document.querySelector('.project-status-1').textContent;