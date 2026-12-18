// Auto-merged builtin theory packs (IWaMAD + INFS 1402)
(window.BUILTIN_THEORY = window.BUILTIN_THEORY || []).push(...[
  {
    "id": "theory-express-iwamad",
    "tag": "🔥 Экспресс-шпора (IWaMAD)",
    "title": "Экспресс-шпора перед файналом IWaMAD (V1–V7 + Weeks 1–14)",
    "subtitle": "Главные ловушки, все формулы для Number-вопросов, точные имена API для Term-вопросов и разбор твоего кода из iwamad-mobile",
    "sections": [
      {
        "title": "1. ТОП-12 ловушек файнала (на чём чаще всего срезаются в V1–V7)",
        "badge": "Утром прочитать",
        "bullets": [
          "**`fetch()` НЕ падает на 404 и 500!** Промис реджектится **только при сетевой ошибке** (нет сети/DNS/CORS). При 404/500 `fetch` успешно резолвится — без `if (!response.ok) throw ...` вызов `response.json()` падает с `SyntaxError` на HTML-странице ошибки. А на **`204 No Content`** тело пустое — `response.json()` тоже упадёт, даже если `response.ok === true`!",
          "**`useState` снимок и очередь обновлений:** обычная переменная `let count = 0; count++` не вызывает ре-рендер; мутация массива `items.push(x); setItems(items)` не вызывает ре-рендер (та же ссылка → `Object.is === true`); три подряд `setLikes(likes + 1)` дадут `+1`, а не `+3` (нужен `prev => prev + 1`); а в миксе `setCount(count + 1); setCount(c => c × 2); setCount(count + 5)` победит последний `count + 5` (перезапишет очередь значением из старого замыкания!).",
          "**`useParams()` и `useLocalSearchParams()` ВСЕГДА возвращают строки!** `e.id === eventId` (`2 === \"2\"`) всегда `false` → обязательно `Number(eventId)`. В **Expo Router** путь `/events/banana` попадает в **`app/events/[id].tsx`**, а НЕ в `+not-found.tsx` — проверку `if (!event)` пишешь сам!",
          "**`{skills.length && <List />}` рендерит `0`!** React скрывает `false`, `null`, `undefined`, но число `0` выводит буквально как текст. Пиши `skills.length > 0 && ...` или тернарник.",
          "**Формы — 5 классических багов:** (1) `<input value=\"Aliya\" />` без `onChange` = замороженное поле (для начального значения uncontrolled нужен `defaultValue`); (2) `setValues({ [e.target.name]: e.target.value })` без `...values` стирает остальные поля; (3) чекбокс контролируется через **`checked`** и `e.target.checked`, а НЕ `value`; (4) `values.fullName.length < 2` без `.trim()` пропускает `\"   \"`; (5) `password.length <= 8` бракует валидный 8-символьный пароль (`almaty26`), а `if (errors)` для `{}` всегда `true` (пустой объект — truthy! Проверяй `Object.keys(errors).length === 0`).",
          "**`new QueryClient()` внутри компонента стирает кэш на каждом ре-рендере!** Создавай его на уровне модуля (как в твоём `app/_layout.tsx`). А в `useEffect` без массива `[]` — бесконечный цикл `fetch`.",
          "**`AsyncStorage` — два бага на старте:** (1) при первом запуске `getItem` возвращает `null` → `JSON.parse(null)` возвращает `null` (НЕ `SyntaxError`!) → `null.includes()` падает с `TypeError`; битый JSON роняет `JSON.parse` с `SyntaxError` (нужен `try/catch`); (2) `useEffect(() => storeSavedIds(savedIds), [savedIds])` при первом рендере перезапишет сохранённые ID пустым массивом `[]` → читай один раз в `useEffect(..., [])`, пиши в `toggleSaved` (или через флаг `isLoaded`).",
          "**`localhost` на физическом телефоне в Expo Go указывает на сам телефон, а не на ноутбук!** Поэтому в Week 10 `events.json` выложили на GitHub Pages. Если кампусный Wi-Fi режет LAN — запускай `npx expo start --tunnel`.",
          "**JWT payload НЕ зашифрован!** Сегмент `payload` (`token.split('.')[1]`) просто закодирован в **Base64URL** — любой может прочитать claims (как делает твой `src/lib/jwt.ts`), поэтому пароли/секреты туда не кладут. Подпись защищает только от подделки, а удаление stateless JWT на клиенте НЕ отзывает уже украденную копию до истечения `exp`.",
          "**`401` vs `403` и `CORS` ≠ авторизация:** `401 Unauthorized` = не вошёл / нет или протух токен (**Authentication**); `403 Forbidden` = залогинен, но нет прав (**Authorization**). Заголовки CORS проверяет только браузер — `curl` и скрипты их игнорируют, поэтому сервер обязан сам проверять токен и правила (`database.rules.json`).",
          "**Скрыть `<NavLink>` ≠ защитить маршрут!** Пользователь введёт `/drafts` в адресную строку. Нужен guard (`<RequireSignIn />` с `<Navigate to=\"/signin\" replace />` в вебе или `<Redirect href=\"/login\" />` после `status === 'loading'` в Expo Router). `replace` нужен, чтобы кнопка «Назад» не зациклила редирект.",
          "**`React.memo` ломается от новых стрелочных функций в props!** В `iwamad-mobile` (Week 14) ты вынес `openEvent` наружу и обернул `toggleSaved` в `useCallback`, иначе `memo(EventRow)` всё равно перерисовывался бы. А удаление `.env` новым коммитом НЕ стирает секрет из истории Git — секрет нужно немедленно ротировать!"
        ]
      },
      {
        "title": "2. Все формулы и точные числа (для Number-вопросов)",
        "badge": "Формулы",
        "bullets": [
          "**CSS Box Model:** при `content-box` итоговая border-box ширина = `width + 2 × padding_horiz + 2 × border_horiz` (`margin` снаружи не входит!). При `border-box` ширина контента = `width − 2 × padding_horiz − 2 × border_horiz`. В `padding: 12px 24px` первое число = верх/низ, второе = **лево/право**!",
          "**Flex / Grid ширина колонок:** (1) вычти горизонтальный `padding` (если `border-box`); (2) вычти `(N − 1) × gap` (между `N` элементами всегда `N − 1` промежутков!); (3) вычти фиксированные колонки (`px`); (4) раздели остаток на сумму долей `fr` / `flex` и умножь на нужную долю. Во Flexbox `margin` между соседними элементами **не схлопывается**!",
          "**Grid `repeat(auto-fill, minmax(M, 1fr))`:** сколько колонок `k` поместится в доступную ширину `W`? Ищи максимальное `k`, при котором `k × M + (k − 1) × gap ≤ W`. Не забывай вычесть `padding` контейнера и `gap` между колонками!",
          "**React Native `flex` по вертикали (`flexDirection: 'column'`):** `свободная_высота = totalHeight − safeTop − safeBottom − 2 × paddingVertical − (N − 1) × gap − fixedHeights`. В `FlatList` с `numColumns = cols` число строк для `K` карточек = `ceil(K ÷ cols)` (округляй вверх!).",
          "**WCAG 2.2 Level AA и UX-цифры:** контраст обычного текста (`16px`) ≥ **`4.5 : 1`**; крупного текста и границ контролов ≥ **`3 : 1`** (AAA = `7 : 1`); минимальный target size WCAG AA = **`24 × 24` px**; комфортный тач на телефоне = **`44 × 44` pt/px**; `onLongPress` в `<Pressable>` ≈ **`500` мс**; юзабилити-тест = **`5` человек**.",
          "**TanStack Query и HTTP кэш:** дефолтный `staleTime` = **`0`**, дефолтный `gcTime` = **`5` мин** (после размонтирования), дефолтные 3 ретрая = **`1 + 2 + 4 = 7` сек** (если сказано время самих попыток, складывай и попытки, и паузы!). `Cache-Control: max-age=S` всегда в **секундах** → минуты = `S ÷ 60` (`600s = 10 min`, `1800s = 30 min`).",
          "**Анимации (FPS → мс на кадр):** `floor(1000 ÷ fps)` → **`60 fps` = `16` мс**, **`120 fps` = `8` мс**, **`30 fps` = `33` мс**.",
          "**HTTP-статусы:** `200` OK, **`201`** Created (`POST`), **`204`** No Content (пустое тело), `301` Moved Permanently, **`304`** Not Modified (кэш актуален), `400` Bad Request, **`401`** Unauthorized (не вошёл), **`403`** Forbidden (нет прав), `404` Not Found, `500` Internal Server Error, `503` Service Unavailable.",
          "**GitHub Actions CI/CD:** параллельные джобы идут одновременно → общее время = **`max(t1, t2) + t_downstream`**. Если джоба падает на шаге `k`, оставшиеся её шаги пропускаются, независимая параллельная джоба **дорабатывает до конца**, а джобы с `needs:` на упавшую пропускаются целиком (`0` шагов)."
        ]
      },
      {
        "title": "3. Словарь для Term-вопросов (точные названия API и пропов)",
        "badge": "Точные термины",
        "bullets": [
          "**HTML / CSS / Figma:** `main` (единственный главный контент), `border-box` (`box-sizing`), `gap` (отступ между flex/grid), `align-items` (cross axis), `min-width` (mobile-first `@media`), `var` (`var(--color-primary)`), `Auto layout` (Figma → Flexbox), `Instance` (копия Component в Figma), `Variants` (состояния → props), `Mockup` (этап с реальными цветами/шрифтами после Wireframe).",
          "**React & Router:** `className`, `htmlFor`, `Fragment` (`<>...</>`), `key`, `useState`, `useRef`, `createContext`, `useContext`, `Outlet`, `NavLink` (вешает `.active`), `useParams`, `MemoryRouter` (для тестов с `initialEntries`).",
          "**Формы и Тесты:** `defaultValue` / `defaultChecked` (uncontrolled старт), `FormData`, `onBlur` (уход из поля), `preventDefault`, `aria-describedby` (связь поля с текстом ошибки), `refine` (кросс-полевая проверка в Zod), `onTouched` (режим React Hook Form: ошибка на blur + сброс сразу при правке), `getByRole` (приоритет #1 в RTL), `setupFiles` (в `vite.config.ts` для `setupTests.ts`).",
          "**React Native & Expo:** `View`, `Text`, `Pressable`, `TextInput`, `Image`, `FlatList`, `SafeAreaView`, `hitSlop` (расширение невидимой зоны касания), `Hermes` (JS-движок RN), `JSI` (прямые вызовы нативного кода без bridge), `useLocalSearchParams` (Expo Router).",
          "**HTTP, TanStack Query & Storage:** `ok` (`response.ok`), `PATCH` (частичное обновление), `AbortController` (отмена `fetch`), `QueryClientProvider`, `queryKey`, `staleTime`, `isPending`, `useMutation`, `invalidateQueries`, `AsyncStorage`, `stringify` (`JSON.stringify`), `sessionStorage`, `CORS`, `WebSocket`.",
          "**Auth, Security, Vitals & Git:** `Bearer` (`Authorization: Bearer`), `payload` (средний сегмент JWT), `HttpOnly`, `XSS`, `Content-Security-Policy`, `LCP` (крупнейший видимый элемент), `.gitignore`."
        ]
      },
      {
        "title": "4. Сравнительные таблицы «Не перепутай»",
        "badge": "Ключевые отличия",
        "bullets": [
          "**Native vs React Native vs Flutter vs Web:** **Native** (Kotlin/Swift) — 2 кодовые базы, первым получает новые OS API, самый быстрый старт; **React Native** (TS + React + Expo) — 1 база, настоящие нативные вьюхи; **Flutter** (Dart) — 1 база, свой движок рисует пиксели (pixel-identical); **Web / PWA** — доступ по URL, индексируется Google, мгновенные обновления без сторов.",
          "**Flexbox vs Grid:** Flexbox = **1 ось** (навбары, группы кнопок, строка карточек); Grid = **2 оси** одновременно (дашборды, галереи, каркас страницы). В жизни комбинируют: Grid для скелета, Flexbox внутри карточек.",
          "**Controlled vs Uncontrolled формы:** Controlled (`value` + `onChange`) — значение в React state, 1 рендер на клавишу (нужно для живого поиска, форматирования, счётчиков); Uncontrolled (`defaultValue` + `FormData`/`ref`, как внутри React Hook Form) — значение в DOM, 0 рендеров при наборе.",
          "**React Router v8 vs Expo Router:** в вебе пакет `react-router` (НЕ `react-router-dom`!), `<Link to=\"...\">`, `useParams()`, `<Navigate to=\"...\" replace />`; в Expo Router файловая маршрутизация в `app/`, `<Link href=\"...\">`, `useLocalSearchParams()`, `router.push/replace`, `<Redirect href=\"...\" />`.",
          "**`ScrollView` vs `FlatList`:** `ScrollView` монтирует ВСЕ элементы сразу (только короткие экраны вроде формы или деталей события); `FlatList` виртуализирует длинные списки (`data`, `renderItem`, `keyExtractor` возвращает `string`, `ListEmptyComponent`, `refreshing`/`onRefresh`, `numColumns` + `key={cols}`).",
          "**`fetch` vs Axios vs TanStack Query:** `fetch` (встроен) не реджектит 404/500 и не парсит JSON сам; Axios (npm) реджектит 4xx/5xx и парсит JSON; **TanStack Query** — НЕ HTTP-клиент, а менеджер серверного состояния (кэш, `isPending`/`isFetching`/`isError`, дедупликация, ретраи, `invalidateQueries`).",
          "**Локальные хранилища:** `AsyncStorage` (RN, нешифрованные строки, async Promises, в вебе → `localStorage`), `expo-secure-store` (Keychain/Keystore, шифрованный для токенов, в вебе НЕ работает), `expo-sqlite` (тысячи строк, SQL `WHERE`/сортировка), `localStorage` (веб, синхронный, переживает закрытие вкладки), `sessionStorage` (веб, 1 вкладка), `IndexedDB` (веб, большие объёмы/офлайн).",
          "**Cookies (`HttpOnly` / `Secure` / `SameSite`):** `HttpOnly` = защита от кражи через JS (`document.cookie` / XSS, браузер при этом всё равно шлёт cookie в запросах!); `Secure` = только по HTTPS; `SameSite=Lax/Strict` = защита от CSRF.",
          "**Core Web Vitals:** **LCP** = загрузка самого крупного видимого элемента; **INP** = задержка отклика на клик/ввод; **CLS** = прыжки макета при загрузке (лечится явными `width`/`height`/`aspect-ratio`).",
          "**Debounce vs Throttle:** **Debounce** ждёт тишину `300ms` после последнего нажатия и шлёт 1 запрос (поиск); **Throttle** пропускает не чаще 1 вызова раз в `N` мс (скролл/ресайз)."
        ]
      },
      {
        "title": "5. Что именно ты делал в iwamad-mobile (Weeks 8–14) и iwamad-practice",
        "badge": "Твои PR #1–#7",
        "bullets": [
          "**Weeks 1–7 (`iwamad-practice`):** W1–2 профиль HTML5/CSS/Box Model/Flex/Grid/Tailwind/Vite; W3 React+TS компоненты (`Header`, `ProfileCard`, `Footer`, `SkillBadge` + `useState` + `.map`/`key`); W4 React Router v8 (`Layout`+`Outlet`, `NavLink`, `404.html` `postbuild`), `LikesContext`, первый тест Vitest+RTL (`jsdom`); W5 Figma handoff + `tokens.css` (починил контраст `color/text-muted` с `#9ca3af` `2.54:1` на `#4b5563` `7.56:1`!) + `ui/Button`, `Card`, `Tag`; W6 `/register` (5 controlled полей, `TextField` с `aria-invalid`/`aria-describedby`, чистый `validateRegistration` + 8 тестов); W7 `/events` + `/events/:eventId` + `validateSignup` (всего 16 тестов) + route guard `<RequireSignIn />` в `iwamad-sis2-blog`.",
          "**Week 8 (`iwamad-mobile` PR #1):** scaffold Expo, `Hello, World!` + `Pressable` счётчик лайков, экспорт в веб (`react-native-web`) + `docs/.nojekyll` на GitHub Pages.",
          "**Week 9 (PR #2):** переход на Expo Router (`app/_layout.tsx` с `<Stack>`, `app/index.tsx`, `app/events/index.tsx` с `TextInput` поиском и `FlatList`, `app/events/[id].tsx` с `useLocalSearchParams`, `app/+not-found.tsx`).",
          "**Week 10 (PR #3):** `public/api/events.json` на Pages, `src/lib/api.ts` (`fetch` + проверка `!response.ok`), `QueryClient` вне компонента в `_layout.tsx`, `useEvents` (`queryKey: ['events']`, `staleTime: 60_000`), состояния `isPending`/`isError`/retry и pull-to-refresh (`isRefetching` + `refetch`).",
          "**Week 11 (PR #4):** `savedStorage.ts` (`AsyncStorage` + `null` check + `try/catch` вокруг `JSON.parse`), `useSavedIds.ts` (чтение в `useEffect(..., [])`, запись в `toggleSaved`), сторонний API `date.nager.at` (`useHolidays` с `queryKey: ['holidays', year]`, `staleTime: 24h`, fail-soft `HolidayNote`), `<GestureHandlerRootView>` + `ReanimatedSwipeable` + Reanimated (`FadeIn`, `FadeOut`, `LinearTransition`, `ZoomIn`) + `onLongPress` дублёр.",
          "**Week 12 (PR #5):** Firebase Realtime Database (`database.rules.json` append-only `!data.exists()` и `text <= 200`), `chat.ts` (`push` + `serverTimestamp()` + `DEVICE_ID`, `onValue` + `orderByChild('sentAt')` + `limitToLast(50)`), `useChat.ts` (`return unsubscribe` + `useRef(seenIds)` чтобы не слать уведомления за историю и свои сообщения), `notifications.ts` (`expo-notifications` с проверкой `Platform.OS !== 'web'`).",
          "**Week 13 (PR #6):** Firebase Auth (`auth.ts`, `authPersistence.ts` vs `authPersistence.native.ts` с `AsyncStorage`, `AuthContext.tsx` с `onAuthStateChanged` + 3 статуса `'loading' | 'signed-in' | 'signed-out'`, `login.tsx`, `account.tsx` с `<Redirect href=\"/login\" />`), `jwt.ts` (Base64URL-декодер `exp`), строгие правила в `database.rules.json` (`auth != null`, `uid === auth.uid`, `author` из `auth.token.email`, `sentAt === now`).",
          "**Week 14 (PR #7):** перенос Firebase-конфига в `.env` (gitignored) + `.env.example`, удаление `docs/` из Git, CI/CD `.github/workflows/deploy.yml` (`npm ci` → `npx tsc --noEmit` → `npm run export:web` с `vars.EXPO_PUBLIC_` → `upload-pages-artifact` → `deploy`), `asyncRoutes` в `app.json` (route splitting), `memo(EventRow)` + вынос `openEvent` + `useCallback(toggleSaved)` (`Renders: 4 → 0`), замер Lighthouse."
        ]
      }
    ]
  },
  {
    "id": "theory-iwamad",
    "tag": "IWaMAD · Web & Mobile",
    "title": "Interactive Web & Mobile App Development — Полный конспект (Weeks 1–14)",
    "subtitle": "Подробная теория по всем 4 блокам экзамена и 7 вариантам: Web/React/Figma/Forms, Mobile/Expo, Data/Storage/Realtime, Auth/Security/CI-CD",
    "sections": [
      {
        "title": "1. Введение, Типы приложений, Интерактивность и Git",
        "badge": "Week 1 · Part A",
        "bullets": [
          "**Static vs Interactive:** в статическом контенте (PDF-брошюра, информационная страница) информация идёт в одну сторону — пользователь читает, страница не отвечает. В **интерактивном приложении** (чат, трекер доставки) пользователь действует → система видимо отвечает → состояние (state) меняется.",
          "**Три пути разработки:** (1) **Native** (Kotlin/Java для Android, Swift для iOS) — лучшая производительность, полный доступ к железу, нативный вид, первыми получают новые OS API, но 2 кодовые базы и выше стоимость; (2) **Hybrid / Cross-platform** (React Native, Flutter) — 1 общая кодовая база, почти нативная скорость, быстрее релиз на обе платформы, но бывают платформенные нюансы; (3) **Web-based** — доступ по URL без App Store / Google Play, **мгновенные обновления без ревью**, индексация в Google, но ограниченный доступ к железу и офлайн требует доп. настройки.",
          "**PWA (Progressive Web App):** остаётся веб-приложением по URL (без сторов), но может устанавливаться на главный экран прямо из браузера и работать офлайн (через Service Worker и кэш).",
          "**Как выбрать стек (Week 1 & Week 8):** про-видеоредактор или банк с day-1 поддержкой новой iOS-фичи → **Native**; стартап из 5 человек (или веб-команда на React) за 2–6 месяцев на оба стора → **Hybrid / React Native (Expo)**; игровое приложение с pixel-identical кастомной анимацией везде → **Flutter**; заметки с установкой из браузера → **PWA**; список кампусных событий, который должен находиться в Google → **Web-приложение (без стор-приложения)**.",
          "**4 принципа хорошей интерактивности (Week 1):** (1) **Responsiveness & Feedback** — мгновенный видимый отклик на действие (спиннер, смена кнопки, сообщение; тишина заставляет думать, что всё сломалось); (2) **Predictability & Consistency** — один и тот же жест даёт одинаковый результат на всех экранах (свайп влево не должен удалять на одном экране и архивировать на другом); (3) **User Control & Freedom** — выход из любого сценария (undo, back, cancel; форма, стирающая все поля при ошибке в одном без пояснения, ломает **Feedback** и **User Control**!); (4) **Accessibility** — клавиатура, скринридеры, достаточно крупные зоны нажатия.",
          "**Git Core Loop:** `git init` (создать репо) → `git add <file>` (поместить изменения в **staging area** — ещё НЕ коммит и НЕ пуш!) → `git commit -m \"...\"` (сохранить подписанный локальный снапшот) → `git push` (отправить коммиты на GitHub). Ветки `week-0X` + Pull Request в `main` изолируют изменения каждой недели."
        ]
      },
      {
        "title": "2. HTML5, CSS Box Model, Flexbox, Grid, Tailwind и Vite",
        "badge": "Week 2 · Part A",
        "bullets": [
          "**Семантический HTML5:** `<header>` и `<nav>` (шапка и навигация, обычно по разу на страницу), `<main>` (единственное основное содержимое документа), `<section>` и `<article>` (тематические блоки и самостоятельные записи), `<footer>` (подвал с контактами и копирайтом).",
          "**CSS Box Model (`content → padding → border → margin`):** `padding` — отступ **внутри** рамки (показывает фон элемента); `border` — видимая граница; `margin` — прозрачный внешний отступ **снаружи** рамки до соседей (`margin` никогда не входит в `border-box`, а у flex-элементов соседние `margin` не схлопываются!).",
          "**`content-box` vs `border-box`:** по умолчанию в CSS действует `box-sizing: content-box` — `width` задаёт только контент, поэтому видимая ширина border-box = `width + 2 × padding_horiz + 2 × border_horiz`. При `box-sizing: border-box` `width` уже включает `padding` и `border`, а ширина контента = `width − 2 × padding_horiz − 2 × border_horiz`. В сокращении `padding: 16px 24px` первое число = верх/низ, второе = **лево/право**!",
          "**Flexbox (1 измерение — строка или столбец):** `display: flex`, `flex-direction` (`row` по умолчанию в вебе, `column` по умолчанию в React Native!), `justify-content` **всегда** управляет **главной осью (main axis)**, `align-items` — **поперечной (cross axis)**. При `flex-direction: column` главная ось вертикальная → `justify-content` двигает вверх-вниз! `gap` добавляет промежутки строго **между** элементами (для `N` детей всегда `N − 1` промежутков), не добавляя отступов по внешним краям.",
          "**CSS Grid (2 измерения — строки и колонки одновременно):** `grid-template-columns: repeat(3, 1fr)` и `grid-template-rows: repeat(2, 100px)` задают явную сетку из `3 × 2 = 6` ячеек. Доли `fr` делят пространство, оставшееся после вычета `padding` (при `border-box`), `(N − 1) × gap` и фиксированных колонок (`px`). Адаптивная сетка без media queries (Week 7): `grid-template-columns: repeat(auto-fill, minmax(200px, 1fr))` — число колонок `k` равно наибольшему целому, для которого `k × 200 + (k − 1) × gap ≤ внутренняя_ширина`.",
          "**Vanilla JS, Tailwind CSS и Vite:** в чистом JS страница оживает без перезагрузки через `document.querySelector(...)` и `addEventListener('click', ...)`. **Tailwind CSS** — utility-first подход: готовые атомарные классы (`p-4 rounded-lg`) пишутся прямо в разметке вместо придумывания семантических классов в отдельном CSS-файле. **Vite** даёт мгновенный dev-сервер, **HMR (Hot Module Replacement)** — подмена изменённых модулей в браузере без полной перезагрузки и потери state — и единую оптимизированную production-сборку (`npm run build`)."
        ]
      },
      {
        "title": "3. React, TypeScript, JSX, State, Hooks и правила react.dev",
        "badge": "Week 3 · Part A",
        "bullets": [
          "**Компоненты и JSX (5 отличий от HTML):** (1) один корневой элемент на `return` (или фрагмент `<>...</>` / `<Fragment>`, не добавляющий лишний `<div>` в DOM); (2) все теги закрываются, включая `<img />`, `<br />`, `<input />`; (3) `className` вместо `class`, `htmlFor` вместо `for` (зарезервированные слова JS); (4) в `{ }` допустимы только **выражения** (тернарник `? :`, `&&`, `.map()`), а НЕ инструкции `if`/`for`; (5) события в `camelCase` (`onClick={handleClick}` — передаём ссылку на функцию! Запись `onClick={handleClick()}` вызовет её сразу во время рендера!). Имя кастомного компонента обязано начинаться с **Заглавной** буквы (`<ProfileCard />`), иначе `<profileCard />` воспримется как HTML-тег.",
          "**Поток данных и TypeScript-контракты:** данные текут **сверху вниз** через read-only `props` (компонент не мутирует props), события поднимаются **снизу вверх** через callback-пропы. В TypeScript `?` (`avatarUrl?: string`) означает необязательный проп (`string | undefined`, его можно опустить; `null` при strict-режиме не допускается, и дефолт `\"\"` сам не подставляется). Запрещено использовать `any`: он отключает проверки компилятора, и опечатки/неверные типы взрываются в рантайме.",
          "**`useState`, иммутабельность и батчинг (`react.dev`):** `useState` возвращает `[value, setter]`. Локальная `let count = 0; count++` меняет число в памяти, но React не получает сигнала к ре-рендеру. Мутация массива на месте (`skills.push('React'); setSkills(skills)`) тоже не вызывает ре-рендер, потому что `Object.is` видит ту же самую ссылку — нужен новый массив `[...skills, 'React']`. Значение state фиксировано как снимок внутри одного рендера: три вызова `setLikes(likes + 1)` дадут `+1`, а три `setLikes(c => c + 1)` дадут `+3`. В цепочке `setCount(count + 1); setCount(c => c × 2); setCount(count + 5)` последний вызов перезапишет очередь значением `count + 5`!",
          "**Списки, `key`, условный рендер и сброс состояния:** `.map()` превращает массив данных в массив компонентов. Проп `key` (уникальный среди соседей, стабильный `item.id`, а НЕ индекс массива!) нужен, чтобы при вставке/удалении/сортировке React не перепутал внутреннее состояние элементов. Смена `key` на компоненте (`<ProfileEditor key={userId} />`) заставляет React размонтировать старый экземпляр и смонтировать свежий с чистым state! Ловушка условного рендера: `{skills.length && <List />}` при пустом массиве выведет на экран цифру **`0`** — используй `skills.length > 0 && ...` или тернарник.",
          "**Rules of Hooks, чистота рендера и `useRef`:** хуки вызываются только на верхнем уровне компонента/кастомного хука — **нельзя** вызывать `useState`/`useQuery` внутри `if`, циклов или вложенных функций, потому что React сопоставляет хуки строго по порядку вызова между рендерами! Тело компонента должно быть **чистым** (без побочных эффектов и мутаций внешних переменных — в Strict Mode React намеренно вызывает рендер дважды). Хук **`useRef`** хранит изменяемый `{ current }` между рендерами **без** вызова ре-рендера (для DOM-ссылок, таймеров, `seenIds` в `useChat`).",
          "**`useEffect` и порядок cleanup (`react.dev`):** `useEffect` запускается **после** отрисовки (paint) браузера. Если забыть массив зависимостей — эффект запускается после каждого рендера (риск бесконечного цикла!). Когда зависимость (например `roomId`) меняется с `\"general\"` на `\"react\"`, React сначала коммитит новый рендер, затем запускает **cleanup предыдущего эффекта** (со старым `\"general\"`), и только потом запускает новый эффект (`\"react\"`)."
        ]
      },
      {
        "title": "4. React Router v8, Context API, Vitest и публикация SPA",
        "badge": "Week 4 · Part A",
        "bullets": [
          "**SPA + React Router v8:** пакет называется строго **`react-router`** (туториалы с `react-router-dom` относятся к v7 и старше!). При клике по `<Link to>` / `<NavLink to>` URL меняется без запроса нового HTML — роутер подменяет нужный компонент, сохраняя состояние выше по дереву; `<NavLink>` дополнительно вешает класс `.active` на текущую страницу (внешние ссылки и `mailto:` остаются обычными `<a href>`, т.к. `<a href>` для внутренних путей делает полную перезагрузку и стирает state!).",
          "**Маршруты и общий `<Layout />`:** `<Layout />` рендерит `<Header />`, `<Outlet />` (слот для совпавшего дочернего маршрута) и `<Footer />`. Типы маршрутов: `index` (точный путь родителя, например `/` или `/dashboard`), статический (`skills`), динамический (`skills/:id` — совпадает ровно с **одним** сегментом; `/skills/42/edit` попадёт в catch-all маршрут!), catch-all (`path=\"*\"` → `<NotFoundPage />`). Хук `useParams()` всегда возвращает **строки** → сравнивай с числовыми ID через `Number(id)`.",
          "**Три вида состояния и Context API:** (1) **Local** (`useState`) — нужно одному компоненту (открыт ли dropdown, текст поля); (2) **Shared** (Context API / Zustand / Redux Toolkit) — нужно далёким компонентам (тема, вошедший юзер, лайки в Header); (3) **Server** (TanStack Query) — копия данных с сервера (события, погода). Три шага Context: (1) `createContext<LikesValue | null>(null)`; (2) `<LikesContext value={{ likes, addLike }}>` (в React 19 можно без `.Provider`) ставится **над `<Routes>`**, иначе при переходе со страницы провайдер размонтируется и состояние обнулится (но при `F5` Context всё равно сбросится в `0` — для переживания рефреша нужен Storage!); (3) `useContext` внутри кастомного хука `useLikes()`, который кидает понятную ошибку вне провайдера и сужает тип для TS.",
          "**Пирамида тестирования и Vitest + RTL:** внизу много быстрых **Unit**-тестов (чистая функция), посередине **Component**-тесты (render/click/check в `jsdom`), наверху мало медленных **E2E**-тестов в реальном браузере. Роли инструментов: **Vitest** — test runner, **React Testing Library** — рендер и запросы, **jsdom** — эмуляция DOM в Node.js, **@testing-library/jest-dom** — матчеры (`toHaveTextContent`, `toBeInTheDocument`), подключаемые в `vite.config.ts` через `setupFiles: './src/setupTests.ts'`.",
          "**Анатомия теста (Arrange → Act → Assert) и запросы RTL:** «тест без Act и реального Assert ничего не доказывает» (простой `render()` останется зелёным даже при сломанной кнопке). Приоритет запросов (как видит юзер и скринридер): 1) **`getByRole`**, 2) `getByLabelText`, 3) `getByText`, 4) `getByTestId` (крайний случай; по CSS-классам не ищем!). Чтобы проверить, что элемента **нет** в DOM (`expect(...).not.toBeInTheDocument()`), используй **`queryByText` / `queryByRole`** (возвращают `null`), т.к. `getByText` / `getByRole` сразу бросят исключение! Для тестирования маршрутов оборачивай в `<MemoryRouter initialEntries={['/drafts']}>`.",
          "**Публикация React SPA на GitHub Pages:** в `vite.config.ts` обязательно задают `base: '/имя-репо/'` (иначе `index.html` загрузится, но `/assets/index-....js` отдаст 404 и страница будет белой!) и `build: { outDir: 'docs' }`, в `main.tsx` — `<BrowserRouter basename={import.meta.env.BASE_URL}>`, а `postbuild` копирует `docs/index.html` в `docs/404.html`, чтобы F5 на глубоком маршруте `/skills` запускал React-приложение, а не стандартную 404 GitHub."
        ]
      },
      {
        "title": "5. UX/UI, Figma → Code, Дизайн-системы, WCAG 2.2 AA и Responsive",
        "badge": "Week 5 · Part A",
        "bullets": [
          "**UX vs UI:** **UX (User Experience)** отвечает «смог ли человек выполнить задачу?» (измеряется наблюдением: успех, время, ошибки — может пройти даже на «простом» сером экране). **UI (User Interface)** отвечает «что пользователь видит и нажимает?» (вёрстка, типографика, цвета, контролы, состояния hover/focus/disabled/loading — оценивается по консистентности и ясности).",
          "**6 принципов UX, которые можно проверить:** (1) **Feedback** (лайк меняется на каждый клик); (2) **Consistency** (один компонент `Button`); (3) **Hierarchy** (главное действие визуально доминирует — 1 primary-кнопка на экран; одинаковые синие кнопки «Read more» и «Delete» рядом ломают Hierarchy!); (4) **Proximity** (связанные элементы рядом — заголовок, дата и теги поста в одной группе; оторванная вниз дата ломает Proximity!); (5) **Where am I?** (`.active` у `NavLink`); (6) **Recovery** (путь назад при ошибке: undo, 404 со ссылкой на главную).",
          "**5 этапов от идеи до кода и юзабилити-тест:** `Sketch (бумага) → Wireframe (серые блоки — специально без цветов, чтобы не спорить о бренде, а обсуждать структуру и flow!) → Mockup (реальные цвета и шрифты) → Prototype (кликабельные экраны) → Code`. Стоимость переделки растёт на каждом этапе. **Usability testing за 5 минут:** дай задачу (не тур), молчи и проси думать вслух (как только подсказал — тест окончен!), записывай наблюдаемые **действия и неожиданности** (полезно: «нажали на заголовок вместо Read more»; бесполезно: «им понравилось, дизайн чистый»). **5 пользователей** находят большинство крупных проблем.",
          "**Figma → Code (прямой словарь):** `Frame` ↔ компонент страницы/`<section>`; **`Auto layout`** (direction, gap, padding, alignment) ↔ **Flexbox**; `Component` (нарисуй один раз) ↔ `function Card() {}`; **`Instance`** (копия, наследующая изменения от оригинала) ↔ `<Card />` в JSX; **`Variant / property`** ↔ **Props** (`variant=\"primary\"`); `Variable` (`color/primary`) ↔ CSS custom property (`--color-primary`, слэш `/` меняется на дефис `-` в `:root` и читается через `var(--color-primary)`); `Prototype link` ↔ маршрут и `<Link>`. Разработчик дорабатывает то, что дизайн упустил: контраст, фокус, empty и error состояния.",
          "**Дизайн-система (4 слоя снизу вверх):** `Tokens (colour, spacing, radius, type) → Components (Button, Card, Tag) → Patterns (post list, navbar) → Pages`. В компонентах **запрещены сырые hex-цвета** — только `var(--...)`, чтобы смена одного токена перекрашивала всё приложение, а тёмная тема сводилась к подмене значений тех же токенов.",
          "**Доступность WCAG 2.2 Level AA (5 проверок) и Mobile-First:** (1) **Contrast:** обычный 16px текст ≥ **`4.5 : 1`**, крупный текст и границы контролов ≥ **`3 : 1`** (в твоём PR #5 ты чинил `#9ca3af` на белом с `2.54:1` на `#4b5563` `7.56:1`!; белый на `#3B82F6` ≈ `3.7:1` — fail для 16px, pass для крупного; белый на `#1D4ED8` ≈ `6.7:1` — pass!); (2) **Keyboard:** всё работает по Tab/Enter с видимым focus (а `<div onClick>` невидим для скринридера, Tab и `getByRole('button')`!); (3) **Target size:** минимум **`24 × 24` px** по AA, комфортно для тача **`44 × 44` px**; (4) **Names:** `alt` у картинок, `<label>` у инпутов, понятные тексты ссылок вместо «click here»; (5) **Not colour alone:** подчёркивать ссылки, дублировать цвет иконкой/текстом. **Mobile-first:** базовый CSS под узкий экран, расширение через `@media (min-width: ...)`, точки слома там, где ломается контент, и гибкие единицы (`%`, `fr`, `max-width`)."
        ]
      },
      {
        "title": "6. Формы, Валидация (Zod / RHF) и 7 слоёв архитектуры",
        "badge": "Weeks 6–7 · Part A",
        "bullets": [
          "**4 задачи формы и нативный HTML `<form>`:** `Collect (values) → Check (validate) → Tell (errors) → Send (onSubmit)`. Обычный HTML `<form>` бесплатно даёт отправку по Enter, нужную клавиатуру на телефоне (`type=\"email\"`), autofill и `required`/`minlength`/`pattern`, но не умеет сравнивать два поля (`confirmPassword !== password`), показывает по одной ошибке за раз и не даёт управлять дизайном и временем показа. В `onSubmit` обязателен **`event.preventDefault()`** (иначе браузер перезагрузит страницу).",
          "**Controlled vs Uncontrolled:** в **Controlled** (`value` + `onChange`) значением владеет React state (1 рендер на клавишу; для форматирования вроде `.toUpperCase()`, живых счётчиков и валидации; чекбокс использует **`checked`** + `e.target.checked`). В **Uncontrolled** (`defaultValue` для текста и `defaultChecked` для чекбокса, без `value`/`onChange`) значением владеет DOM (0 рендеров при наборе; на submit читают через `new FormData(event.currentTarget)` или `ref`). Выбирай по вопросу: «нужно ли значение до нажатия Submit?». **React Hook Form** (`register('email')`) использует uncontrolled инпуты под капотом, сокращая ре-рендеры.",
          "**4 вида правил валидации + чистая функция:** (1) **Required** — обязательно `.trim()`, иначе `\"   \"` пройдёт проверку длины; (2) **Format** — проверка `.includes('@')` пропустит `aliya@example` без домена; (3) **Length / range** — «at least 8» обязано принимать ровно 8 (`< 8`, а НЕ `<= 8`!), для билетов проверять целое число (`1.5`, `0`, `seatsLeft + 1` должны падать); (4) **Cross-field** (`confirmPassword !== password`) — требует всю форму целиком; (5) **Server-only** («занят ли email?»). `validate(values)` — чистая функция без React/DOM: вычисляется на каждом рендере (ошибки **никогда** не хранят в `useState({})`, чтобы не протухали!), валидность проверяется через **`Object.keys(errors).length === 0`** (НЕ `if (errors)` — пустой `{}` в JS является truthy!).",
          "**Момент показа ошибки и доступность форм:** показывать ошибку на первой букве (`onChange`) — слишком рано; правильно показывать на **`onBlur`** (уход из поля) или **`onSubmit`**, а убирать мгновенно после исправления: `touched[field] || submitAttempted ? errors[field] : undefined` (в React Hook Form это `mode: 'onTouched'`). Доступный инпут: видимый `<label htmlFor=\"...\">` (placeholder НЕ заменяет label!), `aria-invalid=\"true\"`, `aria-describedby` → `id` текста ошибки, понятная подсказка «как исправить» (не «Invalid input»), сохранение набранного текста и **активная** кнопка Submit (отключённая кнопка не может объяснить, чего не хватает).",
          "**Zod и инструменты форм:** в Zod правила и TypeScript-типы описаны в одном месте (`type Values = z.infer<typeof schema>`) и не могут разойтись, кросс-полевые проверки пишутся через `.refine((v) => ..., { path: [...], message: '...' })`, и ту же схему можно запускать на сервере! **Клиентская валидация — для UX, серверная — для безопасности** (любой может обойти JS через DevTools/`curl`). Для серверных форм в React 19 существуют `<form action={fn}>` + `useActionState`.",
          "**7 слоёв архитектуры, структура папок и защита маршрутов (Week 7):** слои `Markup & CSS → Design system → Components → Routing → State → Forms & validation → Tests & publishing` читаются **снизу вверх при сборке** и **сверху вниз при отладке**. Папки: `src/pages/` (1 файл на маршрут), `src/components/` (части страниц: `Header`, `PostCard`), `src/components/ui/` (только на токенах: `Button`, `Card`, `Badge`, `TextField`), `src/data/` (типизированные массивы), `src/lib/` (чистые функции + их тесты), `src/context/` (провайдеры), `src/styles/` (`tokens.css`). **Лестница размещения состояния** (иди сверху вниз, стоп на первом «да»): 1 компонент → `useState`; 2 соседа (siblings) → **lift state up** к общему родителю; далёкие компоненты → Context; что на экране → URL; данные сервера → TanStack Query; пережить refresh → Storage. **Защита маршрута:** `<RequireSignIn />` проверяет `signedIn` до рендера и возвращает `<Outlet />` или `<Navigate to=\"/signin\" replace />` (`replace` не даёт кнопке Back зациклить редирект)."
        ]
      },
      {
        "title": "7. Mobile, React Native (New Architecture), Expo Router и Жесты",
        "badge": "Weeks 8–9 · Part B",
        "bullets": [
          "**Android vs iOS (две экосистемы):** **Android** (Google, открытая база, множество производителей) — Kotlin (ранее Java), Jetpack Compose, Android Studio и Android Emulator на Windows/macOS/Linux, Google Play + сторонние сторы и прямая установка APK. **iOS** (Apple, один производитель) — Swift (ранее Objective-C), SwiftUI, Xcode и iOS Simulator **только на macOS**, App Store с ручным ревью. **6 перемен при уходе из браузера:** дистрибуция через сторы (юзеры обновляются сами), разрешения на камеру/геолокацию/уведомления, тач без hover (цели ≥ 44 pt), навигация стеком без адресной строки, офлайн — норма, вырезы (notch / home indicator) и размеры от мини-телефона до планшета.",
          "**Как рисуется экран (Native vs React Native New Architecture vs Flutter):** **Native** компилирует Kotlin/Swift → нативные вьюхи. **React Native** гонит TSX через JS-движок **`Hermes`** → **`JSI`** (прямые синхронные вызовы нативного кода, старый асинхронный JSON-мост удалён!) → настоящие нативные вьюхи; **`Fabric`** — синхронный рендерер UI, **`TurboModules`** — ленивая загрузка нативных модулей (только при первом вызове). **Flutter** компилирует Dart AOT и рисует каждый пиксель сам собственным графическим движком.",
          "**Expo и структура `iwamad-mobile`:** `npx create-expo-app` разворачивает TS-проект; **Expo Go** запускает его по QR-коду без Android Studio/Xcode/кабеля (Fast Refresh ~1 сек; если Wi-Fi блокирует LAN — `npx expo start --tunnel`); клавиши терминала CLI: `a` (Android Emulator), `i` (iOS Simulator — только на Mac!), `w` (веб через `react-native-web`, переводящий `<View>` в `<div>`). В проекте: `app.json` хранит метаданные Expo (имя, иконка, splash, `baseUrl`, плагины), `package.json` — зависимости и скрипты (`main: \"expo-router/entry\"`).",
          "**Соответствие Web → React Native:** `<div>` → `<View>` (не скроллится сам!), `<p>/<span>/<h1>` → `<Text>` (любой текст обязан быть внутри `<Text>`, а `<View>` не передаёт текстовые стили внутрь `<Text>`!), `<button onClick>` → `<Pressable onPress>` (также `onLongPress` ~500 мс, `style={({ pressed }) => ...}`, **`hitSlop`** для невидимого расширения зоны касания вокруг мелкой иконки; не путать с `pressRetentionOffset`!), `<input value onChange>` → `<TextInput value onChangeText>` (`onChangeText` сразу отдаёт строку `text`, без `e.target.value`!), `<img src>` → `<Image source>`, CSS → `StyleSheet.create` (Flexbox, **`flexDirection: 'column'` по умолчанию**, camelCase, числа без `px`, без CSS `@media` — вместо них `useWindowDimensions()`!).",
          "**Expo Router (файловая навигация):** `app/_layout.tsx` оборачивает экраны (`<Stack />`), `app/events/[id].tsx` создаёт динамический маршрут, `app/+not-found.tsx` — 404, папка в скобках `app/(tabs)/` — **route group** (общий `<Tabs />` layout без добавления `(tabs)` в URL!). Навигация: `<Link href=\"/events\" asChild>`, `router.push(...)` (кладёт в стек, нижние экраны остаются смонтированными со своим скроллом и state), `router.replace(...)` (заменяет текущий экран, чтобы Back после логина не возвращал на `/login`!), `router.canGoBack()` / `router.back()`, `<Redirect href=\"/login\" />`. Параметры читаются через **`useLocalSearchParams()`** (строки → `Number(id)`!), и `/events/banana` попадает в `[id].tsx`, НЕ в `+not-found.tsx`! Нижние вкладки **Tabs** хранят независимые стеки (переключение вкладки не делает `pop`).",
          "**Списки, Safe Area, клавиатура и анимации на UI-потоке:** `ScrollView` монтирует всех детей сразу (только для коротких экранов, на деталях события с чатом в `iwamad-mobile` стоит `keyboardShouldPersistTaps=\"handled\"`). **`FlatList`** виртуализирует длинные списки: `data`, `renderItem`, `keyExtractor` (строго возвращает **`string`**: `String(e.id)`!), `ListEmptyComponent`, `numColumns` (при динамической смене `cols` на повороте экрана добавляй **`key={cols}`** на `FlatList`, чтобы он чисто перемонтировался!). `SafeAreaView` (`react-native-safe-area-context`) бережёт UI от notch и home indicator; `KeyboardAvoidingView` поднимает нижний ввод над экранной клавиатурой. Жесты и анимации (`GestureHandlerRootView` + `ReanimatedSwipeable` + `react-native-reanimated`: `FadeIn`, `FadeOut`, `LinearTransition`, `ZoomIn`) работают на **нативном UI-потоке (60–120 fps)**, не зависая от JS, но невидимый свайп всегда дублируют видимой кнопкой или `onLongPress`."
        ]
      },
      {
        "title": "8. HTTP, fetch vs Axios, TanStack Query, Хранилища и CORS",
        "badge": "Weeks 10–11 · Part C",
        "bullets": [
          "**HTTP-методы, статусы и `fetch()`:** методы `GET` (чтение), `POST` (создание — статус **`201 Created`**), `PUT` (полная замена), **`PATCH`** (частичное обновление), `DELETE` (часто **`204 No Content`** с пустым телом — не вызывай `response.json()`!), `OPTIONS` (CORS preflight). Семейства статусов: `2xx` успех (`response.ok === true` строго для `200–299`), `3xx` редирект/кэш (`301`, **`304 Not Modified`** — тело пустое, бери кэш), `4xx` ошибка клиента (`400`, `401`, `403`, `404`), `5xx` ошибка сервера (`500`, `503`). Главная ловушка **`fetch()`**: он реджектит промис только при сетевом сбое, а на `404`/`500` резолвится → всегда проверяй `if (!response.ok) throw ...` (в отличие от **Axios**, который сам реджектит 4xx/5xx и сам парсит JSON). При `POST` с `JSON.stringify(payload)` обязательно указывай `headers: { 'Content-Type': 'application/json' }`, иначе уйдёт `text/plain`!",
          "**JSON, стирание типов TS и `AbortController`:** в строгом JSON только двойные кавычки `\"`, запрещены комментарии и trailing commas, а `JSON.parse` не превращает `\"2\"` в число и даты в `Date`. «A type is a promise, not a check»: `response.json()` типизирован как `Promise<any>`, а типы TypeScript стираются на этапе компиляции — если API сменил `[...]` на `{ events: [...] }`, сборка пройдёт, но в рантайме `data.filter` упадёт! При ручном `fetch` в `useEffect` быстрые переключения рождают race condition → отменяй предыдущий запрос через **`AbortController`** (`signal` + `controller.abort()` в cleanup) или используй TanStack Query.",
          "**TanStack Query (кэш, флаги, мутации и ретраи):** `const queryClient = new QueryClient()` создаётся **вне** компонента (иначе каждый ре-рендер стирает кэш!), корень оборачивается в `<QueryClientProvider client={queryClient}>`. В `useQuery({ queryKey: ['events'], queryFn: fetchEvents, staleTime: 60_000 })`: `queryKey` идентифицирует кэш (параметризованный `['holidays', year]` делит 1 запрос между всеми событиями одного года!). Флаги: **`isPending`** = `true`, пока кэша ещё нет (первая загрузка); **`isFetching`** = `true` при любом запросе (включая фон, пока старые данные остаются на экране); **`isRefetching`** + `refetch()` идут в `FlatList` (`refreshing={isRefetching}`, `onRefresh={() => refetch()}`). Дефолты: `staleTime = 0` (stale-while-revalidate), `gcTime = 5 мин` (считается **после** размонтирования последнего экрана), `retry = 3` с бэкоффом `1s + 2s + 4s = 7s`. Для зависимых запросов используй `enabled: Boolean(event)` (не `if` вокруг хука!). Для записи — **`useMutation`** + `queryClient.invalidateQueries({ queryKey: ['events'] })` в `onSuccess`.",
          "**Кэширование HTTP и `localhost` на телефоне:** `Cache-Control: max-age=600` (на GitHub Pages) задаётся в секундах (`600 ÷ 60 = 10` минут). URL `http://localhost:8081/...` работает на ноутбуке, но на реальном телефоне `localhost` — это сам телефон → нужен публичный URL (GitHub Pages) или LAN IP.",
          "**Локальное хранилище (`savedStorage.ts` и выбор API):** (1) **`AsyncStorage`** (RN, в вебе поверх `localStorage`) — нешифрованные строки `key → string`, все методы асинхронные (`getItem`, `setItem`, `removeItem` удаляет один ключ), требует `JSON.stringify`/`JSON.parse`. При первом запуске `getItem` даёт **`null`** (`JSON.parse(null) === null` → краш на `.includes()`!), а битый JSON роняет `JSON.parse` с `SyntaxError` → проверяй `if (text === null) return []` и оборачивай в `try/catch`! Чтобы не стереть данные при старте пустым `[]`, читай 1 раз в `useEffect(..., [])`, а пиши в `toggleSaved` (или ставь флаг `isLoaded`). (2) **`expo-secure-store`** — шифрованный iOS Keychain / Android Keystore для токенов (в статическом вебе недоступен). (3) **`expo-sqlite`** — тысячи структурированных записей, SQL `WHERE` и сортировка. (4) В вебе: синхронные `localStorage` (постоянный) и **`sessionStorage`** (живёт только 1 вкладку), а для больших объёмов/офлайна — **`IndexedDB`**.",
          "**Сторонние API, CORS и Fail Soft (`HolidayNote.tsx`):** браузерная сборка на GitHub Pages обязана соблюдать **CORS** (`Access-Control-Allow-Origin` от чужого API; кросс-доменные `POST` с `application/json` или `Authorization` дополнительно шлют браузерный preflight **`OPTIONS`**), хотя нативное мобильное приложение CORS не проверяет. Принцип **fail soft**: если второстепенный API (`date.nager.at`) упал, показываем спокойную пометку `\"Holidays unavailable\"`, а основной экран события остаётся полностью рабочим."
        ]
      },
      {
        "title": "9. Облачные бэкенды (Firebase RTDB), Realtime и Уведомления",
        "badge": "Week 12 · Part C",
        "bullets": [
          "**Статический JSON vs Cloud BaaS (Firebase / Supabase):** файл `events.json` на GitHub Pages работает только на чтение (`GET`). Облачный BaaS даёт базу с записью (`POST`, `PUT`/`PATCH`, `DELETE`), аутентификацию, realtime-синхронизацию и серверные правила доступа (Security Rules / RLS).",
          "**WebSockets vs Polling vs SSE:** опрос через `setInterval(fetch, 1000)` от тысяч клиентов создаёт лавину пустых HTTP-запросов. **WebSocket** держит постоянное двунаправленное (**full-duplex**) соединение — сервер мгновенно пушит новые сообщения только при изменениях (SSE работает только в одну сторону: сервер → клиент). Открытый WebSocket обязательно закрывают в cleanup-функции `useEffect`.",
          "**Живой чат на Firebase Realtime Database (твой `src/lib/chat.ts` и `useChat.ts`):** отправка — `push(ref(db, 'chats/' + eventId), { uid, author, text, sentAt: serverTimestamp(), deviceId: DEVICE_ID })` (`serverTimestamp()` ставит серверное время, которое клиент не может подделать!). Подписка — `query(ref(...), orderByChild('sentAt'), limitToLast(50))` + `onValue(chatQuery, onMessages, onError)`. **Критично:** `useEffect` обязан делать **`return unsubscribe`**, чтобы при закрытии экрана отписаться от `onValue`/`onSnapshot` и не плодить утечки памяти и дублирующиеся коллбэки!",
          "**Локальные vs Удалённые Push-уведомления (`notifications.ts`):** для локальных уведомлений в открытом приложении `expo-notifications` использует `Platform.OS !== 'web'`, `setNotificationHandler`, `requestPermissionsAsync()` и `scheduleNotificationAsync({ content, trigger: null })`. В `useChat.ts` твой `useRef<Set<string> | null>(null)` (`seenIds`) запоминает начальную историю без уведомлений и фильтрует свои сообщения (`message.deviceId !== DEVICE_ID`). Для **удалённых push-уведомлений**, когда приложение закрыто (WebSocket/onValue не работают!), обязательны 2 условия: **разрешение пользователя** и **push-токен устройства** (Expo / APNs / FCM), сохранённый на сервере.",
          "**Optimistic UI updates:** при лайке или закладке интерфейс обновляется мгновенно до ответа сервера (для ощущения нулевой задержки), но обязан иметь откат (**rollback** в `onError`), если сервер отклонил запись."
        ]
      },
      {
        "title": "10. Auth, JWT, Безопасность, Оптимизация и CI/CD",
        "badge": "Weeks 13–14 · Part D",
        "bullets": [
          "**Authentication (`401`) vs Authorization (`403`) и Firebase Auth:** Authentication проверяет **кто ты** (`401 Unauthorized`), Authorization — **что тебе можно** (`403 Forbidden`). В `iwamad-mobile` (Week 13): `AuthContext` подписывается на `onAuthStateChanged(auth, ...)` (с `return unsubscribe`!), ведёт 3 статуса `'loading' | 'signed-in' | 'signed-out'` (не редиректим на `/login`, пока `status === 'loading'`!). Персистентность разделена по платформам через суффикс Metro: `authPersistence.ts` (`browserLocalPersistence` для веба) и `authPersistence.native.ts` (`getReactNativePersistence(AsyncStorage)` для iOS/Android). В `authErrorMessage` ошибки `wrong-password` и `user-not-found` сведены в одно сообщение `'Wrong email or password'`, чтобы не выдавать, какие email зарегистрированы.",
          "**JWT (`header.payload.signature`), Access + Refresh и хранение:** заголовок **`Authorization: Bearer <token>`**. `payload` (как в твоём `src/lib/jwt.ts`) закодирован в **Base64URL (НЕ зашифрован!)** — любой может его декодировать (`exp` в секундах → умножай на `1000` для `Date.now()`). Подпись проверяет целостность (защиту от подделки). В stateless-системе удаление JWT из клиента не отзывает уже украденную копию до истечения `exp` — поэтому используют **короткоживущий access-токен** (напр. 15 мин) + **долгоживущий refresh-токен**. На мобильном токены шифруют в **`expo-secure-store`** (Keychain/Keystore), а не в `AsyncStorage`.",
          "**Серверные правила (`database.rules.json`) и безопасность веба:** публичный Firebase/Supabase client API key в клиентском бандле безопасен **только** при настроенных серверных правилах! В твоём Week 13 `database.rules.json` сервер проверяет токен сам: `\".write\": \"auth != null && !data.exists()\"`, `uid === auth.uid`, `author` совпадает с префиксом `auth.token.email`, `sentAt === now`, `text.length <= 200`. **Пароли** хранят как односторонний медленный хеш с уникальной случайной **солью** (**bcrypt / Argon2** — защита от rainbow tables; не SHA-256 и не обратимое шифрование!). **Cookies:** `HttpOnly` (прячет от `document.cookie` / XSS, браузер при этом продолжает слать cookie в запросах), `Secure` (только HTTPS), `SameSite=Lax/Strict` (защита от CSRF). **XSS:** JSX `{text}` экранирует теги (не вырезает санитайзером!), `dangerouslySetInnerHTML` вставляет сырой HTML; заголовок **`Content-Security-Policy` (CSP)** ограничивает источники скриптов. **SQL Injection:** только параметризованные запросы (prepared statements; JS template literals `${email}` — это такая же опасная склейка строк!). **CORS ≠ авторизация** (обходится через `curl`).",
          "**Секреты, `.env` и история Git:** переменные `VITE_` и `EXPO_PUBLIC_` вшиваются в открытый клиентский бандл — это публичная конфигурация, НЕ секреты (минификация JS тоже не прячет секреты!). `.env` всегда добавляют в **`.gitignore`**, коммитят только `.env.example`. Если секрет уже запушили в Git, удаление файла новым коммитом или `git rm --cached` НЕ стирает его из истории коммитов — пароль/ключ нужно немедленно **ротировать**.",
          "**Производительность, мемоизация, Code Splitting и Core Web Vitals:** бюджет 1 кадра = `floor(1000 ÷ fps)` → **`60 fps` = `16` мс**, **`120 fps` = `8` мс**, **`30 fps` = `33` мс**. **Code splitting** уменьшает начальный JS: в вебе `React.lazy` + `<Suspense>` (плюс content-хэши Vite `index-D4x9kL.js` для долгого кэширования и нехэшированный `index.html` для cache busting); в Expo Router (`app.json`) — `\"asyncRoutes\": { \"web\": true }`. **Мемоизация (PR #7 `Renders: 4 → 0`):** `React.memo(EventRow)` пропускает ре-рендер строки, только если ссылки props не изменились — поэтому `openEvent` вынесли наружу компонента, а `toggleSaved` обернули в `useCallback`! `useMemo` нужен только для реально тяжёлых вычислений (тысячи элементов), при размонтировании он сбрасывается. Поиск ускоряют **debouncing** (пауза `300ms` после последней буквы). **Core Web Vitals (Lighthouse):** **LCP** (крупнейший видимый элемент), **INP** (отклик на взаимодействие), **CLS** (сдвиги макета — лечим явными `width`/`height`/`aspect-ratio`).",
          "**CI/CD в GitHub Actions (твой `.github/workflows/deploy.yml`):** сборку `docs/` убрали из Git — теперь CI собирает её сам на каждый push! Шаги: `checkout` → `setup-node` (Node 22 + `cache: npm`) → **`npm ci`** (удаляет `node_modules`, ставит точно по `package-lock.json` **включая `devDependencies`**, падает при рассинхроне) → `npm run lint` (ESLint-проверка стиля и багов) → **`npx tsc --noEmit`** (проверка типов без генерации `.js` — `vitest run` типы сам не проверяет!) → `npm test` → `export:web` (с переменными `vars.EXPO_PUBLIC_`, секреты хранятся в `secrets.`, копия `index.html → 404.html`) → `upload-pages-artifact` → джоба `deploy` с `needs: build`. Параллельные джобы идут одновременно (`max(t1, t2)`), а при падении одной из зависимостей джоба с `needs:` пропускается полностью."
        ]
      }
    ]
  },
  {
    "title": "Утренняя экспресс-шпора перед файналом + ТОП-10 твоих ловушек",
    "subtitle": "Всё самое главное простыми словами: chmod/umask, подсети, папки, редиректы, команды, шорткаты, RHEL 10 (включая V6)",
    "sections": [
      {
        "title": "1. Личный ТОП-10 ловушек (на чём ты терял баллы в V1–V5)",
        "badge": "Утром прочитать",
        "bullets": [
          "**`load average` читается СПРАВА НАЛЕВО!** `6.40, 4.10, 2.00` = **1 мин, 5 мин, 15 мин** → было `2.00` → стало `6.40` → **РАСТЁТ!** Первое > последнего = растёт 📈; первое < последнего = падает 📉. Дели 1-е число на число CPU (`> 1` на ядро = очередь).",
          "**Редиректы `2>` vs `&>` vs `tee`:** скрыть **только ошибки** = `2> /dev/null` (`&>` скроет всё!). На экран **и** в файл = только **`| tee`** (`2>&1 | tee` для обоих потоков). `2>&1` для файла **ВСЕГДА в конце** (`> file 2>&1`, а `2>&1 > file` — ЛОЖЬ!).",
          "**`usermod -aG` vs `-G`:** `-G` без `-a` **СТИРАЕТ** все остальные доп. группы! Всегда **`usermod -aG wheel user`**. `-g` (маленькая) = primary, `-G` = supplementary. `gpasswd -d user grp` убирает только из группы (аккаунт НЕ удаляет!). `userdel` без `-r` оставляет `/home`.",
          "**`rpm` и `Flatpak`:** по имени **установленного** пакета → `-qa` (все), `-qi` (инфо), `-ql` (файлы), `-qc` (конфиги), `-qd` (доки). По **пути к файлу** → **`rpm -qf /etc/...`** (чей файл?), **`rpm -qpi ./file.rpm`** (инфо **неустановленного** `.rpm`!). В Flatpak: **`flatpak remotes`** = список реп, **`flatpak list`** = установленные приложения (`dnf` Flatpak не ставит!).",
          "**Ссылки `ln` vs `ln -s`:** **Hard (`ln`)** = один inode, тип `-`, счётчик ссылок растёт (`2`), **НЕЛЬЗЯ** на папки и другие диски. **Soft (`ln -s`)** = свой inode, тип **`l`**, **МОЖНО** на папки и другие диски, при удалении цели ломается.",
          "**Права `3770`, `T`, `X`, `umask`, удаление:** `4` = SUID (`-rwsr-xr-x`, буква `s` у владельца), `2` = SGID (наследовать группу), `1` = Sticky (`t`/`T` **в самом конце**, не удалять чужое) → `2 + 1 = 3` → **`3770`**. Большая `T` в `drwxrws--T` = нет `x` у `others`. Заглавная **`X`** (`chmod -R g+X`) = `x` только папкам. Зайти (`cd`) = бит **`x`**. Удалить чужой файл можно, если у тебя `rwx` на **родительскую папку** и нет sticky bit!",
          "**Кавычки и `{...}` vs `[...]`:** в пустой папке `touch f[1-3].txt` **НЕ сработает** (нужны фигурные `touch f{1..3}.txt` **без кавычек**!). Одинарные `'...'` блокируют ВСЁ; двойные `\"...\"` раскрывают `$VAR` и `$(cmd)`, но блокируют `{1..3}`.",
          "**Сети и `nmcli`:** `nmcli con mod` **не применяется**, пока не сделаешь **`nmcli con up <profile>`**! После ручной правки `.nmconnection` в `vim` → `nmcli con reload`, потом `nmcli con up`. `nmcli con down` просто опускает соединение (файл профиля НЕ удаляет!). Второй IP = **`+ipv4.addresses`** (без `+` старый сотрётся!). В `ss -tln` видишь `127.0.0.1:80` → слушает только loopback; `0.0.0.0:8080` → не тот порт!",
          "**SSH:** приватный ключ (`~/.ssh/id_ed25519`) **НИКОГДА** не копируют на сервер и держат с правами **`600`** (`~/.ssh` = `700`). Публичный ключ копируют через **`ssh-copy-id user@host`** в `~/.ssh/authorized_keys`. Сменился ключ сервера (`HOST IDENTIFICATION HAS CHANGED`) → **`ssh-keygen -R host`**. Файлы в **`/etc/ssh/sshd_config.d/*.conf`** перебивают `/etc/ssh/sshd_config` (`Include` вверху + **first-match-wins**)!",
          "**Пакеты, диски и сервисы:** репы DNF лежат в `/etc/yum.repos.d/` (именно `yum`, проверять через `dnf repolist`, НЕ `systemctl status dnf`!); `gpgcheck=0` в проде НЕ рекомендуется; `systemctl disable` без `--now` НЕ останавливает сервис; `systemctl reload` НЕ меняет PID; `systemctl mask` делает симлинк на **`/dev/null`** — сначала `systemctl unmask`, потом `enable --now`; `locate` быстрее `find`, но не видит новые файлы до **`updatedb`**; `mount` поверх непустой папки файлы временно **скрывает** (НЕ удаляет!); **`/dev/vdb3`** = `b` (2-й диск), `3` (3-й раздел)."
        ]
      },
      {
        "title": "2. `chmod` и `umask` за 10 секунд",
        "badge": "Утром прочитать",
        "bullets": [
          "Позиции: `[Владелец] [Группа] [Чужие]`. В каждой: **`r=4`, `w=2`, `x=1`**.",
          "`rwx`=**7**, `rw-`=**6**, `r-x`=**5**, `r--`=**4**, `---`=**0**. Пример: `rwxr-x---` = **`750`**.",
          "**4-я цифра спереди:** `4`=SUID (`passwd`), `2`=SGID (наследование группы на папке), `1`=Sticky (нельзя удалять чужие файлы), **`3` = `2+1` (SGID + Sticky → `3770`)**.",
          "**`umask`** = вычитаем из `666` (файлы) и `777` (папки):",
          "`0022` → файл `644` (`rw-r--r--`, группа НЕ пишет), папка `755`",
          "`0002` → файл `664` (`rw-rw-r--`, группа пишет), папка `775`",
          "`0007` → файл `660` (`rw-rw----`, группа пишет, чужим `0`), папка `770`",
          "`0027` → файл `640` (`rw-r-----`), папка `750`"
        ]
      },
      {
        "title": "3. IP-подсети (делим `256` пополам) и IPv6",
        "badge": "Утром прочитать",
        "bullets": [
          "`/16` · — · `255.255.0.0` · `65 534` · `172.18.0.0 – 172.18.255.255`",
          "`/24` · `256` · `255.255.255.0` · `254` · `.0 – .255` (совпадают 1-е три числа!)",
          "`/25` · `128` · `255.255.255.128` · `126` · `0–127`, `128–255`",
          "`/26` · `64` · `255.255.255.192` · `62` · `0–63`, `64–127`, `128–191`, `192–255`",
          "`/27` · `32` · `255.255.255.224` · `30` · `0–31`, `32–63`, `64–95`...",
          "`/28` · `16` · `255.255.255.240` · `14` · `0–15`, `16–31`, `32–47`...",
          "**1-е число куска** = сеть, **последнее** = broadcast — **хостам выдавать нельзя!**",
          "**IPv4** = `32` бита; **IPv6** = `128` бит; **`::` допустимо только ОДИН раз** (`2001:db8::7::2` — невалиден!). `multicast` = отправка группе подписанных узлов."
        ]
      },
      {
        "title": "4. Все папки Linux и главные конфиги `/etc`",
        "badge": "Утром прочитать",
        "bullets": [
          "**Корень `/`:** `/etc` (конфиги), `/var` (меняющиеся данные: `/var/log`, `/var/www/html`), `/boot` (ядро + загрузчик), `/usr` (программы/библиотеки; `/bin`, `/sbin`, `/lib` — симлинки туда), `/run` (PID/сокеты в RAM до ребута), `/dev` (диски `/dev/sda`, `/dev/vdb3`, `/dev/null`), `/mnt` (ручное монтирование), `/media` (авто-монтирование), `/srv` (общие рабочие папки), `/tmp` (временные файлы, `1777`), `/home` (юзеры), `/root` (домашка root), `/proc` (`/proc/cpuinfo`), `/opt` (сторонний софт).",
          "**Внутри `/etc`:**",
          "`/etc/passwd` (юзеры, `x`, читают все) · `/etc/shadow` (хэши, только root) · `/etc/group` (доп. группы) · `/etc/login.defs` (дефолты) · `/etc/skel` (шаблоны `.bashrc`) · `/etc/sudoers.d/` (`visudo -f`).",
          "`/etc/yum.repos.d/*.repo` (репы DNF!).",
          "`/etc/NetworkManager/system-connections/*.nmconnection` (профили `nmcli`).",
          "`/etc/hostname` (`hostnamectl hostname`) · `/etc/hosts` (локально до DNS, без ребута) · `/etc/resolv.conf` (управляет NM) · `/etc/nsswitch.conf` (`files dns`).",
          "`/etc/ssh/sshd_config` + `/etc/ssh/sshd_config.d/*.conf` + `/etc/ssh/ssh_host_*`.",
          "`/etc/systemd/system/multi-user.target.wants/` (симлинки `systemctl enable`)."
        ]
      },
      {
        "title": "5. Редиректы — «Два крана» (`1` = норма, `2` = ошибки)",
        "badge": "Утром прочитать",
        "bullets": [
          "`>` перезапись `1`, `>>` дописать `1` · `2>` / `2>>` **только ошибки (`2`)** · `2> /dev/null` выкинуть ошибки, оставить норму на экране.",
          "`&>` / `> f 2>&1` — **оба крана** (перезапись) · `&>>` / `>> f 2>&1` — **оба крана** (дописать). *(`2>&1 > f` — ЛОЖЬ!)*",
          "`|` передаёт **только кран 1** следующей команде (`grep ... | wc -l`).",
          "`| tee f` = на экран **и** в файл (`tee -a` дописать). Оба потока на экран и в файл: **`2>&1 | tee f`** или **`|& tee f`**."
        ]
      },
      {
        "title": "6. Команды и шорткаты по первой букве",
        "badge": "Утром прочитать",
        "bullets": [
          "**RHEL 10 (F → C → R):** `Fedora` → `CentOS Stream` → `RHEL` (`BaseOS` + `AppStream`). `rhc connect` (RHSM + Insights), `rhc status`, `rhc disconnect` (НЕ `rhc delete`! Регаться можно и по SSH). `subscription-manager register` (только RHSM, без Insights). Lightspeed `c \"вопрос\"` / `cmd | c` / `c -a file` (нужна сеть+рега, сама не запускает, проверяй!).",
          "**Текст и поиск:** `grep` = `Ctrl+F` **внутри** файлов (`-i` регистр, `-v` инверсия); `wc -l` = посчитать строки; `find` = файлы **в реальном времени** (путь до флагов! `find /usr/share -size +5M -size -10M`); `locate` = по базе (`updatedb`).",
          "**Диски:** `df` (**D**isk **F**ree: `-h` = 1024, `-H` = SI 1000) · `du -sh` (**D**isk **U**sage папок) · `lsblk -fp` (UUID, ФС, mountpoints) · `lsof`/`fuser -m` (кто держит `target is busy`).",
          "**`chage`:** `-l` List, `-d 0` смена при входе, `-E` Expire, `-M` Max, `-m` min, `-W` Warn, `-I` Inactive.",
          "**Процессы (`STAT`):** `R` Running, `S` Sleeping, `D` Disk I/O, `T` sTopped (`Ctrl+Z`/`SIGSTOP`), `Z` Zombie. `fork` клонирует, `exec` запускает. `kill` = `SIGTERM` (15, мягко — **можно перехватить**), `kill -9` = `SIGKILL` (9, жёстко — **нельзя перехватить**), для скрипта в `T` — **`pkill -SIGCONT`** (`systemctl` только для сервисов!), `pkill -u user`.",
          "**Сети:** `ip addr` (IP), `ip link` (MAC, UP/DOWN), `ip route` (шлюз), `ping -c3` (3 пакета), `tracepath` (хопы), `ss -tln` (слушающие TCP). `getent hosts` (`/etc/hosts` → DNS) vs `host`/`dig` (только DNS!).",
          "**Vim (после `Esc`):** `i` Insert, `:w` Write, `:q!` Quit без сохранения, `:wq` Write+Quit, `u` Undo, `dd` Delete line, `yy`+`p` copy/paste, `/word` поиск.",
          "**Bash:** `Ctrl+C` Cancel, `Ctrl+Z` Zzz (пауза → `bg`/`fg`), `Ctrl+R` Reverse history, `Ctrl+L` cLear, `Ctrl+A`/`E` начало/End, `Ctrl+U`/`K` стереть до начала/конца, `Tab` дополнить, `!!` повтор, `!42` #42, `Esc+.` прошлый аргумент.",
          "**`top`:** `Shift+P` **P**rocessor (CPU), `Shift+M` **M**emory, `Shift+H` t**H**reads, `q` quit.",
          "**Секции `man`:** `1` команды юзера, **`5` форматы конфигов** (`/etc/passwd`), **`8` команды админа** (`useradd`, `mount`), `man -k` поиск."
        ]
      }
    ],
    "id": "theory-express-infs1402",
    "tag": "🔥 Экспресс-шпора (INFS 1402)"
  },
  {
    "id": "theory-infs1402",
    "tag": "RHEL 10 · INFS 1402",
    "title": "System Administration 1 (RHEL 10 / RH124)",
    "subtitle": "Полный конспект под Part A, Part B (all-or-nothing) и Part C (кейсы)",
    "sections": [
      {
        "title": "1. Экосистема RHEL 10, регистрация, Lightspeed и Help",
        "badge": "RHEL 10",
        "bullets": [
          "**Цепочка релизов:** `Fedora` (новые фичи) → `CentOS Stream` (стабилизация) → `RHEL` (продакшн). Основные репы RHEL 10: `BaseOS` и `AppStream`.",
          "**Регистрация:** `rhc connect` регистрирует систему в RHSM **и сразу** подключает Red Hat Insights (можно с `--activation-key` и `--organization`). `rhc status` — проверка, `rhc disconnect` — отключение (НЕ `rhc delete`!).",
          "**Отличие `subscription-manager`:** `subscription-manager register` регистрирует только в RHSM; для Insights нужна отдельная команда `insights-client --register`.",
          "**Lightspeed CLI (`c`):** `c \"вопрос\"`, можно передавать вывод через pipe (`cmd | c \"explain\"`) или прикреплять файл (`c -a /path/file \"...\"`). Работает **только с сетью и регистрацией**, ничего само не запускает — ответы всегда проверяй!",
          "**Секции `man`:** `man 1` — команды юзера (`passwd`), **`man 5`** — форматы конфигов (`/etc/passwd`, `/etc/shadow`), **`man 8`** — команды админа (`mount`, `useradd`). Поиск по описаниям: `man -k keyword` (аналог `apropos`).",
          "**Vim:** `i` (insert), `Esc` (command), `:w` (save), `:wq` (save+quit), `:q!` (выйти БЕЗ сохранения), `u` (undo в command mode), `dd` (удалить строку), `yy` + `p` (копировать/вставить), `/text` (поиск).",
          "**Bash-шорткаты:** `Ctrl+A` (начало), `Ctrl+E` (конец), `Ctrl+U` (удалить до начала), `Ctrl+K` (до конца), `Ctrl+R` (поиск истории), `Ctrl+L` (очистить экран), `Ctrl+C` (убить задачу), `Ctrl+Z` (пауза), `Tab` (автодополнение), `!!` (повтор), `!42` (команда #42), `Esc+.` (последний аргумент)."
        ]
      },
      {
        "title": "2. Файлы, FHS, Ссылки, Раскрытие и Редиректы",
        "badge": "Ловушки Part B",
        "bullets": [
          "**FHS:** `/etc` — системные конфиги, `/var` — изменяемые данные (логи, `/var/www`), `/boot` — ядро и загрузчик, `/usr` — программы и библиотеки, `/run` — временные runtime-файлы в RAM (PID, сокеты), `/etc/skel` — шаблоны для новых юзеров.",
          "**Hard link (`ln a b`):** тот же **inode**, данные живут пока счётчик ссылок > 0, тип файла `-`. **НЕЛЬЗЯ** на каталоги и на другую ФС/диск.",
          "**Symbolic / Soft link (`ln -s target link`):** свой inode, тип файла **`l`**, **МОЖНО** на каталоги и на другую ФС. Если удалить оригинал → ссылка станет битой (dangling).",
          "**Brace expansion vs Globbing:** `touch f{1..3}.txt` и `touch f{1,2,3}.txt` работают **даже в пустой папке**. `touch f[1-3].txt` — это globbing, в пустой папке создаст 1 файл с буквальным именем `f[1-3].txt`! Кавычки (`\"...\"` и `'...'`) отключают `{...}` и `[...]`.",
          "**Кавычки:** одиночные `'...'` отключают ВСЁ (`'$USER'` → буквально `$USER`), двойные `\"...\"` раскрывают `$VAR` и `$(cmd)`.",
          "**Редиректы (главная ловушка!):** `>` (перезапись stdout), `>>` (дописать stdout), `2>` / `2>>` (**только stderr** — удобно `2> /dev/null` чтобы убрать ошибки и оставить нормальный вывод!).",
          "**Оба потока (stdout + stderr):** `&> file` или `> file 2>&1` (перезапись); `&>> file` или `>> file 2>&1` (дописать). **Порядок критичен:** `2>&1 > file` НЕ запишет stderr в файл! Для экрана + файла: `2>&1 | tee file` или `|& tee file`."
        ]
      },
      {
        "title": "3. Пользователи, Группы, sudo и chage",
        "badge": "Users",
        "bullets": [
          "**Файлы:** `/etc/passwd` (`user:x:UID:GID:comment:home:shell`, `x` = хэш в shadow, читаем всеми), `/etc/shadow` (хэши паролей и aging, только root), `/etc/group` (`group:x:GID:supplementary_members`), `/etc/login.defs` (дефолты).",
          "**UID на RHEL 10:** `0` = `root`, `1–999` = системные (`1–200` static, `201–999` dynamic), **`1000+`** = обычные пользователи. У каждого юзера ровно 1 primary group (обычно приватная одноимённая) и сколько угодно supplementary.",
          "**`usermod -aG` vs `-G` (ЧАСТАЯ ОШИБКА!):** `usermod -aG wheel bob` **добавляет** в группу. `usermod -G wheel bob` (без `-a`) **СТИРАЕТ** все остальные дополнительные группы!",
          "**Удаление и блокировка:** `userdel bob` оставляет `/home/bob`, а `userdel -r bob` удаляет с домашней папкой. `gpasswd -d user group` убирает юзера только из группы. `usermod -L bob` ставит `!` в `/etc/shadow` (`-U` разблокирует), `-s /sbin/nologin` запрещает вход (папку НЕ удаляет!).",
          "**`sudo` на RHEL:** стандартная админ-группа — **`wheel`** (НЕ `sudo`!). Лучше писать правила в `/etc/sudoers.d/name` через `visudo -f /etc/sudoers.d/name` (проверяет синтаксис). `sudo` спрашивает пароль **текущего юзера**.",
          "**`chage`:** `-l` (показать, НЕ удалить!), `-d 0` (сменить пароль при следующем входе), `-E YYYY-MM-DD` (дата истечения аккаунта), `-M 90` (max срок пароля), `-m 7` (min дней до смены), `-W 7` (предупреждение), `-I 14` (блокировка после просрочки)."
        ]
      },
      {
        "title": "4. Права, Спецбиты (SUID/SGID/Sticky) и umask",
        "badge": "Part C must-know",
        "bullets": [
          "**Права на каталог:** `r` (4) = `ls`, `w` (2) = создавать/удалять файлы (нужен ещё `x`!), **`x` (1) = зайти (`cd`)** и обращаться к файлам. Удаление файла зависит от прав `wx` на **родительскую папку**, а не на сам файл!",
          "**Спецбиты (4-я цифра):** `4` = **SUID** (`u+s`, запуск от владельца, напр. `/usr/bin/passwd`), `2` = **SGID** (`g+s`, на каталоге — новые файлы наследуют группу папки!), `1` = **Sticky** (`o+t`, удалять можно только свои файлы). **Сумма:** `2 + 1 = 3` → **`chmod 3770`** (SGID + Sticky + `rwxrwx---`)!",
          "**Маленькая vs Заглавная (`s`/`S`, `t`/`T`):** строчная = базовый `x` есть; **заглавная `T` в `drwxrws--T`** = sticky стоит, а бита `x` у `others` НЕТ (это нормально для `3770`!).",
          "**`chmod -R g+X /dir` (заглавная `X`):** ставит `x` только на каталоги и уже исполняемые файлы, не трогая обычные текстовые файлы.",
          "**`umask` (маска создания файлов):** база `0666` для файлов (без `x`!) и `0777` для папок. `0022` → `644/755` (группа НЕ пишет!), `0002` → `664/775` (группа пишет), **`0007`** → `660/770` (группа пишет, others = 0), `0027` → `640/750`. `umask` действует на файлы, созданные **этим пользователем** (прописывается в `~/.bashrc`)."
        ]
      },
      {
        "title": "5. Пакеты: DNF, RPM и Flatpak",
        "badge": "Packages",
        "bullets": [
          "**`dnf`:** `dnf install pkg` (тянет зависимости), `dnf install ./local.rpm` (ставит локальный RPM + тянет зависимости + пишет в `dnf history`), `dnf remove pkg` (удаляет пакет и ненужные зависимости), `dnf provides /path/file` (какой пакет даёт файл), `dnf search`, `dnf info`, `dnf history`, `dnf group list`.",
          "**Репозитории DNF:** лежат в **`/etc/yum.repos.d/*.repo`** (`[id]`, `baseurl=`, `enabled=1|0`, `gpgcheck=1`, `gpgkey=`). `dnf repolist` показывает **только включённые**, `dnf repolist all` — все! Включить/выключить навсегда: `dnf config-manager --enable|--disable REPO`. `gpgcheck=0` небезопасно в проде.",
          "**`rpm` — НЕ путай флаги!** По **имени установленного пакета**: `rpm -q pkg` (установлен ли), `rpm -qi pkg` (инфо), `rpm -ql pkg` (список файлов), `rpm -qc pkg` (конфиги), `rpm -qd pkg` (доки), `rpm -qa` (все пакеты). По **пути к файлу**: `rpm -qf /etc/hosts` (чей файл), **`rpm -qpi ./file.rpm`** / `-qpl ./file.rpm` (инфо/файлы **неустановленного** `.rpm`-файла!).",
          "**Flatpak:** приложения в **sandbox** на общих runtimes (НЕ RPM, НЕ ставятся через `dnf`). `flatpak remote-add` (добавить репу), **`flatpak remotes`** (список реп), **`flatpak list`** (список установленных приложений!), `flatpak search`, `flatpak install --user|--system`, `flatpak run`, `flatpak uninstall`."
        ]
      },
      {
        "title": "6. Диски, Монтирование, df/du, find/locate",
        "badge": "Storage",
        "bullets": [
          "**Имена дисков:** `/dev/sda` — весь 1-й SATA-диск, `/dev/sda1` — 1-й раздел; `/dev/vdb3` — **3-й раздел 2-го `virtio-blk` диска** (`vda` = 1-й, `vdb` = 2-й).",
          "**`lsblk -fp`:** показывает полные пути, тип ФС (`FSTYPE`), **`UUID`** и `MOUNTPOINTS`.",
          "**`mount` и `umount`:** монтирование цепляет ФС к **уже существующей** папке (не копирует файлы!). Если папка была непустой — старые файлы **временно скрываются** (НЕ удаляются!) до `umount`. Монтирование по UUID: `mount UUID=\"...\" /mnt/dir`.",
          "**`target is busy` при `umount`:** папку держит процесс (часто твоя же консоль стоит внутри `/mnt/...` → сделай `cd ~`). Найти чужой процесс: `lsof /mnt/dir` или `fuser -m /mnt/dir`.",
          "**`df` vs `du`:** `df` — свободное место на разделах/ФС (**`df -h`** = бинарные 1024 GiB, **`df -H`** = десятичные SI 1000 GB!). `du -sh /var/*` — размер конкретных папок.",
          "**`find` vs `locate`:** `find` ищет в **реальном времени** (путь ВСЕГДА раньше флагов! `find /usr/share -size +5M -size -10M`, `-name`, `-iname`, `-type f|d`, `-user`, `-perm /002`, `-mtime -2`). `locate` быстрый, но ищет по индексу — новые файлы не найдёт, пока `root` не запустит **`updatedb`**!"
        ]
      },
      {
        "title": "7. Процессы, Сигналы, top и systemd",
        "badge": "Processes & Units",
        "bullets": [
          "**Жизненный цикл и состояния:** `fork` клонирует адресное пространство родителя, `exec` запускает новую программу. Состояния (`STAT`/`S`): **`R`** running/runnable, **`S`** sleeping, **`D`** uninterruptible sleep (I/O), **`T`** stopped/suspended, **`Z`** zombie (освободил всё кроме PID/записи).",
          "**Job control и сигналы:** `cmd &` (фон), `Ctrl+Z` (пауза → `T`), `jobs` (только текущая сессия!), `bg %1`, `fg %1`, `ps jT`. Сигналы: `SIGHUP` (1, reload), `SIGINT` (2, `Ctrl+C`), **`SIGTERM` (15, по умолчанию у `kill`/`pkill`, можно перехватить — всегда пробуй сначала его!)**, **`SIGKILL` (9, нельзя перехватить, крайняя мера)**, **`SIGSTOP` (19, пауза)** / **`SIGCONT` (18, продолжить)**. `pkill -u user` — всем процессам юзера.",
          "**`top` и `load average`:** клавиши в `top`: **`Shift+P`** (сортировка по CPU, НЕ убийство!), **`Shift+M`** (по памяти), **`Shift+H`** (потоки), `q` (выход). `load average` — **1 мин, 5 мин, 15 мин** (НЕ проценты!). `0.35, 1.40, 2.80` → нагрузка **падает**; `7.90, 6.10, 4.20` → **растёт**. Дели на число CPU (`grep \"model name\" /proc/cpuinfo | wc -l`): < 1 на CPU = есть запас, > 1 = очередь.",
          "**`systemctl`:** `enable --now` (запустить сейчас + при boot), `disable --now` (остановить + убрать из boot). `enable` создаёт симлинк в `/etc/systemd/system/multi-user.target.wants/`. `is-active` / `is-enabled` выводят 1 слово. `reload` перечитывает конфиг **без смены PID**, `restart` меняет PID, `reload-or-restart` — универсально.",
          "**`mask` vs `disable` vs `static`:** `disable` убирает автозапуск, но запустить вручную можно. `mask` делает симлинк на `/dev/null` — запустить нельзя вообще никак, пока не сделаешь **`systemctl unmask`**. `static` не имеет `[Install]` — напрямую `enable` нельзя."
        ]
      },
      {
        "title": "8. Сети (CIDR, ip, ss, nmcli, DNS) и SSH",
        "badge": "Net & SSH",
        "bullets": [
          "**IPv4 и IPv6:** IPv4 = `32` бита; `netmask` задаёт сетевую часть; `multicast` — отправка группе узлов. IPv6 = `128` бит; сокращение `::` допустимо **МАКСИМУМ 1 РАЗ** (`2001:db8::7::2` — НЕВАЛИДЕН!).",
          "**CIDR-шпаргалка:** `/16`=`255.255.0.0` (65534), `/24`=`255.255.255.0` (254), `/25`=`...128` (шаг 128, 126 хостов), **`/26`=`...192`** (шаг 64: `.0–.63`, `.64–.127`, `.128–.191`, `.192–.255`, 62 хоста), `/27`=`...224` (шаг 32, 30 хостов), `/28`=`...240` (шаг 16, 14 хостов). Первый адрес блока = сеть, последний = broadcast (хостам нельзя!).",
          "**Диагностика:** `ip addr` (IP), `ip link` (MAC, `UP`/`DOWN`), `ip route` (шлюз по умолчанию), `ping -c3 host` (ровно 3 пакета), `tracepath host` (где обрывается маршрут), **`ss -tln`** (слушающие TCP-порты: если `127.0.0.1:80` — слушает только loopback, снаружи не откроется; если `0.0.0.0:8080` — не тот порт!).",
          "**`nmcli` (ГЛАВНЫЕ ЛОВУШКИ!):** `nmcli con mod` только пишет в `/etc/NetworkManager/system-connections/*.nmconnection` — чтобы применить к интерфейсу, ОБЯЗАТЕЛЬНО сделай **`nmcli con up <profile>`**! Если правил файл вручную в `vim` → сначала `nmcli con reload`, потом `nmcli con up`. Второй IP добавляется со знаком **`+`**: `+ipv4.addresses 10.0.0.50/24` (без `+` старый IP сотрётся!). Чтобы старый DHCP-профиль не перебил статику после ребута: `nmcli con mod \"Wired connection 1\" connection.autoconnect no`.",
          "**Hostname и DNS:** `hostnamectl hostname NAME` (навсегда в `/etc/hostname`), `hostnamectl --static` (показать), `hostname NAME` (до ребута). `/etc/resolv.conf` управляется NetworkManager. **`getent hosts NAME`** идёт по `/etc/nsswitch.conf` (`/etc/hosts` → DNS), а **`host` / `dig`** игнорируют `/etc/hosts` и идут только в DNS!",
          "**SSH-ключи и конфиг:** `ssh-copy-id user@host` копирует **публичный** ключ в `~/.ssh/authorized_keys`. **Приватный ключ (`~/.ssh/id_ed25519`) НИКОГДА не копируй на сервер** и держи права **`600`** (`~/.ssh` = `700`)! Host keys сервера лежат в `/etc/ssh/ssh_host_*`, кеш клиента — `~/.ssh/known_hosts` (очистить: `ssh-keygen -R host`). `StrictHostKeyChecking`: `accept-new` (новые ок, изменённые блок), `yes` (только известные), `no` (опасно!). В `/etc/ssh/sshd_config` директива `Include /etc/ssh/sshd_config.d/*.conf` стоит **вверху**, а OpenSSH работает по **first-match-wins**! `PermitRootLogin no` (никак) vs `prohibit-password` (можно по ключу); проверка `sshd -t` + `systemctl reload sshd`."
        ]
      }
    ]
  }
]);
