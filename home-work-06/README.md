# ДЗ 06 · Todo App 5.0

У ролику видно появу списку, додавання й виконання нового завдання, перехід до статистики та перемикання теми. Це запис Expo Web з тестовою базою Convex.

<img src="screenshots/todo-demo.gif" width="320" alt="Демонстрація анімацій Todo App протягом 12,5 секунди">

## Де шукати анімації

| Файл | Ефект |
| --- | --- |
| [Header.tsx](rn-todo-list/components/Header.tsx) | Вбудований Animated одночасно змінює прозорість і положення заголовка за 380 мс. Лічильник пульсує при зміні кількості справ |
| [TodoItem.tsx](rn-todo-list/components/TodoItem.tsx) | Reanimated додає появу й вихід картки, відскік чекбокса та плавне приглушення тексту |
| [TodoList.tsx](rn-todo-list/components/TodoList.tsx) | Після зміни списку сусідні рядки плавно зсуваються |
| [TodoForm.tsx](rn-todo-list/components/TodoForm.tsx) | Кнопка стискається при натисканні. Після успішного додавання плюс повертається на 180° |
| [stats.tsx](rn-todo-list/app/%28tabs%29/stats.tsx) | Картки з’являються з інтервалом 90 мс. Шкала прогресу заповнюється за 600 мс |
| [settings.tsx](rn-todo-list/app/%28tabs%29/settings.tsx) | Бонусний варіант Б. Сонце або місяць робить оберт на 360° і пружно змінює розмір |

<p>
  <img src="screenshots/tasks-light.png" width="270" alt="Світла тема зі списком із шести завдань">
  <img src="screenshots/stats-dark.png" width="270" alt="Темна тема з чотирма показниками і шкалою прогресу">
</p>

## Android

[Todo App Preview у Expo](https://expo.dev/accounts/olezhes-team/projects/rn-todo-list/builds/b4dc6068-286f-40b7-93f9-33039b244b78) використовує нативну версію 4.0.0 з ДЗ 05. Інтерфейс 5.0 працює з тією ж версією середовища виконання. Після оновлення початковий заголовок «Мої завдання» змінюється на «Мій список».

## Запуск

Потрібні Node.js 24 і npm. У PowerShell відкрийте корінь репозиторію.

```powershell
cd home-work-06/rn-todo-list
npm ci
Copy-Item .env.example .env.local
npm start
```

Відскануйте QR-код у Expo Go для SDK 58 або натисніть **w** для вебверсії.

Копіюйте приклад тільки під час першого запуску. У macOS і Linux використовуйте `cp .env.example .env.local`. Вказана в прикладі навчальна база спільна. Не записуйте туди особисті дані. Для окремого списку запустіть `npx convex dev` у власному проєкті Convex і задайте його адресу в `EXPO_PUBLIC_CONVEX_URL`. Після зміни адреси перезапустіть Expo.

## Перевірка коду

```sh
npm run typecheck
npm test
```
