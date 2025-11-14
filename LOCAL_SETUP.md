# Инструкция по локальному запуску / Local Setup Instructions

## Русский

### Требования
1. Node.js (версия 18 или выше)
2. npm или yarn

**Примечание:** PostgreSQL НЕ требуется! Приложение использует SQLite (файл local.db создается автоматически).

### Шаги установки

#### 1. Установка зависимостей
```bash
npm install --legacy-peer-deps
```

#### 2. Инициализация базы данных

Создайте таблицы и добавьте тестовые данные:
```bash
npm run db:push
tsx server/seed.ts
```

Эта команда создаст файл базы данных `local.db` и все необходимые таблицы.

#### 3. Запуск приложения

**Режим разработки:**
```bash
npm run dev
```

Приложение запустится на http://localhost:5000

**Продакшн режим:**
```bash
npm run build
npm start
```

### Возможные проблемы

#### Ошибка при npm install
- Используйте `npm install --legacy-peer-deps` если возникают конфликты версий

#### Порт 5000 уже занят
- Измените порт в файле `server/index.ts` (строка 74)
- Или освободите порт 5000

#### База данных не создается
- Убедитесь что у вас есть права на запись в папку проекта
- Удалите файл `local.db` и запустите `npm run db:push` снова

---

## English

### Requirements
1. Node.js (version 18 or higher)
2. npm or yarn

**Note:** PostgreSQL NOT required! The app uses SQLite (local.db file is created automatically).

### Installation Steps

#### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```

#### 2. Initialize Database

Create tables and add sample data:
```bash
npm run db:push
tsx server/seed.ts
```

This command will create the `local.db` database file and all necessary tables.

#### 3. Run the Application

**Development mode:**
```bash
npm run dev
```

The app will run at http://localhost:5000

**Production mode:**
```bash
npm run build
npm start
```

### Troubleshooting

#### Error during npm install
- Use `npm install --legacy-peer-deps` if you encounter version conflicts

#### Port 5000 already in use
- Change the port in `server/index.ts` (line 74)
- Or free up port 5000

#### Database not created
- Ensure you have write permissions in the project folder
- Delete `local.db` file and run `npm run db:push` again
