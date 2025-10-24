# Dashboard Widgets

Панель управления с динамическими виджетами, построенная на Vue.js 3 с TypeScript.

## Особенности

- 🎯 **Динамическая загрузка виджетов** - виджеты загружаются асинхронно на основе конфигурации с бэкенда
- 🔄 **Универсальная загрузка данных** - composable `useDataFetcher` для всех API запросов
- 🔗 **Взаимодействие между компонентами** - UserProfile и Weather обмениваются данными через Pinia
- 📱 **Адаптивный дизайн** - поддержка мобильных устройств
- 🐳 **Docker поддержка** - готовые конфигурации для развертывания

## Архитектура

### Компоненты

- **Dashboard.vue** - главный компонент с динамической загрузкой виджетов
- **UserProfile.vue** - виджет профиля пользователя
- **Weather.vue** - виджет погоды (реагирует на изменения города пользователя)
- **StockTicker.vue** - виджет котировок акций

### Composable

- **useDataFetcher<T>** - универсальная функция для загрузки данных с типизацией

### Store (Pinia)

- **userStore** - управление состоянием пользователя для взаимодействия между виджетами

## API Endpoints

```
GET /api/dashboard - конфигурация виджетов
GET /api/users/:id - данные пользователя
GET /api/weather?city=:city - данные погоды
GET /api/stocks?symbols=:symbols - данные акций
```

## Запуск проекта

### Локальная разработка

1. Установите зависимости:
```bash
npm install
```

2. Запустите mock API сервер:
```bash
npm run mock-api
```

3. В другом терминале запустите фронтенд:
```bash
npm run dev
```

Приложение будет доступно по адресу: http://localhost:3000

### Docker

1. Соберите и запустите все сервисы:
```bash
docker-compose up --build
```

Приложение будет доступно по адресу: http://localhost

## Структура проекта

```
src/
├── components/
│   ├── Dashboard.vue           # Главный компонент
│   └── widgets/
│       ├── UserProfile.vue    # Виджет профиля
│       ├── Weather.vue        # Виджет погоды
│       └── StockTicker.vue    # Виджет акций
├── composables/
│   └── useDataFetcher.ts      # Composable для загрузки данных
├── stores/
│   └── userStore.ts           # Pinia store
├── App.vue
├── main.ts
└── style.css

mock-api/
└── server.js                  # Mock API сервер
```

## Взаимодействие между виджетами

1. **UserProfile** загружает данные пользователя и сохраняет их в `userStore`
2. **Weather** подписывается на изменения города пользователя из store
3. При изменении города пользователя, Weather автоматически обновляет данные

## Технологии

- Vue.js 3
- TypeScript
- Pinia (state management)
- Axios (HTTP client)
- Vite (build tool)
- Docker & Docker Compose

## Скрипты

- `npm run dev` - запуск в режиме разработки
- `npm run build` - сборка для продакшена
- `npm run preview` - предварительный просмотр сборки
- `npm run mock-api` - запуск mock API сервера
# mokapi
