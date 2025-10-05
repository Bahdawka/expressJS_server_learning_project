# Express.js Learning Server 

## 📚 About This Project
This is an educational Express.js server project designed for learning modern Node.js backend development practices. The project demonstrates fundamental concepts of building RESTful APIs using Express.js with proper error handling and request validation.

### 🚀 What Has Been Implemented
- **Express.js Server Setup**: Basic server configuration running on port 3000
- **Modular Routing**: Organized route structure using separate router modules
- **Request Validation**: Integration with Celebrate library for request validation
- **Error Handling**: Centralized error handling middleware
- **JSON Parsing**: Built-in Express middleware for parsing JSON requests

### 🏗️ Project Structure
```
server Express/
├── src/
│   ├── app.mjs                    # Main application entry point
│   ├── controllers/
│   │   ├── root.mjs              # Root route controller
│   │   ├── users.mjs             # Users CRUD controllers
│   │   └── articles.mjs          # Articles CRUD controllers
│   ├── routes/
│   │   ├── index.mjs             # Main router combining all routes
│   │   ├── root.mjs              # Root route definitions
│   │   ├── users.mjs             # Users route definitions
│   │   └── articles.mjs          # Articles route definitions
│   └── validators/
│       └── userValidator.mjs     # User input validation schemas
└── README.md                     # Project documentation
```

### 🎯 Learning Objectives
- Understanding Express.js fundamentals
- Learning modular application architecture
- Implementing request validation patterns
- Setting up error handling middleware
- Working with ES6 modules in Node.js

### 🛠️ Technologies Used
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **Celebrate**: Request validation middleware based on Joi
- **ES6 Modules**: Modern JavaScript module system

### 📦 Installation & Setup
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
4. The server will be running on `http://localhost:3000`

### 🚦 Getting Started
The server is configured to accept JSON requests and includes validation middleware.

---

# Навчальний сервер на Express.js

## Український опис

### 📚 Про цей проект
Це навчальний проект сервера на Express.js, призначений для вивчення сучасних практик розробки backend на Node.js. Проект демонструє фундаментальні концепції створення RESTful API з використанням Express.js з належною обробкою помилок та валідацією запитів.

### 🚀 Що було реалізовано
- **Налаштування сервера Express.js**: Базова конфігурація сервера, що працює на порту 3000
- **Модульна маршрутизація**: Організована структура маршрутів з використанням окремих модулів роутера
- **Валідація запитів**: Інтеграція з бібліотекою Celebrate для валідації запитів
- **Обробка помилок**: Централізоване middleware для обробки помилок
- **Парсинг JSON**: Вбудоване Express middleware для парсингу JSON запитів

### 🏗️ Структура проекту
```
server Express/
├── src/
│   ├── app.mjs                    # Головна точка входу додатка
│   ├── controllers/
│   │   ├── root.mjs              # Контролер кореневого маршруту
│   │   ├── users.mjs             # CRUD контролери користувачів
│   │   └── articles.mjs          # CRUD контролери статей
│   ├── routes/
│   │   ├── index.mjs             # Головний роутер що об'єднує всі маршрути
│   │   ├── root.mjs              # Визначення кореневих маршрутів
│   │   ├── users.mjs             # Визначення маршрутів користувачів
│   │   └── articles.mjs          # Визначення маршрутів статей
│   └── validators/
│       └── userValidator.mjs     # Схеми валідації користувачів
└── README.md                     # Документація проекту
```

### 🎯 Навчальні цілі
- Розуміння основ Express.js
- Вивчення модульної архітектури додатка
- Реалізація патернів валідації запитів
- Налаштування middleware для обробки помилок
- Робота з ES6 модулями в Node.js

### 🛠️ Використані технології
- **Node.js**: Середовище виконання JavaScript
- **Express.js**: Фреймворк для веб-додатків
- **Celebrate**: Middleware для валідації запитів на основі Joi
- **ES6 Модулі**: Сучасна система модулів JavaScript

### 📦 Встановлення та налаштування
1. Склонуйте репозиторій
2. Встановіть залежності:
   ```bash
   npm install
   ```
3. Запустіть сервер розробки:
   ```bash
   npm start
   ```
4. Сервер буде працювати на `http://localhost:3000`

### 🚦 Початок роботи
Сервер налаштований для прийняття JSON запитів та включає middleware для валідації.