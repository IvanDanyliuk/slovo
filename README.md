# Слівця — крок 1

## База даних (MongoDB Atlas)
1. Зареєструйтеся в MongoDB Atlas і створіть **Free** кластер (регіон Frankfurt).
2. Database Access: створіть користувача з довгим випадковим паролем.
3. Network Access: додайте `0.0.0.0/0`.
4. Connect → Drivers: скопіюйте рядок підключення.

## Локальний запуск (Node.js 20.9+)
    npm install
    cp .env.example .env.local   # вставте свій рядок підключення
    npm run dev

Відкрийте http://localhost:3000, а для перевірки бази http://localhost:3000/api/health (має бути {"ok":true}).

Спецсимволи в паролі (@, :, /, #) треба URL-кодувати, тому простіше взяти довгий пароль із літер і цифр.
