💱 Currency Converter
Описание проекта

Currency Converter — это веб-приложение для конвертации валют. Пользователь может выбрать две валюты, ввести сумму и получить результат конвертации с использованием обменного курса.

Проект создан с помощью HTML, CSS и JavaScript. Для получения курсов валют используется Frankfurter API.

Функциональность
Загрузка списка доступных валют через API.
Конвертация валют по обменному курсу.
Выбор исходной и целевой валюты.
Возможность поменять валюты местами.
Проверка введённой суммы.
Обработка ошибок подключения к API.
Отображение обменного курса и даты.
Адаптивный дизайн для мобильных устройств.
Используемые технологии
HTML5 — структура сайта.
CSS3 — оформление и адаптивный дизайн.
JavaScript — логика приложения.
Frankfurter API — получение курсов валют.
Fetch API — отправка запросов.
Структура проекта
text
currency-converter/
│
├── index.html
├── style.css
├── script.js
└── README.md

Установка и запуск
1. Скачайте проект

Склонируйте репозиторий:

bash
git clone YOUR_GITHUB_REPOSITORY_URL

2. Откройте папку проекта
bash
cd currency-converter

3. Запустите локальный сервер
bash
python3 -m http.server 8000

4. Откройте сайт в браузере

Перейдите по адресу:

text
http://localhost:8000


Также можно просто открыть файл index.html в браузере.

API Integration

В проекте используется Frankfurter API.

API предоставляет список валют и обменные курсы.

Список валют:

text
https://api.frankfurter.dev/v2/currencies


Получение курса:

text
https://api.frankfurter.dev/v2/rate/USD/EUR


Для работы API не требуется регистрация или API-ключ.

Официальный сайт: https://frankfurter.dev/

Адаптивность

Сайт адаптирован для мобильных устройств, планшетов и компьютеров.

Публикация

Проект можно опубликовать с помощью GitHub Pages.

GitHub: YOUR_GITHUB_REPOSITORY_URL

Website: YOUR_WEBSITE_URL

Автор

Student Project — Currency Converter

2026
