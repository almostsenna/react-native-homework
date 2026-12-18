# ДЗ 05 · Todo App 4.0

[Сторінка збірки в Expo](https://expo.dev/accounts/olezhes-team/projects/rn-todo-list/builds/b4dc6068-286f-40b7-93f9-33039b244b78) · [Android APK](https://expo.dev/artifacts/eas/Ba5p3vn7eD-m1b7FUJGf-w4_S7lS7_096gaCEklIDk4.apk) · [Оновлення для Preview](https://expo.dev/accounts/olezhes-team/projects/rn-todo-list/updates/82d349cf-52db-4fb7-8b0a-3d3ca2955673)

Для запуску на Android встановіть **Todo App Preview** з APK. Metro і комп’ютер не потрібні. Для синхронізації з Convex та отримання оновлення потрібен інтернет.
Відскануйте QR-код камерою Android, щоб завантажити APK з Expo.

<a href="https://expo.dev/artifacts/eas/Ba5p3vn7eD-m1b7FUJGf-w4_S7lS7_096gaCEklIDk4.apk"><img src="screenshots/preview-qr.png" width="180" alt="Завантажити Todo App Preview для Android"></a>

## Збірка та інтерфейс

![Список збірок Android в Expo](screenshots/eas-builds.jpg)

APK встановлено на емулятор Android 8.0 (API 26). Застосунок запущено без Metro. Перевірено відкриття налаштувань за посиланням `rntodolist-preview:///settings` і перемикання теми.

<p>
  <img src="screenshots/launcher.png" width="270" alt="Іконка й назва встановленого Todo App Preview в Android">
  <img src="screenshots/settings.png" width="270" alt="Налаштування встановленої версії Preview">
</p>

Порівняння двох версій інтерфейсу в Expo Web на однакових тестових даних. Ліворуч код ДЗ 05, праворуч код оновлення з ДЗ 06.

<img src="screenshots/web.png" width="270" alt="Головний екран до OTA у вебверсії"> <img src="../home-work-06/screenshots/tasks-light.png" width="270" alt="Інтерфейс з ДЗ 06 у вебверсії">

## Середовища

[app.config.ts](rn-todo-list/app.config.ts) вибирає назву, ідентифікатори, схему посилань та іконку за `APP_ENV`. Профілі [eas.json](rn-todo-list/eas.json) мають однойменні канали. В EAS для кожного профілю задано `APP_ENV`, `CONVEX_DEPLOYMENT` та `EXPO_PUBLIC_CONVEX_URL`.

| Профіль | Назва | Android та iOS | Схема | База |
| --- | --- | --- | --- | --- |
| development | Todo App Dev | `com.olezhe.rntodolist.dev` | `rntodolist-dev` | Convex dev |
| preview | Todo App Preview | `com.olezhe.rntodolist.preview` | `rntodolist-preview` | Convex dev |
| production | Todo App | `com.olezhe.rntodolist` | `rntodolist` | Convex production |

<p>
  <img src="rn-todo-list/assets/images/icons/icon-dev.png" width="80" alt="Іконка DEV">
  <img src="rn-todo-list/assets/images/icons/icon-preview.png" width="80" alt="Іконка PREVIEW">
  <img src="rn-todo-list/assets/images/icon.png" width="80" alt="Іконка Production">
</p>

У Convex схема та вісім серверних функцій розгорнуті окремо для dev і production. Ключі для підпису Android зберігаються в EAS.

## Перевірка OTA

В APK вбудовано екран **«Мої завдання»**. Канал `preview` для Android з версією середовища `4.0.0` отримав [інтерфейс із ДЗ 06](../home-work-06/README.md). Ознаки оновлення — заголовок **«Мій список»**, обертання плюса та анімація статистики. Щоб завантажити зміни, відкрийте застосунок з інтернетом, дайте йому завантажити оновлення, повністю закрийте й відкрийте знову.

Ідентифікатор оновлення `01a2899f-80ca-78da-80a8-92811b7c79f4`. Перевірено підпис APK, канал `preview` і підключену адресу Convex у збірці. SHA-256 пакета JavaScript збігається з хешем у маніфесті EAS для Android. Синхронізацію з Convex перевірено окремо на двох клієнтах. На емуляторі з’єднання з хмарою та застосування OTA підтвердити не вдалося.

<details>
<summary>Контрольна сума APK (SHA-256)</summary>

`b4edb323de96373008b772a94ce3878a44a622c1087ce3e3870a7c7a6c3bca20`

</details>

## Запуск

Потрібні Node.js 24 і npm. У PowerShell відкрийте корінь репозиторію.

```powershell
cd home-work-05/rn-todo-list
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

## Команди для власника проєкту

Збірка запускається з папки ДЗ 05. Оновлення запускалося з коду ДЗ 06 з тим самим нативним середовищем і залежностями.

```sh
npx eas-cli build --platform android --profile preview
```

```sh
npx eas-cli update --platform android --environment preview --channel preview --message "Мій список та анімації"
```
