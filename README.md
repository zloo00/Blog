# Next.js + Zustand блог и профиль

Демо-проект на Next.js (App Router) с глобальными переключателями темы/языка через Zustand, списком блогов и страницами профиля. Ниже: что относится к логике, что к разметке/стилям, чтобы на экзамене было проще восстановить удалённые фрагменты.

## Стек
- Next.js 14 (App Router), React 18, TypeScript
- Zustand с `persist` и `localStorage`

## Где логика (JS/TS)
- `lib/store.ts` — все сторы и бизнес-логика: типы, дефолтный профиль, `useThemeStore`, `useLanguageStore`, `useProfileStore` с `persist`, `createJSONStorage`, методы обновления/сброса, `getAgeFromBirthDate`.
- `lib/posts.ts` — моковые посты и `getPostById`.
- `lib/i18n.ts` — словарь копирайтов (ru/en).
- `lib/date.ts` — детерминированный формат дат (исключает гидрационные конфликты).
- `components/Header.tsx` — работа с сторами: переключение темы/языка, установка атрибутов `data-theme` и `lang` на `<html>`, навигация.
- `app/page.tsx` — список блогов, чтение из `posts`, формат даты, ссылки на `/blog/[id]`.
- `app/blog/[id]/page.tsx` — поиск поста по `id`, показ заголовка, автора (имя+картинка), даты, полного текста, изображения; fallback “Post not found”.
- `app/profile/page.tsx` — чтение профиля из стора, расчёт возраста, вывод полей, кнопка “Edit”.
- `app/profile/edit/page.tsx` — логика формы: локальный `useState`, сохранение/сброс профиля через стор, вычисление возраста и формат даты в превью.

## Где разметка и стили
- `app/globals.css` — темы (CSS-переменные для light/dark), сетки, карточки, кнопки, типографика.
- `app/layout.tsx` — общий каркас + подключение `Header`; логики нет.
- JSX-разметка карточек/страниц внутри `app/page.tsx`, `app/blog/[id]/page.tsx`, `app/profile/page.tsx`, `app/profile/edit/page.tsx` — используют классы из `globals.css`.

## Запуск
```bash
npm install
npm run dev
# открыть http://localhost:3000
```

## Скрипты
- `npm run dev` — dev-сервер
- `npm run build` — сборка
- `npm run start` — prod после сборки
- `npm run lint` — ESLint

## Важные моменты
- Тема, язык и профиль сохраняются в `localStorage` (через `zustand/persist`), поэтому не сбрасываются при перезагрузке.
- Возраст не хранится в сторе — вычисляется функцией `getAgeFromBirthDate`.
- Формат дат — через `lib/date.ts` (свои месяцы), чтобы сервер и клиент совпадали.
- Новые строки для локализации добавляются в `lib/i18n.ts`.
