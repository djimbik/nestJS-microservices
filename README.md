# 🧩 Notification Microservices (NestJS + NX + Kafka + gRPC)

Микросервисный проект на NestJS с использованием:

- 🧱 PostgreSQL (через Kysely)
- 🧾 Redis (хранение refresh токенов для аутентификации)
- 🔁 Kafka (события `user.updated`)
- 📬 WebSocket
- 📦 MongoDB (уведомления)
- 🟢 gRPC метод получения уведомлений

---

## 🚀 Cтарт проекта

### 1. Установи зависимости

```bash
npm install
```

### 2. Создай .env файл
```bash
cp .env.example .env
```
Или на Windows:
```bash
copy .env.example .env
```

### 3. Запусти Docker-инфраструктуру
```bash
docker-compose up -d
```
Запустит:
- PostgreSQL
- MongoDB
- Redis
- Kafka + Zookeeper

### 4. Генерируем и примени миграции
```bash
npm run generate:migration
```
```bash
npm run push:migration
```
### 5. Запусти микросервисы
```bash
npx nx serve user-service
npx nx serve notification-service
```


