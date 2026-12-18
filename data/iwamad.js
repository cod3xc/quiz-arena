(window.BUILTIN_QUIZZES = window.BUILTIN_QUIZZES || []).push(...([
  {
    "id": "iwamad-v1",
    "tag": "IWaMAD · Web & Mobile",
    "title": "IWaMAD — Variant 1",
    "subtitle": "Full Final Exam Simulation (Weeks 1–14 · 40 Qs · 100 pts)",
    "durationMinutes": 50,
    "builtin": false,
    "caseInfo": null,
    "questions": [
      {
        "num": 1,
        "part": "A",
        "prompt": "Which trade-off is the defining advantage of a **web-based application** over native and cross-platform store apps? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Direct access to Bluetooth, NFC, and biometrics without user permission prompts"
          },
          {
            "id": "B",
            "text": "Automatic full offline support across restarts with zero Service Worker setup"
          },
          {
            "id": "C",
            "text": "Instant distribution and updates via URL without waiting for store review"
          },
          {
            "id": "D",
            "text": "Faster cold start-up and smoother animations than compiled Kotlin or Swift apps"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Главный плюс веб-приложений (Week 1) — мгновенная доставка и обновления по URL без ревью в App Store / Google Play. Офлайн-работа в вебе требует доп. настройки (PWA / Service Worker), доступ к железу ограничен браузером, а максимальную производительность и старт дают нативные приложения."
      },
      {
        "num": 2,
        "part": "A",
        "prompt": "An element uses default `box-sizing: content-box` with `width: 240px`, `padding: 20px` on all sides, `border: 5px solid`, and `margin: 15px` on all sides. What is its rendered border-box width (excluding margin), in pixels? *(Number · 3 pts)*",
        "code": ".card {\n  box-sizing: content-box;\n  width: 240px;\n  padding: 20px;\n  border: 5px solid #d1d5db;\n  margin: 15px;\n}",
        "options": [
          {
            "id": "A",
            "text": "290"
          },
          {
            "id": "B",
            "text": "265"
          },
          {
            "id": "C",
            "text": "320"
          },
          {
            "id": "D",
            "text": "240"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "При `content-box` свойство `width` задаёт только ширину контента. Ширина border-box = `240 + 20×2 (padding) + 5×2 (border) = 290`. Ловушки: `265` (прибавили только с одной стороны), `320` (добавили внешний `margin`), `240` (как при `border-box`)."
      },
      {
        "num": 3,
        "part": "A",
        "prompt": "In CSS Flexbox, when `flex-direction` is set to `column`, which axis does `justify-content` control? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "The horizontal cross axis, shifting flex items left or right"
          },
          {
            "id": "B",
            "text": "The vertical main axis, distributing items from top to bottom"
          },
          {
            "id": "C",
            "text": "The horizontal main axis, while `align-items` spaces items vertically"
          },
          {
            "id": "D",
            "text": "Multi-line wrapping along the cross axis when `flex-wrap` is active"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "`justify-content` всегда выравнивает элементы вдоль главной оси (main axis), а `align-items` — вдоль поперечной (cross axis). При `flex-direction: column` главная ось становится вертикальной. За перенос строк вдоль поперечной оси отвечает `align-content`."
      },
      {
        "num": 4,
        "part": "A",
        "prompt": "In JSX, which attribute replaces HTML's `class` attribute because `class` is a reserved JavaScript keyword? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "classList"
          },
          {
            "id": "B",
            "text": "htmlFor"
          },
          {
            "id": "C",
            "text": "style"
          },
          {
            "id": "D",
            "text": "className"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "В JSX вместо `class` используется `className` (соответствует DOM-свойству `element.className`), так как `class` — зарезервированное слово JS (Week 3). `htmlFor` заменяет `for` у `<label>`, а `classList` — это DOMTokenList в императивном DOM API."
      },
      {
        "num": 5,
        "part": "A",
        "prompt": "Why does clicking the button three times in the React component below still display `0` on screen? *(Single choice · 2 pts)*",
        "code": "function Likes() {\n  let count = 0;\n  return <button onClick={() => count++}>♥ {count}</button>;\n}",
        "options": [
          {
            "id": "A",
            "text": "Mutating a local `let` variable changes it in memory, but React never knows to re-render"
          },
          {
            "id": "B",
            "text": "Postfix `count++` returns `0` before incrementing, so JSX renders `0` on every re-render"
          },
          {
            "id": "C",
            "text": "React re-runs `Likes()` on each click and resets `let count = 0` before updating the DOM"
          },
          {
            "id": "D",
            "text": "Inline JSX arrow handlers freeze local variables, preventing `count` from incrementing"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Переменная `count` в памяти действительно увеличивается до `3`, но React об этом не знает и не перерисовывает компонент (Week 3). При `useState` вызов setter-функции сообщает React о необходимости ре-рендера. Постфиксный инкремент здесь ни при чём — ре-рендера вообще нет."
      },
      {
        "num": 6,
        "part": "A",
        "prompt": "A CSS Grid container is `940px` wide with no padding, `grid-template-columns: repeat(3, 1fr)`, and `gap: 20px`. How wide is each column, in pixels? *(Number · 3 pts)*",
        "code": ".grid {\n  display: grid;\n  width: 940px;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}",
        "options": [
          {
            "id": "A",
            "text": "280"
          },
          {
            "id": "B",
            "text": "313"
          },
          {
            "id": "C",
            "text": "300"
          },
          {
            "id": "D",
            "text": "293"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Между 3 колонками ровно **2 промежутка** (`gap`): `2 × 20 = 40px`. Оставшееся место `940 − 40 = 900px` делится на 3 равные доли (`1fr`): `900 ÷ 3 = 300`. Ловушки: `293` (вычли 3 gap вместо 2), `313` (забыли gap), `280` (вычли `gap` и с внешних краёв)."
      },
      {
        "num": 7,
        "part": "A",
        "prompt": "In Vite, what does **Hot Module Replacement (HMR)** do during development? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Rebuilds `docs/` on save and forces a full browser reload to clear state"
          },
          {
            "id": "B",
            "text": "Pre-bundles `node_modules` into ES modules once at dev server startup"
          },
          {
            "id": "C",
            "text": "Restarts the Node dev server and runs `tsc --noEmit` on every `.tsx` save"
          },
          {
            "id": "D",
            "text": "Swaps edited modules live in the browser without a full page reload"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "HMR (Hot Module Replacement) в Vite (Week 2) обновляет изменённый модуль прямо в работающем браузере без полной перезагрузки страницы, сохраняя состояние. Предварительная сборка `node_modules` при старте — это dependency pre-bundling, а не HMR."
      },
      {
        "num": 8,
        "part": "A",
        "prompt": "Which of the following are true differences between **JSX** and plain **HTML**? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Void tags such as `<img />`, `<br />`, and `<input />` must always be explicitly closed"
          },
          {
            "id": "B",
            "text": "A component must return one parent element or wrap siblings in a fragment `<>...</>`"
          },
          {
            "id": "C",
            "text": "Event handler props use camelCase (e.g. `onClick`) and receive a function reference"
          },
          {
            "id": "D",
            "text": "Control-flow statements like `if (...)` and `for (...)` work directly inside `{ }` braces"
          },
          {
            "id": "E",
            "text": "Custom component tags may begin with a lowercase letter when imported from a `.tsx` module"
          }
        ],
        "correct": [
          "A",
          "B",
          "C"
        ],
        "choose": 3,
        "explanation": "В JSX (Week 3) нужно: один корневой элемент/фрагмент, закрытие всех тегов и camelCase-события (`onClick`). Внутри `{ }` допустимы только выражения (expressions: тернарник, `&&`, `.map()`), а не инструкции `if`/`for`. Имена компонентов всегда обязаны начинаться с заглавной буквы."
      },
      {
        "num": 9,
        "part": "A",
        "prompt": "Why should you prefer a stable item ID (like `skill.id`) over the array index as the `key` prop in `.map()`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Numeric indices force React to unmount and remount the whole list on every parent render"
          },
          {
            "id": "B",
            "text": "React requires `key` values to be globally unique across the entire page, not just siblings"
          },
          {
            "id": "C",
            "text": "Indices cannot be numeric because React only reconciles string `key` props in strict mode"
          },
          {
            "id": "D",
            "text": "Reordering, inserting, or deleting items shifts indices and can mismatch component state"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "`key` — идентификатор элемента среди соседей (siblings) (Week 3). Если список фильтруется, сортируется или из него удаляют элемент, индексы сдвигаются, и React переносит локальное состояние на другой элемент. Числа в `key` разрешены, а глобальная уникальность по всему документу не требуется."
      },
      {
        "num": 10,
        "part": "A",
        "prompt": "Which React hook returns a `[value, setter]` pair to store local state inside a function component? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "useState"
          },
          {
            "id": "B",
            "text": "useReducer"
          },
          {
            "id": "C",
            "text": "useRef"
          },
          {
            "id": "D",
            "text": "useMemo"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "`useState` возвращает пару `[value, setter]` для локального состояния и перерисовки (Week 3). `useReducer` возвращает `[state, dispatch]`, `useRef` — `{ current }`, а `useMemo` — мемоизированное значение."
      },
      {
        "num": 11,
        "part": "A",
        "prompt": "In a React Router SPA, what happens if you use `<a href=\"/skills\">` instead of `<NavLink to=\"/skills\">` for an internal route? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "React Router handles the click client-side, but omits the `.active` class on the link"
          },
          {
            "id": "B",
            "text": "Only `<Outlet />` remounts without a server request, keeping `<LikesProvider>` state"
          },
          {
            "id": "C",
            "text": "The URL updates via `pushState`, yet `<Routes>` ignores it until a manual reload"
          },
          {
            "id": "D",
            "text": "The browser requests new HTML and reloads the app, wiping in-memory React state"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Обычный `<a href>` заставляет браузер делать полный запрос к серверу и перезагрузку документа — всё состояние в памяти (включая `LikesContext`) сбрасывается (Week 4). Клиентский переход без `.active` — это поведение `<Link to>`, а не `<a href>`."
      },
      {
        "num": 12,
        "part": "A",
        "prompt": "Inside a shared React Router `<Layout />` component, which component renders whichever child route currently matches the URL? *(Term · 3 pts)*",
        "code": "function Layout() {\n  return (\n    <>\n      <Header />\n      {/* Child route renders here */}\n      <Footer />\n    </>\n  );\n}",
        "options": [
          {
            "id": "A",
            "text": "Outlet"
          },
          {
            "id": "B",
            "text": "Routes"
          },
          {
            "id": "C",
            "text": "Route"
          },
          {
            "id": "D",
            "text": "Navigate"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "`<Outlet />` — слот внутри общего `<Layout />`, куда React Router подставляет совпавшую дочернюю страницу, не перерисовывая Header и Footer (Week 4)."
      },
      {
        "num": 13,
        "part": "A",
        "prompt": "In the React Testing Library + Vitest setup from Week 4, what is the role of `jsdom`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Launches headless Chromium so tests can verify real CSS layout and contrast"
          },
          {
            "id": "B",
            "text": "Emulates a browser DOM in Node.js so components render without a real browser"
          },
          {
            "id": "C",
            "text": "Discovers `*.test.tsx` files, runs test suites, and prints pass/fail summaries"
          },
          {
            "id": "D",
            "text": "Adds DOM matchers like `.toHaveTextContent()` and `.toBeInTheDocument()` to `expect()`"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Распределение ролей (Week 4): **Vitest** запускает тесты и печатает отчёт, **@testing-library/jest-dom** добавляет матчеры вроде `toHaveTextContent`, **jsdom** имитирует DOM в Node.js без реального браузера, а реальный браузер нужен только для E2E-тестов."
      },
      {
        "num": 14,
        "part": "A",
        "prompt": "Under **WCAG 2.2 Level AA**, what is the minimum contrast ratio (`N : 1`) required for **large text** and **UI control borders**? Type the number `N`. *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "7"
          },
          {
            "id": "B",
            "text": "4.5"
          },
          {
            "id": "C",
            "text": "2"
          },
          {
            "id": "D",
            "text": "3"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "По WCAG 2.2 Level AA (Week 5): для обычного текста нужно `4.5 : 1`, а для крупного текста и границ элементов управления — **`3 : 1`**. Ловушка — `4.5` (body text) или `7` (уровень AAA)."
      },
      {
        "num": 15,
        "part": "A",
        "prompt": "Why are **wireframes** intentionally drawn in greyscale boxes rather than final brand colours? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "To test WCAG 2.2 AA contrast ratios before writing `tokens.css` variables"
          },
          {
            "id": "B",
            "text": "To preview how screens appear to colour-blind users during usability testing"
          },
          {
            "id": "C",
            "text": "To keep reviews focused on layout, hierarchy, and flow over colour"
          },
          {
            "id": "D",
            "text": "Because clickable Figma prototype links are attached before colour mockups"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Вайрфреймы (Week 5, слайд 10) делают серыми специально, чтобы обсуждение держалось на структуре, иерархии и сценариях, а не уходило в споры о цветах и брендинге."
      },
      {
        "num": 16,
        "part": "A",
        "prompt": "In **mobile-first** responsive CSS, which media-query feature adds layout rules as the viewport grows wider (e.g. `@media (________: 640px)`)? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "max-width"
          },
          {
            "id": "B",
            "text": "min-width"
          },
          {
            "id": "C",
            "text": "min-device-width"
          },
          {
            "id": "D",
            "text": "max-inline-size"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "При mobile-first базовый CSS пишется для узкого экрана телефона, а для более широких экранов добавляются правила через `@media (min-width: ...)` (Week 5). `max-width` — это desktop-first подход, а `min-device-width` устарело."
      },
      {
        "num": 17,
        "part": "A",
        "prompt": "What happens when a user clicks inside the React input below and tries to type? *(Single choice · 2 pts)*",
        "code": "<input value=\"Aliya\" />",
        "options": [
          {
            "id": "A",
            "text": "The DOM accepts typing, then React resets the field to `\"Aliya\"` on form submit"
          },
          {
            "id": "B",
            "text": "React treats a string literal `value` like `defaultValue`, keeping it freely editable"
          },
          {
            "id": "C",
            "text": "The field behaves as `disabled`, blocking focus and cursor text selection completely"
          },
          {
            "id": "D",
            "text": "The displayed text stays locked as `\"Aliya\"` because `value` lacks an `onChange` handler"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Если передать проп `value` без `onChange` (Week 6, слайд 11), поле становится контролируемым с зафиксированным значением: фокус в него поставить можно, но ввод букв ничего не меняет. Для начального значения неконтролируемого поля нужен `defaultValue`."
      },
      {
        "num": 18,
        "part": "A",
        "prompt": "In a React form with controlled fields `fullName` and `email`, what bug exists in the `handleChange` function below? *(Single choice · 2 pts)*",
        "code": "function handleChange(e: React.ChangeEvent<HTMLInputElement>) {\n  setValues({ [e.target.name]: e.target.value });\n}",
        "options": [
          {
            "id": "A",
            "text": "Passing an object instead of `prev => ...` stops React from detecting the change"
          },
          {
            "id": "B",
            "text": "Omitting `...values` replaces the whole object and wipes other fields"
          },
          {
            "id": "C",
            "text": "`e.target.name` reads the `<label>` text unless `e.currentTarget.name` is used"
          },
          {
            "id": "D",
            "text": "React shallow-merges `useState` objects, so only empty keys are overwritten here"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "В отличие от классового `this.setState`, хук `useState` **не** делает автоматическое слияние объектов. Без `{ ...values, [e.target.name]: e.target.value }` ввод в `email` сотрёт `fullName` (Week 6, слайд 11)."
      },
      {
        "num": 19,
        "part": "A",
        "prompt": "A pure validator flags passwords as invalid if `values.password.length < 8`. Out of these five inputs — `\"pass123\"`, `\"12345678\"`, `\"qwerty\"`, `\"almaty26\"`, `\"a1b2c3d4e\"` — how many **pass** this check? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "2"
          },
          {
            "id": "B",
            "text": "1"
          },
          {
            "id": "C",
            "text": "4"
          },
          {
            "id": "D",
            "text": "3"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Считаем длину: `\"pass123\"` (7 — fail), `\"12345678\"` (8 — pass), `\"qwerty\"` (6 — fail), `\"almaty26\"` (8 — pass, граничный случай из Week 6!), `\"a1b2c3d4e\"` (9 — pass). Проходят **3** строки."
      },
      {
        "num": 20,
        "part": "A",
        "prompt": "In `EventDetailsPage`, `events` has numeric `id` fields (`1, 2, 3`). Why does the lookup below always return `undefined`? *(Single choice · 2 pts)*",
        "code": "const { eventId } = useParams();\nconst event = events.find((e) => e.id === eventId);",
        "options": [
          {
            "id": "A",
            "text": "`useParams()` resolves asynchronously, leaving `eventId` undefined on first render"
          },
          {
            "id": "B",
            "text": "`useParams()` returns strings, so `===` against numeric `e.id` is always `false`"
          },
          {
            "id": "C",
            "text": "React Router always exposes route parameters under the key `id`, not `eventId`"
          },
          {
            "id": "D",
            "text": "`events.find()` requires an index argument instead of a predicate on typed arrays"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Параметры URL из `useParams()` всегда приходят как строки (`\"2\"`), а `e.id` — число (`2`). При строгом сравнении `2 === \"2\"` всегда `false`; нужно преобразовать `Number(eventId)` (Week 7, слайд 11)."
      },
      {
        "num": 21,
        "part": "B",
        "prompt": "How does **Flutter** differ fundamentally from **React Native** in how UI is drawn on screen? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Flutter compiles Dart to Kotlin/Swift widgets, while React Native uses a WebView"
          },
          {
            "id": "B",
            "text": "Flutter uses an async JS bridge for layout, while React Native compiles to GPU shaders"
          },
          {
            "id": "C",
            "text": "Flutter draws every pixel with its own rendering engine, while React Native uses real native views"
          },
          {
            "id": "D",
            "text": "Both render native views on iOS, while Flutter switches to its own engine only on Android"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Flutter (на Dart, компилируется AOT) использует собственный графический движок и сам отрисовывает пиксели на обеих платформах (pixel-identical UI), тогда как React Native через Hermes + JSI/Fabric рендерит настоящие нативные компоненты платформы (Week 8, слайды 8–9)."
      },
      {
        "num": 22,
        "part": "B",
        "prompt": "Which React Native core component replaces HTML's `<button>` and supports `onPress`, `onLongPress`, and a `style={({ pressed }) => ...}` callback? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "TouchableOpacity"
          },
          {
            "id": "B",
            "text": "Pressable"
          },
          {
            "id": "C",
            "text": "Button"
          },
          {
            "id": "D",
            "text": "TouchableHighlight"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Хотя `TouchableOpacity`, `Button` и `TouchableHighlight` — настоящие компоненты React Native, именно `<Pressable>` является современным рекомендуемым компонентом с функцией `style={({ pressed }) => ...}` для визуального отклика при нажатии (Weeks 8–9)."
      },
      {
        "num": 23,
        "part": "B",
        "prompt": "Which of the following statements about **React Native** are true? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`StyleSheet.create` accepts CSS length strings like `'16px'` or `'1.5rem'` for sizing"
          },
          {
            "id": "B",
            "text": "Responsive breakpoints inside `StyleSheet.create` use standard CSS `@media` queries"
          },
          {
            "id": "C",
            "text": "Raw string children can sit directly inside `<View>` if the parent sets `fontSize`"
          },
          {
            "id": "D",
            "text": "Under the New Architecture, JSI lets JavaScript call native code directly without a bridge"
          },
          {
            "id": "E",
            "text": "Flexbox containers default to `flexDirection: 'column'` instead of `'row'`"
          }
        ],
        "correct": [
          "D",
          "E"
        ],
        "choose": 2,
        "explanation": "Верны утверждения про JSI и `flexDirection: 'column'` (Weeks 8–9). Ложные: размеры в `StyleSheet.create` задаются числами без `px`/`rem`, любой текст обязан быть внутри `<Text>`, а вместо CSS `@media` используется `useWindowDimensions()`."
      },
      {
        "num": 24,
        "part": "B",
        "prompt": "According to mobile UX and accessibility guidelines (Weeks 5, 8, and 9), what is the minimum comfortable touch target size (in points/pixels) for a tappable control on a phone? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "64"
          },
          {
            "id": "B",
            "text": "32"
          },
          {
            "id": "C",
            "text": "24"
          },
          {
            "id": "D",
            "text": "44"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "На сенсорных экранах минимально комфортная область нажатия — **`44`** (44×44 pt/px) (Weeks 5, 8, 9). `24` — базовый минимум WCAG 2.2 AA для указателя/мыши."
      },
      {
        "num": 25,
        "part": "B",
        "prompt": "Which standard React Native component renders a flat array (`data`, `renderItem`, `keyExtractor`) efficiently by mounting only items near the visible screen? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "ScrollView"
          },
          {
            "id": "B",
            "text": "SectionList"
          },
          {
            "id": "C",
            "text": "FlatList"
          },
          {
            "id": "D",
            "text": "RefreshControl"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "`FlatList` виртуализирует плоские массивы через `data`, `renderItem` и `keyExtractor` (Week 9). `ScrollView` монтирует все элементы сразу, `SectionList` работает со сгруппированными `sections`, а `RefreshControl` отвечает только за pull-to-refresh."
      },
      {
        "num": 26,
        "part": "B",
        "prompt": "In Expo Router, a project has `app/events/[id].tsx` and `app/+not-found.tsx`. A user opens `/events/banana`. Which screen renders? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`app/events/[id].tsx` renders with `id = \"banana\"`, so your code must check for missing data"
          },
          {
            "id": "B",
            "text": "`app/+not-found.tsx` renders automatically whenever TypeScript types `id` as a `number`"
          },
          {
            "id": "C",
            "text": "`app/events/index.tsx` renders as fallback when the trailing segment fails validation"
          },
          {
            "id": "D",
            "text": "`app/_layout.tsx` catches the invalid segment and redirects back to the root index route"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Ловушка из Week 9 (слайд 8): динамический сегмент `[id]` совпадает с **любой** строкой, включая `\"banana\"` (TypeScript-типы не влияют на рантайм-матчинг маршрутов). Рендерится `app/events/[id].tsx`, а проверку `if (!event)` обязан делать ваш код."
      },
      {
        "num": 27,
        "part": "C",
        "prompt": "A server responds to `fetch(url)` with HTTP status `404` and an HTML error page body. The code does NOT check `response.ok` and immediately calls `await response.json()`. What happens? *(Single choice · 2 pts)*",
        "code": "const response = await fetch(API_URL);\nreturn response.json();",
        "options": [
          {
            "id": "A",
            "text": "`fetch()` rejects immediately with an HTTP 404 error before `response.json()` runs"
          },
          {
            "id": "B",
            "text": "`response.json()` sees the 404 status and resolves to `null` instead of parsing HTML"
          },
          {
            "id": "C",
            "text": "`fetch()` resolves normally, and `response.json()` throws a `SyntaxError` on HTML"
          },
          {
            "id": "D",
            "text": "`response.json()` wraps the raw HTML text inside a `{ error: string }` response object"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "`fetch()` отклоняет промис только при сетевом сбое (нет сети/DNS/CORS), а при HTTP 404/500 промис **резолвится** (автоматический реджект на 404 — это поведение Axios). Без `if (!response.ok)` код пытается распарсить HTML (`<!DOCTYPE html>`) как JSON и падает с `SyntaxError` (Week 10)."
      },
      {
        "num": 28,
        "part": "C",
        "prompt": "In TanStack Query's `useQuery({ ________: ['events'], queryFn: fetchEvents })`, which option uniquely identifies the cached data so multiple screens share one request? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "cacheKey"
          },
          {
            "id": "B",
            "text": "queryHash"
          },
          {
            "id": "C",
            "text": "staleKey"
          },
          {
            "id": "D",
            "text": "queryKey"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "`queryKey` — массив-идентификатор кэша в TanStack Query (Weeks 10–11). Одинаковый `queryKey` на разных экранах делит один запрос и один кэш (`queryHash` — внутреннее сериализованное представление ключа, не опция `useQuery`)."
      },
      {
        "num": 29,
        "part": "C",
        "prompt": "What goes wrong in the Expo layout snippet below? *(Single choice · 2 pts)*",
        "code": "export default function RootLayout() {\n  const queryClient = new QueryClient();\n  return (\n    <QueryClientProvider client={queryClient}>\n      <Stack />\n    </QueryClientProvider>\n  );\n}",
        "options": [
          {
            "id": "A",
            "text": "Calling `new QueryClient()` in render loops infinitely because the provider sets state on mount"
          },
          {
            "id": "B",
            "text": "Every re-render constructs a fresh `QueryClient`, wiping the entire cache"
          },
          {
            "id": "C",
            "text": "`QueryClientProvider` must sit inside `<Stack />` so each screen isolates its own cache"
          },
          {
            "id": "D",
            "text": "`new QueryClient()` throws unless `defaultOptions.queries.staleTime` is passed explicitly"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Классический баг из Week 10 (слайд 16): `new QueryClient()` должен создаваться **вне** компонента (на уровне модуля или через `useState(() => new QueryClient())`), иначе каждый ре-рендер `RootLayout` пересоздаёт пустой кэш."
      },
      {
        "num": 30,
        "part": "C",
        "prompt": "By default, TanStack Query retries a failed request 3 times with backoff delays of `1s`, `2s`, and `4s`. Roughly how many total **seconds** after the initial failure does the error screen appear? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "8"
          },
          {
            "id": "B",
            "text": "7"
          },
          {
            "id": "C",
            "text": "4"
          },
          {
            "id": "D",
            "text": "3"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Экспоненциальная задержка 3 повторов: `1 + 2 + 4 = 7` секунд (Week 10, слайд 15). Только после провала всех 3 ретраев `isError` становится `true`. Ловушки: `4` (только последняя задержка), `8` (прибавили лишнюю секунду)."
      },
      {
        "num": 31,
        "part": "C",
        "prompt": "Which of the following statements accurately compare **`fetch`** and **TanStack Query**? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`fetch` sends the underlying HTTP request and receives the raw `Response` over the network"
          },
          {
            "id": "B",
            "text": "TanStack Query tracks `isPending`, `isError`, caching, and automatic retries around `queryFn`"
          },
          {
            "id": "C",
            "text": "Screens sharing the same `queryKey` reuse cached data instead of duplicating fresh requests"
          },
          {
            "id": "D",
            "text": "`fetch` automatically rejects `404`/`500` responses and parses JSON when `Accept: application/json` is set"
          },
          {
            "id": "E",
            "text": "TanStack Query ships its own built-in HTTP client, so you pass a URL string directly instead of `fetch`"
          }
        ],
        "correct": [
          "A",
          "B",
          "C"
        ],
        "choose": 3,
        "explanation": "Разделение ответственности (Week 10, слайд 11): `fetch` отправляет HTTP-запрос (не реджектит 404/500 и не парсит JSON сам даже с заголовком `Accept`), а TanStack Query — менеджер серверного состояния (не HTTP-клиент), который оборачивает вашу `queryFn`."
      },
      {
        "num": 32,
        "part": "C",
        "prompt": "Which unencrypted key-value local storage library is used in React Native / Expo to persist small data like saved IDs or settings across app restarts (backed by `localStorage` on web)? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "AsyncStorage"
          },
          {
            "id": "B",
            "text": "IndexedDB"
          },
          {
            "id": "C",
            "text": "SQLite"
          },
          {
            "id": "D",
            "text": "SecureStore"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "`AsyncStorage` — асинхронное нешифрованное хранилище `key → string` в React Native, которое в веб-сборке использует `localStorage` (Week 11). `SecureStore` шифрует (и не работает в вебе), `SQLite` — реляционная БД, `IndexedDB` — браузерное хранилище."
      },
      {
        "num": 33,
        "part": "C",
        "prompt": "Why does this `useEffect` wipe the user's saved stars every time the app launches? *(Single choice · 2 pts)*",
        "code": "const [savedIds, setSavedIds] = useState<number[]>([]);\n\nuseEffect(() => {\n  storeSavedIds(savedIds);\n}, [savedIds]);",
        "options": [
          {
            "id": "A",
            "text": "Listing `[savedIds]` loops forever because `[] !== []` on every render"
          },
          {
            "id": "B",
            "text": "Calling an async helper without `await` causes `AsyncStorage` to drop the key"
          },
          {
            "id": "C",
            "text": "It runs on initial mount while `savedIds` is `[]`, overwriting stored data before load"
          },
          {
            "id": "D",
            "text": "Strict Mode runs cleanup first, clearing `AsyncStorage` whenever `savedIds` is empty"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Баг из Week 11 (слайд 9): эффект с `[savedIds]` срабатывает сразу после первого рендера, когда в стейте ещё пустой массив `[]`, и перезаписывает сохранённые на устройстве данные пустотой. Решение — читать один раз при монтировании, а писать в обработчике действия пользователя (или ждать флага `isLoaded`)."
      },
      {
        "num": 34,
        "part": "C",
        "prompt": "Why must you return an unsubscribe function from `useEffect` when subscribing to a Firebase realtime listener (such as `onSnapshot` or `onValue`)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "To detach the listener on unmount and prevent memory leaks and duplicate callbacks"
          },
          {
            "id": "B",
            "text": "To flush pending local state writes back to Firestore before the screen pops off the stack"
          },
          {
            "id": "C",
            "text": "Because `onSnapshot` pauses snapshots until React registers a cleanup callback for the stream"
          },
          {
            "id": "D",
            "text": "To stop `useEffect` from re-subscribing on every parent re-render despite an empty `[]` array"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Если не отписаться от realtime-подписки (`onSnapshot` / WebSocket) в cleanup-функции `useEffect`, слушатель останется активным после размонтирования экрана, вызывая утечки памяти, лишние чтения и дублирующиеся коллбэки (Week 12)."
      },
      {
        "num": 35,
        "part": "D",
        "prompt": "Where should a mobile Expo app store a user's authentication access token so it stays encrypted on the device? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`expo-secure-store` backed by iOS Keychain and Android Keystore"
          },
          {
            "id": "B",
            "text": "`AsyncStorage` serialized as JSON under a private key prefix"
          },
          {
            "id": "C",
            "text": "`expo-sqlite` in a local table guarded by `EXPO_PUBLIC_SECRET`"
          },
          {
            "id": "D",
            "text": "`app.json` under `expo.extra` inside the compiled app bundle"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "`AsyncStorage` и `expo-sqlite` не шифруют данные по умолчанию, а `app.json` и `EXPO_PUBLIC_*` попадают в публичный клиентский бандл. Токены на устройстве хранят в `expo-secure-store` (Keychain / Keystore) (Weeks 11 & 13)."
      },
      {
        "num": 36,
        "part": "D",
        "prompt": "In the HTTP header `Authorization: ________ eyJhbGciOi...`, which authentication scheme keyword precedes the token? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Basic"
          },
          {
            "id": "B",
            "text": "Digest"
          },
          {
            "id": "C",
            "text": "Bearer"
          },
          {
            "id": "D",
            "text": "Mutual"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Все 4 схемы существуют в стандарте HTTP Auth, но для передачи JWT/access-токена используется именно `Authorization: Bearer <token>` (Weeks 11 & 13). `Basic` передаёт Base64 `user:password`."
      },
      {
        "num": 37,
        "part": "D",
        "prompt": "A client sends a request to a protected endpoint `/api/profile` with **no** authentication token. Which HTTP status code indicates the request is **unauthenticated**? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "403"
          },
          {
            "id": "B",
            "text": "404"
          },
          {
            "id": "C",
            "text": "401"
          },
          {
            "id": "D",
            "text": "400"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "`401 Unauthorized` означает отсутствие или невалидность аутентификации (нет токена / токен истёк). `403 Forbidden` — пользователь известен серверу, но у него нет прав доступа (Weeks 10 & 13)."
      },
      {
        "num": 38,
        "part": "D",
        "prompt": "Which of the following statements about **JSON Web Tokens (JWT)** are true? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Standard JWT payloads are encrypted by the server secret so browsers cannot read claims"
          },
          {
            "id": "B",
            "text": "Saving a JWT in `AsyncStorage` encrypts the token via the device keystore automatically"
          },
          {
            "id": "C",
            "text": "A valid JWT signature prevents token replay attacks even over unencrypted HTTP traffic"
          },
          {
            "id": "D",
            "text": "The payload is Base64URL-encoded only, so anyone holding the token can decode its claims"
          },
          {
            "id": "E",
            "text": "The cryptographic signature lets the server detect any tampering with header or payload"
          }
        ],
        "correct": [
          "D",
          "E"
        ],
        "choose": 2,
        "explanation": "JWT состоит из `header.payload.signature`. Payload просто закодирован в Base64URL (не зашифрован! — любой может его прочитать), а подпись проверяет целостность (защиту от подделки). Подпись не мешает перехвату и replay-атаке по HTTP — HTTPS всё равно обязателен."
      },
      {
        "num": 39,
        "part": "D",
        "prompt": "Why should a CI workflow (such as GitHub Actions) run `npm ci` instead of `npm install`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Runs a clean install pinned to `package-lock.json` and fails on mismatch"
          },
          {
            "id": "B",
            "text": "It skips `devDependencies` like Vitest and TypeScript so CI runners finish faster"
          },
          {
            "id": "C",
            "text": "It installs packages, type-checks with `tsc`, and runs `npm test` in one command"
          },
          {
            "id": "D",
            "text": "It refreshes `package-lock.json` with latest patch releases before caching modules"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "`npm ci` (Clean Install) удаляет `node_modules`, ставит точные версии из `package-lock.json` (включая `devDependencies`!), не изменяет lockfile и падает при его рассинхроне с `package.json` (Week 14)."
      },
      {
        "num": 40,
        "part": "D",
        "prompt": "Which React technique reduces a web app's **initial** JavaScript download size by loading route code only when the user visits that page? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Wrapping every route in `React.memo` and `useCallback`"
          },
          {
            "id": "B",
            "text": "Code splitting with `React.lazy` and `<Suspense>`"
          },
          {
            "id": "C",
            "text": "Running `tsc --noEmit` with `strict: true` before `vite build`"
          },
          {
            "id": "D",
            "text": "Setting `staleTime: Infinity` on the root `QueryClient`"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Code splitting с `React.lazy` и `<Suspense>` разбивает бандл на чанки и подгружает код страниц только при переходе на них, уменьшая стартовый JS (Week 14). `React.memo` и `useCallback` уменьшают ре-рендеры, но не размер начального бандла."
      }
    ]
  },
  {
    "id": "iwamad-v2",
    "tag": "IWaMAD · Web & Mobile",
    "title": "IWaMAD — Variant 2",
    "subtitle": "Full Final Exam Simulation (Weeks 1–14 · 40 Qs · 100 pts)",
    "durationMinutes": 50,
    "builtin": false,
    "caseInfo": null,
    "questions": [
      {
        "num": 1,
        "part": "A",
        "prompt": "A sign-up form wipes every field the instant one input has a typo and shows no explanation. Which two interactivity principles from Week 1 does this most clearly violate? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Predictability & Consistency, and Accessibility"
          },
          {
            "id": "B",
            "text": "Responsiveness & Feedback, and User Control & Freedom"
          },
          {
            "id": "C",
            "text": "Accessibility, and Responsiveness & Feedback"
          },
          {
            "id": "D",
            "text": "User Control & Freedom, and Predictability & Consistency"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Прямой разбор со слайда 28 (Week 1 «Spot the Problem»): отсутствие сообщения об ошибке нарушает **Responsiveness & Feedback**, а принудительное стирание всех введённых полей отбирает у пользователя **User Control & Freedom**."
      },
      {
        "num": 2,
        "part": "A",
        "prompt": "A card uses `box-sizing: border-box` with `width: 300px`, `padding: 24px` on all sides, and `border: 2px solid` on all sides. What is the width of the inner **content** area, in pixels? *(Number · 3 pts)*",
        "code": ".profile-card {\n  box-sizing: border-box;\n  width: 300px;\n  padding: 24px;\n  border: 2px solid #1d4ed8;\n}",
        "options": [
          {
            "id": "A",
            "text": "352"
          },
          {
            "id": "B",
            "text": "274"
          },
          {
            "id": "C",
            "text": "300"
          },
          {
            "id": "D",
            "text": "248"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "При `border-box` общая ширина `300px` уже включает `padding` и `border`. Ширина контента = `300 − 24×2 − 2×2 = 248`. Ловушки: `274` (вычли только по одной стороне), `352` (сложили как при `content-box`)."
      },
      {
        "num": 3,
        "part": "A",
        "prompt": "Which CSS property sets the spacing **between** flex or grid items without adding outer space around the container's edges? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "padding"
          },
          {
            "id": "B",
            "text": "margin"
          },
          {
            "id": "C",
            "text": "gap"
          },
          {
            "id": "D",
            "text": "border-spacing"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "`gap` задаёт отступ исключительно между дочерними элементами Flexbox и CSS Grid (Weeks 2 & 7). `border-spacing` относится только к HTML-таблицам, `padding` добавляет отступ по краям контейнера, `margin` — снаружи каждого элемента."
      },
      {
        "num": 4,
        "part": "A",
        "prompt": "In the Git core workflow, what is the exact effect of running `git add README.md` before `git commit`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Saves a local snapshot of `README.md` before `git commit` attaches a label"
          },
          {
            "id": "B",
            "text": "Syncs `README.md` to the remote branch so `git push` uploads it directly"
          },
          {
            "id": "C",
            "text": "Stages `README.md` changes to be included in the next commit snapshot"
          },
          {
            "id": "D",
            "text": "Locks `README.md` from further edits until `git commit` completes"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Цикл Git (Week 1, слайд 31): `git add` помещает выбранные изменения в staging area (индекс) для следующего коммита; сам снимок создаёт `git commit`, а отправку на GitHub делает `git push`."
      },
      {
        "num": 5,
        "part": "A",
        "prompt": "Which layout tool is specifically designed for a two-dimensional dashboard or photo gallery where items must align across **both** rows and columns simultaneously? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "CSS Grid"
          },
          {
            "id": "B",
            "text": "CSS Flexbox with `flex-wrap`"
          },
          {
            "id": "C",
            "text": "CSS `column-count` multi-column"
          },
          {
            "id": "D",
            "text": "`display: inline-block` flow"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Даже с `flex-wrap: wrap` Flexbox остаётся одномерным (каждая новая строка вычисляет ширины независимо). Только **CSS Grid** отслеживает строки и колонки одновременно в двух измерениях (Week 2, слайды 9–10)."
      },
      {
        "num": 6,
        "part": "A",
        "prompt": "A flex container has `box-sizing: border-box`, `width: 820px`, `padding: 0 20px` (left and right), and `gap: 20px`. It has two children: Child A (`flex: 1`) and Child B (`flex: 3`). How wide is **Child B**, in pixels? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "585"
          },
          {
            "id": "B",
            "text": "600"
          },
          {
            "id": "C",
            "text": "570"
          },
          {
            "id": "D",
            "text": "190"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Доступная ширина внутри padding: `820 − 20×2 = 780px`. Вычитаем 1 промежуток `gap`: `780 − 20 = 760px`. Всего `1 + 3 = 4` доли → 1 доля = `190px`. Child B (`flex: 3`) = `3 × 190 = 570`. Ловушки: `190` (Child A), `585` (забыли gap), `600` (забыли padding)."
      },
      {
        "num": 7,
        "part": "A",
        "prompt": "In TypeScript + React, what does the `?` mean in `avatarUrl?: string;` inside a component's props type? *(Single choice · 2 pts)*",
        "code": "type ProfileCardProps = {\n  name: string;\n  role: string;\n  avatarUrl?: string;\n};",
        "options": [
          {
            "id": "A",
            "text": "`avatarUrl` is optional and may be omitted when rendering `<ProfileCard />`"
          },
          {
            "id": "B",
            "text": "`avatarUrl` accepts `string | null`, yet must still be passed explicitly"
          },
          {
            "id": "C",
            "text": "`avatarUrl` defaults automatically to `\"\"` at runtime whenever omitted"
          },
          {
            "id": "D",
            "text": "TypeScript skips type checks on `avatarUrl`, allowing numbers or booleans"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Символ `?` в TypeScript обозначает необязательное свойство (`string | undefined`) — его можно не передавать (Week 3, слайд 11). Он НЕ разрешает `null` (при `strictNullChecks`), НЕ подставляет `\"\"` в рантайме и НЕ отключает проверку типа."
      },
      {
        "num": 8,
        "part": "A",
        "prompt": "When rendering an array of elements with `.map()` in React, which special prop helps React identify which items changed, were added, or were removed? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "ref"
          },
          {
            "id": "B",
            "text": "key"
          },
          {
            "id": "C",
            "text": "id"
          },
          {
            "id": "D",
            "text": "name"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Проп `key` (например `key={skill.id}`) позволяет React сопоставлять элементы списка между рендерами (Week 3). HTML-атрибут `id` для reconciliation не используется."
      },
      {
        "num": 9,
        "part": "A",
        "prompt": "In the React handler below, `likes` is initially `2`. After clicking the button **once**, what number does `likes` display? *(Number · 3 pts)*",
        "code": "const [likes, setLikes] = useState(2);\n\nfunction handleClick() {\n  setLikes(likes + 1);\n  setLikes(likes + 1);\n  setLikes(likes + 1);\n}",
        "options": [
          {
            "id": "A",
            "text": "5"
          },
          {
            "id": "B",
            "text": "2"
          },
          {
            "id": "C",
            "text": "6"
          },
          {
            "id": "D",
            "text": "3"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Внутри одного рендера `likes` — это снимок (`2`), поэтому все три вызова ставят в очередь `2 + 1 = 3`. Итог — **`3`**, а не `5`. Для суммирования нужен функциональный апдейтер `setLikes(prev => prev + 1)`."
      },
      {
        "num": 10,
        "part": "A",
        "prompt": "Which React Router hook reads dynamic URL segments such as `:eventId` from a route like `events/:eventId`? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "useParams"
          },
          {
            "id": "B",
            "text": "useSearchParams"
          },
          {
            "id": "C",
            "text": "useLocation"
          },
          {
            "id": "D",
            "text": "useMatch"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Все 4 хука реальны в `react-router`! `useParams()` читает динамические сегменты пути (`:eventId`), `useSearchParams()` — query-строку (`?q=...`), `useLocation()` — текущий объект location, `useMatch()` — проверяет совпадение с паттерном (Weeks 4 & 7)."
      },
      {
        "num": 11,
        "part": "A",
        "prompt": "Why does the Week 4 practice add a `postbuild` script copying `docs/index.html` to `docs/404.html` when publishing a React Router app to GitHub Pages? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "React Router's `*` catch-all cannot render `<NotFoundPage />` without a static `404.html`"
          },
          {
            "id": "B",
            "text": "GitHub Pages cannot resolve `import.meta.env.BASE_URL` unless `404.html` exists in `docs/`"
          },
          {
            "id": "C",
            "text": "So refreshing a deep client route like `/skills` still boots the React app"
          },
          {
            "id": "D",
            "text": "Vite omits hashed script tags from `index.html` whenever `outDir` is set to `docs`"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "На статическом GitHub Pages после F5 на `/skills` файла `skills/index.html` нет, и хостинг отдаёт `404.html`. Копия `index.html` в `404.html` загружает SPA-приложение, и React Router сам открывает нужный маршрут (Weeks 4 & 7)."
      },
      {
        "num": 12,
        "part": "A",
        "prompt": "Where should `<LikesProvider>` be placed in a React Router app so that the like count survives navigating between Home, Skills, and Contact? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Inside `HomePage.tsx`, because Context persists values across route unmounts"
          },
          {
            "id": "B",
            "text": "Above `<Routes>` so the provider stays mounted across every route change"
          },
          {
            "id": "C",
            "text": "Inside `Header.tsx` alongside `<NavLink />` to avoid re-rendering `<Outlet />`"
          },
          {
            "id": "D",
            "text": "Around each `<Route>` element separately so every page reads the shared channel"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Context сам по себе не переживает размонтирование своего провайдера, а отдельные провайдеры на каждом маршруте создают изолированные независимые стейты. Провайдер должен стоять **над `<Routes>`** (Week 4, слайд 14)."
      },
      {
        "num": 13,
        "part": "A",
        "prompt": "In Figma-to-CSS handoff, a designer defines a variable named `color/primary` with value `#1D4ED8`. How is it written in `tokens.css` according to Week 5? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`--color-primary: #1d4ed8;` inside `:root`"
          },
          {
            "id": "B",
            "text": "`--color/primary: #1d4ed8;` inside `:root`"
          },
          {
            "id": "C",
            "text": "`color-primary: #1d4ed8;` inside `html, body`"
          },
          {
            "id": "D",
            "text": "`$color-primary: #1d4ed8;` inside `:root`"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Токены из Figma переносятся в `tokens.css` как CSS custom properties в `:root` с префиксом `--`, а слэш `/` заменяется на дефис `-`: `--color-primary: #1d4ed8;` (Week 5, слайд 16). `$var` — синтаксис Sass, не нативного CSS."
      },
      {
        "num": 14,
        "part": "A",
        "prompt": "Which of the following are part of the five **WCAG 2.2 Level AA** accessibility checks covered in Week 5? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Every interactive target must be at least `44 × 44` CSS px to pass WCAG 2.2 Level AA"
          },
          {
            "id": "B",
            "text": "Meaning is never conveyed by colour alone (underline links or pair colour with text/icon)"
          },
          {
            "id": "C",
            "text": "Normal 16px body text requires a minimum contrast ratio of `7 : 1` under Level AA"
          },
          {
            "id": "D",
            "text": "Interactive controls operate via keyboard (Tab/Enter) with a visible focus indicator"
          },
          {
            "id": "E",
            "text": "Normal body text maintains a contrast ratio of at least `4.5 : 1` against its background"
          }
        ],
        "correct": [
          "B",
          "D",
          "E"
        ],
        "choose": 3,
        "explanation": "Пять проверок WCAG 2.2 Level AA (Week 5, слайд 17): Contrast (`4.5:1` body / `3:1` large — `7:1` это AAA!), Keyboard (Tab/Enter + visible focus), Target size (минимум AA = `24×24`, а `44` — рекомендация комфорта для тача!), Names (`alt`/`label`), Not colour alone."
      },
      {
        "num": 15,
        "part": "A",
        "prompt": "What is the minimum pointer **target size** (`N × N` CSS pixels) required by **WCAG 2.2 Level AA** (before the 44px touch comfort guideline)? Type `N`. *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "32"
          },
          {
            "id": "B",
            "text": "16"
          },
          {
            "id": "C",
            "text": "44"
          },
          {
            "id": "D",
            "text": "24"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "WCAG 2.2 Level AA требует минимум **`24`** (`24 × 24` CSS px), а `44` — рекомендация для комфортного нажатия пальцем на мобильных экранах (Week 5, слайд 17)."
      },
      {
        "num": 16,
        "part": "A",
        "prompt": "Why does `<div onClick={handleLike}>Like</div>` fail both accessibility and React Testing Library's `screen.getByRole('button')`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "A `<div>` lacks a button role, is missed by screen readers, and skips Tab focus"
          },
          {
            "id": "B",
            "text": "`userEvent.click()` ignores `onClick` handlers attached to non-form elements"
          },
          {
            "id": "C",
            "text": "A `<div>` takes Tab focus, yet hides its label unless `aria-label` is set"
          },
          {
            "id": "D",
            "text": "`getByRole('button')` matches only `<button type=\"submit\">` inside forms"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Доступная разметка = тестируемая разметка (Week 5, слайд 17). У `<div>` нет семантической роли `button`, скринридер не считает его кнопкой, и клавиша Tab на него не попадает — в отличие от настоящего `<button>`."
      },
      {
        "num": 17,
        "part": "A",
        "prompt": "Which React prop sets the starting text of an **uncontrolled** `<input>` without turning it into a controlled input? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "value"
          },
          {
            "id": "B",
            "text": "defaultValue"
          },
          {
            "id": "C",
            "text": "defaultChecked"
          },
          {
            "id": "D",
            "text": "placeholder"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "В неконтролируемом текстовом `<input>` начальное значение задаётся через `defaultValue` (передача `value` сделает поле контролируемым, `defaultChecked` — для checkbox/radio, `placeholder` — только подсказка) (Week 6, слайд 9)."
      },
      {
        "num": 18,
        "part": "A",
        "prompt": "When should a form show a field's **first** validation error message for the best user experience? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "On blur (`onBlur`) or submit (`onSubmit`), clearing it as soon as the input is fixed"
          },
          {
            "id": "B",
            "text": "On the first `onChange` keystroke so users see instant feedback before moving on"
          },
          {
            "id": "C",
            "text": "Only after the server rejects the payload, keeping client checks silent on submit"
          },
          {
            "id": "D",
            "text": "Keep inline errors hidden and disable Submit until `Object.keys(errors).length === 0`"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Показывать первую ошибку на `onChange` слишком рано (пользователь ещё не закончил вводить email), а отключённая кнопка Submit не может объяснить, что именно не заполнено. Правило Week 6 (слайд 15): `touched[field] || submitAttempted ? errors[field] : undefined`, а после исправления ошибка исчезает сразу."
      },
      {
        "num": 19,
        "part": "A",
        "prompt": "What bug is hidden in the validation rule below when the requirement is **\"name must be at least 2 characters\"**? *(Single choice · 2 pts)*",
        "code": "if (values.fullName.length < 2) {\n  errors.fullName = 'Enter your full name';\n}",
        "options": [
          {
            "id": "A",
            "text": "Using `< 2` instead of `<= 2` rejects valid 2-character names like `\"Al\"`"
          },
          {
            "id": "B",
            "text": "Assigning `errors.fullName` mutates React state directly during render"
          },
          {
            "id": "C",
            "text": "Checking `.length` crashes whenever the controlled input starts at `\"\"`"
          },
          {
            "id": "D",
            "text": "Missing `.trim()` lets whitespace like `\"   \"` pass as a valid name"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Разбор из Week 6 (слайды 13 и 17): три пробела `\"   \"` имеют `.length === 3`, поэтому без `.trim()` проходят проверку как валидное имя. Правильно: `values.fullName.trim().length < 2`."
      },
      {
        "num": 20,
        "part": "A",
        "prompt": "Why is hiding `<NavLink to=\"/drafts\">Drafts</NavLink>` when `!signedIn` **not** sufficient to protect the `/drafts` page? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "React Router prefetches all `<Route>` views on mount, exposing `/drafts` in the menu"
          },
          {
            "id": "B",
            "text": "`{signedIn && ...}` only hides the link visually while leaving it focusable via Tab"
          },
          {
            "id": "C",
            "text": "Every declared `<Route>` requires a rendered `<NavLink>` or React Router loads `*`"
          },
          {
            "id": "D",
            "text": "Anyone can still open `/drafts` directly via the URL without a route guard"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Скрытие ссылки в меню не закрывает сам маршрут: любой пользователь может набрать `/drafts` в адресной строке. Нужен layout-route `<RequireSignIn />`, который проверяет `signedIn` до рендера и делает `<Navigate to=\"/signin\" replace />` (Week 7, слайды 14 и 17)."
      },
      {
        "num": 21,
        "part": "B",
        "prompt": "In a mobile app with bottom **Tabs** (where each tab holds its own navigation **Stack**), what happens to Tab A's stack when the user switches to Tab B and later taps back to Tab A? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Tab A unmounts detail screens on blur, resetting to its root screen on return"
          },
          {
            "id": "B",
            "text": "Tab A preserves its own navigation stack intact without popping pushed screens"
          },
          {
            "id": "C",
            "text": "Tab B pushes onto Tab A's stack so pressing Back from Tab B returns to Tab A"
          },
          {
            "id": "D",
            "text": "Both tabs share one global stack, popping Tab A whenever Tab B pushes a route"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "В мобильной навигации (Week 9, слайд 5) вкладки (Tabs) держат независимые стеки рядом друг с другом: переключение на Tab B не снимает (не делает `pop`) экраны со стека Tab A."
      },
      {
        "num": 22,
        "part": "B",
        "prompt": "Which React Native core component must wrap every visible string of text (replacing HTML's `<p>`, `<span>`, and `<h1>`)? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "TextInput"
          },
          {
            "id": "B",
            "text": "View"
          },
          {
            "id": "C",
            "text": "Label"
          },
          {
            "id": "D",
            "text": "Text"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "В React Native любой отображаемый текст обязан находиться внутри `<Text>` (Week 8, слайд 10). `<TextInput>` — поле ввода, `<View>` — контейнер разметки."
      },
      {
        "num": 23,
        "part": "B",
        "prompt": "Which of the following statements accurately compare **`ScrollView`** and **`FlatList`** in React Native? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`ScrollView` mounts all children upfront, fitting short screens like forms or details"
          },
          {
            "id": "B",
            "text": "`FlatList` requires mapping JSX children manually via `<FlatList>{items.map(...)}</FlatList>`"
          },
          {
            "id": "C",
            "text": "`ScrollView` automatically virtualizes off-screen views once a list exceeds 100 items"
          },
          {
            "id": "D",
            "text": "`FlatList` virtualizes items near the viewport using `data`, `renderItem`, and `keyExtractor`"
          },
          {
            "id": "E",
            "text": "`FlatList` supports only single-column feeds and lacks built-in grid or empty-state props"
          }
        ],
        "correct": [
          "A",
          "D"
        ],
        "choose": 2,
        "explanation": "`ScrollView` рендерит всех потомков сразу (не виртуализирует даже при 100+ элементах), а `FlatList` виртуализирует длинные списки и поддерживает `numColumns`, `ListEmptyComponent` и pull-to-refresh (Week 9, слайд 14)."
      },
      {
        "num": 24,
        "part": "B",
        "prompt": "In React Native's `<Pressable>`, roughly how many **milliseconds** must a user hold a finger down before `onLongPress` fires by default? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "1000"
          },
          {
            "id": "B",
            "text": "250"
          },
          {
            "id": "C",
            "text": "500"
          },
          {
            "id": "D",
            "text": "100"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "По умолчанию `onLongPress` у `<Pressable>` срабатывает примерно через **`500`** мс удержания (Week 9, слайд 10)."
      },
      {
        "num": 25,
        "part": "B",
        "prompt": "Which component (from `react-native-safe-area-context`) adds padding so your mobile UI is not covered by the status bar, camera notch, or bottom home indicator? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "StatusBar"
          },
          {
            "id": "B",
            "text": "SafeAreaView"
          },
          {
            "id": "C",
            "text": "KeyboardAvoidingView"
          },
          {
            "id": "D",
            "text": "SafeAreaProvider"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "`SafeAreaView` (из `react-native-safe-area-context`) автоматически добавляет отступы от выреза камеры (notch), статус-бара и home indicator (Week 9, слайд 15). `SafeAreaProvider` лишь поставляет инсеты в контекст, `StatusBar` управляет видом статус-бара, `KeyboardAvoidingView` — клавиатурой."
      },
      {
        "num": 26,
        "part": "B",
        "prompt": "How does `<TextInput>`'s `onChangeText` callback in React Native differ from HTML `<input>`'s `onChange`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`onChangeText` receives a synthetic event holding the text at `event.nativeEvent.text`"
          },
          {
            "id": "B",
            "text": "`onChangeText` fires only once on blur (`onEndEditing`) to reduce native re-renders"
          },
          {
            "id": "C",
            "text": "`onChangeText` makes `<TextInput>` uncontrolled so its value is read with `useRef`"
          },
          {
            "id": "D",
            "text": "`onChangeText` passes the new text string directly, so `onChangeText={setQuery}` works"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "В React Native `onChangeText` сразу передаёт новую строку (можно писать `onChangeText={setQuery}`), тогда как `onChange` передаёт объект события с `event.nativeEvent.text` (Week 9, слайд 12)."
      },
      {
        "num": 27,
        "part": "C",
        "prompt": "Why does `http://localhost:8081/api/events.json` work in your laptop browser but **fail** when your Expo Go app runs on a physical phone? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Mobile OS policies allow `localhost` in emulators but block all HTTP JSON on phones"
          },
          {
            "id": "B",
            "text": "On a physical phone, `localhost` resolves to the phone itself, not your laptop"
          },
          {
            "id": "C",
            "text": "Metro reserves port `8081` strictly for Fast Refresh, rejecting `fetch` on devices"
          },
          {
            "id": "D",
            "text": "Expo Go enforces browser CORS rules on `localhost` unless `--tunnel` is enabled"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Самый частый баг Week 10 (слайд 16): на физическом телефоне `localhost` (`127.0.0.1`) указывает на сам телефон, где ваш локальный сервер не запущен. Нужен публичный URL (например GitHub Pages) или LAN IP ноутбука."
      },
      {
        "num": 28,
        "part": "C",
        "prompt": "In TanStack Query, which numeric option (in milliseconds) defines how long fetched data is considered **fresh** before a screen mount triggers a background refetch? *(Term · 3 pts)*",
        "code": "useQuery({\n  queryKey: ['events'],\n  queryFn: fetchEvents,\n  ________: 60_000,\n});",
        "options": [
          {
            "id": "A",
            "text": "refetchInterval"
          },
          {
            "id": "B",
            "text": "gcTime"
          },
          {
            "id": "C",
            "text": "staleTime"
          },
          {
            "id": "D",
            "text": "retryDelay"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Все 4 опции реальны в TanStack Query v5! `staleTime` — время свежести данных (по умолчанию `0`), `gcTime` — время жизни неактивного кэша в памяти (по умолчанию 5 мин), `refetchInterval` — периодический поллинг, `retryDelay` — пауза между повторами (Week 10, слайд 15)."
      },
      {
        "num": 29,
        "part": "C",
        "prompt": "A GitHub Pages JSON response includes the header `cache-control: max-age=600`. For how many **minutes** may the browser reuse this cached response? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "6"
          },
          {
            "id": "B",
            "text": "60"
          },
          {
            "id": "C",
            "text": "10"
          },
          {
            "id": "D",
            "text": "600"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "`max-age` в HTTP всегда указывается в секундах: `600 ÷ 60 = 10` минут (Week 10, слайды 5 и 15)."
      },
      {
        "num": 30,
        "part": "C",
        "prompt": "Why does `useEffect` in the snippet below trigger an **infinite loop** of network requests? *(Single choice · 2 pts)*",
        "code": "useEffect(() => {\n  fetchEvents().then(setEvents);\n});",
        "options": [
          {
            "id": "A",
            "text": "Missing `[]` runs the effect after every render, and `setEvents` triggers another render"
          },
          {
            "id": "B",
            "text": "Passing `setEvents` directly to `.then()` invokes it immediately during each render"
          },
          {
            "id": "C",
            "text": "Running a Promise without `AbortController` re-fires the effect once it resolves"
          },
          {
            "id": "D",
            "text": "Strict Mode keeps repeating effects without cleanup until `setEvents` receives `[]`"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Баг №3 из Week 10 (слайд 16): без массива зависимостей `[]` эффект выполняется после **каждого** рендера. `setEvents` вызывает ре-рендер → снова запускается `useEffect` → бесконечный цикл запросов. Strict Mode запускает эффект дважды только при монтировании, а не бесконечно."
      },
      {
        "num": 31,
        "part": "C",
        "prompt": "Which of the following statements about **`AsyncStorage`** in React Native are true? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Keys written to `AsyncStorage` sync across devices using iCloud or Google backup"
          },
          {
            "id": "B",
            "text": "Values saved with `AsyncStorage.setItem` are encrypted using OS Keychain/Keystore"
          },
          {
            "id": "C",
            "text": "Every operation (`getItem`, `setItem`, `removeItem`) is asynchronous and returns a Promise"
          },
          {
            "id": "D",
            "text": "Calling `getItem` on an unsaved key resolves to `null` rather than throwing an error"
          },
          {
            "id": "E",
            "text": "It persists string values only, so arrays and objects must use `JSON.stringify`"
          }
        ],
        "correct": [
          "C",
          "D",
          "E"
        ],
        "choose": 3,
        "explanation": "`AsyncStorage` (Week 11, слайд 7): хранит только строки, все методы асинхронные, а для отсутствующего ключа `getItem` возвращает `null`. Он НЕ шифрует данные (это `expo-secure-store`) и НЕ синхронизируется между устройствами."
      },
      {
        "num": 32,
        "part": "C",
        "prompt": "When querying a public holidays API with `queryKey: ['holidays', year]`, what happens when a user opens two different events that both take place in `2026` (while data is fresh)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "TanStack Query sends two requests because each detail screen has a different `eventId`"
          },
          {
            "id": "B",
            "text": "TanStack Query sends one request and serves the second screen from `['holidays', 2026]`"
          },
          {
            "id": "C",
            "text": "The second screen refetches and overwrites the cache because `year` is a number"
          },
          {
            "id": "D",
            "text": "TanStack Query merges `['holidays', 2026]` into `['events']`, invalidating the list"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Параметризованный ключ `['holidays', year]` кэширует ответ по году (Week 11, слайд 13): два разных события за `2026` обращаются к одному и тому же ключу `['holidays', 2026]`, поэтому второй экран сразу берёт свежие данные из кэша."
      },
      {
        "num": 33,
        "part": "C",
        "prompt": "Which network protocol establishes a persistent, bidirectional (full-duplex) connection so a server can push chat messages to clients immediately without repeated polling? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "SSE"
          },
          {
            "id": "B",
            "text": "WebSocket"
          },
          {
            "id": "C",
            "text": "GraphQL"
          },
          {
            "id": "D",
            "text": "HTTP/2"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "`WebSocket` держит постоянное двунаправленное (full-duplex) соединение (Week 12). Ловушка — `SSE` (Server-Sent Events) работает только в одну сторону (сервер → клиент), а не двунаправленно."
      },
      {
        "num": 34,
        "part": "C",
        "prompt": "Which local storage option is the best fit for storing **thousands of structured rows** that a mobile app needs to filter and sort with SQL `WHERE` clauses? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`expo-secure-store`"
          },
          {
            "id": "B",
            "text": "`AsyncStorage`"
          },
          {
            "id": "C",
            "text": "`IndexedDB`"
          },
          {
            "id": "D",
            "text": "`expo-sqlite`"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Таблица выбора хранилищ (Week 11, слайд 10): на мобильном для тысяч структурированных записей, `WHERE` и сортировки берут **`expo-sqlite`**. `IndexedDB` — браузерное хранилище для веба, `AsyncStorage` — простые key-value строки, `expo-secure-store` — небольшие секреты/токены."
      },
      {
        "num": 35,
        "part": "D",
        "prompt": "How should a backend server store user passwords in its database? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "As a salted hash using a slow algorithm like bcrypt or Argon2"
          },
          {
            "id": "B",
            "text": "As an unsalted SHA-256 digest so sign-in verification stays fast"
          },
          {
            "id": "C",
            "text": "Encrypted with AES-256 so the server can recover forgotten passwords"
          },
          {
            "id": "D",
            "text": "Signed inside a JWT payload to detect database tampering on login"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Пароли хранят в виде одностороннего хеша с уникальной солью и медленным алгоритмом (bcrypt / Argon2), устойчивым к перебору (Week 13). Быстрый несолёный SHA-256 уязвим к rainbow tables и GPU-брутфорсу, а симметричное AES-шифрование обратимо при утечке ключа."
      },
      {
        "num": 36,
        "part": "D",
        "prompt": "Which cookie attribute prevents client-side JavaScript (`document.cookie`) from reading an authentication cookie, protecting it against XSS theft? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "HttpOnly"
          },
          {
            "id": "B",
            "text": "Secure"
          },
          {
            "id": "C",
            "text": "SameSite"
          },
          {
            "id": "D",
            "text": "Partitioned"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Флаг `HttpOnly` закрывает cookie от чтения через `document.cookie` (защита от XSS). `Secure` ограничивает отправку только по HTTPS, `SameSite` защищает от CSRF, `Partitioned` изолирует сторонние cookie по сайту (Week 13)."
      },
      {
        "num": 37,
        "part": "D",
        "prompt": "Why does rendering `{comment}` in JSX protect against most **XSS** attacks, whereas `dangerouslySetInnerHTML` is risky? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "JSX strips `<script>` tags with a built-in sanitizer, while `dangerouslySetInnerHTML` skips it"
          },
          {
            "id": "B",
            "text": "`dangerouslySetInnerHTML` bypasses Content Security Policy, while `{comment}` enforces it"
          },
          {
            "id": "C",
            "text": "JSX escapes text so tags render literally, while `dangerouslySetInnerHTML` injects raw HTML"
          },
          {
            "id": "D",
            "text": "`{comment}` validates markup on the server first, whereas `dangerouslySetInnerHTML` runs locally"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "React при интерполяции `{comment}` **экранирует** спецсимволы (`<` → `&lt;`), выводя теги как безопасный текст (а не вырезает их санитайзером). `dangerouslySetInnerHTML` вставляет сырой HTML прямо в DOM, открывая путь для XSS (Week 13)."
      },
      {
        "num": 38,
        "part": "D",
        "prompt": "To keep animations running smoothly at **60 frames per second (fps)** without dropping frames, what is the maximum whole number of **milliseconds** available to render a single frame (rounded down)? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "33"
          },
          {
            "id": "B",
            "text": "60"
          },
          {
            "id": "C",
            "text": "8"
          },
          {
            "id": "D",
            "text": "16"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "`1000 мс ÷ 60 кадров = 16.66... мс` → округляем вниз до **`16`** мс на кадр (`33` — 30 fps, `8` — 120 fps) (Week 14)."
      },
      {
        "num": 39,
        "part": "D",
        "prompt": "Which of the following practices genuinely improve web or mobile application **performance**? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Lazy-loading route bundles on demand using `React.lazy` and `<Suspense>`"
          },
          {
            "id": "B",
            "text": "Debouncing search inputs so an API is not queried on every single keystroke"
          },
          {
            "id": "C",
            "text": "Replacing `ScrollView` with `FlatList` for lists of hundreds of mobile items"
          },
          {
            "id": "D",
            "text": "Setting `Cache-Control: no-store` on hashed Vite JS/CSS bundles to stay fresh"
          },
          {
            "id": "E",
            "text": "Wrapping every tiny component and arithmetic expression in `useMemo` by default"
          }
        ],
        "correct": [
          "A",
          "B",
          "C"
        ],
        "choose": 3,
        "explanation": "Реально ускоряют приложение: code splitting (`React.lazy`), debounce поиска и виртуализация `FlatList`. Отключать кэширование хэшированных бандлов (`no-store`) вредно для повторных визитов, а слепое оборачивание всех мелких вычислений в `useMemo` добавляет лишний оверхед (Week 14)."
      },
      {
        "num": 40,
        "part": "D",
        "prompt": "In a GitHub Actions CI workflow, what is the exact purpose of the step `tsc --noEmit`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Builds `docs/` while omitting `.map` source maps to shrink the deploy bundle"
          },
          {
            "id": "B",
            "text": "Runs type checks plus ESLint rules and auto-fixes formatting without commits"
          },
          {
            "id": "C",
            "text": "Type-checks the project and fails CI on errors without emitting `.js` files"
          },
          {
            "id": "D",
            "text": "Runs Vitest test suites in TypeScript mode while suppressing verbose logs"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "`tsc --noEmit` запускает компилятор TypeScript только для проверки типов (без генерации JS-файлов — сборкой занимается Vite). При ошибке типов команда завершается с ненулевым кодом и останавливает CI (Week 14)."
      }
    ]
  },
  {
    "id": "iwamad-v3",
    "tag": "IWaMAD · Web & Mobile",
    "title": "IWaMAD — Variant 3",
    "subtitle": "Full Final Exam Simulation (Weeks 1–14 · 40 Qs · 100 pts)",
    "durationMinutes": 50,
    "builtin": false,
    "caseInfo": null,
    "questions": [
      {
        "num": 1,
        "part": "A",
        "prompt": "How does **Tailwind CSS** differ from writing traditional CSS stylesheets? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Generates scoped CSS Modules per component so `.card` classes never collide"
          },
          {
            "id": "B",
            "text": "Applies small utility classes (`p-4 rounded-lg`) directly in markup instead of custom stylesheets"
          },
          {
            "id": "C",
            "text": "Compiles CSS rules into inline `style={{ ... }}` JS objects at runtime to skip stylesheets"
          },
          {
            "id": "D",
            "text": "Provides pre-styled UI widgets like `<Card>` and `<Navbar>` that replace HTML tags"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Tailwind CSS — utility-first фреймворк (Week 2, слайд 14): вы комбинируете мелкие утилитарные классы прямо в HTML/JSX (`p-4 rounded-lg`), не придумывая имена классов в отдельном файле. CSS Modules, CSS-in-JS inline styles и готовые библиотеки виджетов — это другие подходы."
      },
      {
        "num": 2,
        "part": "A",
        "prompt": "A CSS Grid container is `650px` wide with no padding, `gap: 16px`, and `grid-template-columns: repeat(auto-fill, minmax(200px, 1fr))`. How many **columns** fit in a single row? *(Number · 3 pts)*",
        "code": ".card-grid {\n  display: grid;\n  width: 650px;\n  gap: 16px;\n  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\n}",
        "options": [
          {
            "id": "A",
            "text": "1"
          },
          {
            "id": "B",
            "text": "4"
          },
          {
            "id": "C",
            "text": "3"
          },
          {
            "id": "D",
            "text": "2"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Проверяем минимальную ширину (паттерн из Week 7, слайд 13): 3 колонки требуют `3×200 + 2×16 = 632px ≤ 650px` (помещаются), а 4 колонки требуют `4×200 + 3×16 = 848px > 650px` (не помещаются). Итого **`3`** колонки."
      },
      {
        "num": 3,
        "part": "A",
        "prompt": "In React JSX, what happens if you name a custom component `function profileCard()` (lowercase `p`) and render `<profileCard />`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "JSX treats lowercase `<profileCard />` as an HTML tag rather than a component"
          },
          {
            "id": "B",
            "text": "React renders it normally on web, yet skips TypeScript prop checks on lowercase tags"
          },
          {
            "id": "C",
            "text": "Vite auto-capitalizes `profileCard` during bundling when imported from `components/`"
          },
          {
            "id": "D",
            "text": "React runs `profileCard()` once on mount, but cannot attach `useState` hooks to it"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Имена React-компонентов обязаны начинаться с **заглавной** буквы (`ProfileCard`), иначе JSX компилирует `<profileCard />` в строковый HTML-тег `'profileCard'`, а не в вызов вашей функции (Week 3, слайд 7)."
      },
      {
        "num": 4,
        "part": "A",
        "prompt": "What bug exists in the JSX button below? *(Single choice · 2 pts)*",
        "code": "<button onClick={handleLike()}>Like</button>",
        "options": [
          {
            "id": "A",
            "text": "Omitting the `event` parameter makes `event.preventDefault()` fail on click"
          },
          {
            "id": "B",
            "text": "Passing a non-arrow handler loses lexical `this` binding during re-renders"
          },
          {
            "id": "C",
            "text": "`handleLike()` executes immediately during render instead of waiting for a click"
          },
          {
            "id": "D",
            "text": "React runs `handleLike()` once on mount and caches its return value as handler"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "В `onClick={handleLike}` передаётся ссылка на функцию, а `onClick={handleLike()}` вызывает её прямо во время рендера (Week 3, слайд 8). Если `handleLike` вызывает setter из `useState`, это немедленно приведёт к бесконечному циклу ре-рендеров."
      },
      {
        "num": 5,
        "part": "A",
        "prompt": "Two buttons sit side by side inside a flex row (`gap: 0`). Each button uses `box-sizing: border-box` with `width: 120px`, `padding: 12px`, `border: 2px solid`, and `margin: 0 10px` (10px left and 10px right). Flex-item margins do not collapse. What is the **total horizontal width** occupied by both buttons including their outer margins, in pixels? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "260"
          },
          {
            "id": "B",
            "text": "240"
          },
          {
            "id": "C",
            "text": "280"
          },
          {
            "id": "D",
            "text": "336"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "При `border-box` ширина каждой кнопки уже `120px` (padding и border внутри неё). Внешние горизонтальные поля: `10 + 10 = 20px` → `140px` на кнопку. Во Flexbox маржины не схлопываются: `140 × 2 = 280`. Ловушки: `240` (забыли margin), `260` (схлопнули средние margin), `336` (прибавили padding и border при `border-box`)."
      },
      {
        "num": 6,
        "part": "A",
        "prompt": "When installing **React Router v8** for the course project (Week 4), which npm package should you install? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`react-router-dom`"
          },
          {
            "id": "B",
            "text": "`react-router`"
          },
          {
            "id": "C",
            "text": "`@react-router/web`"
          },
          {
            "id": "D",
            "text": "`react-router-vite`"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "В React Router v8 всё объединено в один пакет `react-router` (слайд 7 и методичка Week 4). Старые туториалы ставят `react-router-dom`, что относится к v7 и ниже."
      },
      {
        "num": 7,
        "part": "A",
        "prompt": "Which React Router component navigates in-app without a full page reload AND automatically applies an `.active` CSS class when its destination matches the current URL? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Outlet"
          },
          {
            "id": "B",
            "text": "Navigate"
          },
          {
            "id": "C",
            "text": "Link"
          },
          {
            "id": "D",
            "text": "NavLink"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Все 4 компонента — настоящие экспорты `react-router`. `<Link>` делает SPA-переход без `.active`, `<Navigate>` делает редирект, `<Outlet>` рендерит дочерний маршрут, а `<NavLink>` добавляет класс `.active` активной ссылке (Weeks 4 & 5)."
      },
      {
        "num": 8,
        "part": "A",
        "prompt": "Which React hook reads the current value provided by the nearest matching Context provider above a component in the tree? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "useContext"
          },
          {
            "id": "B",
            "text": "useReducer"
          },
          {
            "id": "C",
            "text": "createContext"
          },
          {
            "id": "D",
            "text": "useSyncExternalStore"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Все 4 API реальны в React! `createContext` создаёт контекст (шаг 1), а `useContext` считывает значение из ближайшего провайдера выше в дереве (шаг 3) (Week 4)."
      },
      {
        "num": 9,
        "part": "A",
        "prompt": "In React Testing Library's recommended query priority, which query method should you reach for **first** to find elements the same way a user and screen reader do? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "getByText"
          },
          {
            "id": "B",
            "text": "getByTestId"
          },
          {
            "id": "C",
            "text": "getByLabelText"
          },
          {
            "id": "D",
            "text": "getByRole"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Все 4 — реальные запросы React Testing Library! Приоритет из Week 4 (слайд 20): 1) `getByRole`, 2) `getByLabelText`, 3) `getByText`, 4) `getByTestId` (крайний случай)."
      },
      {
        "num": 10,
        "part": "A",
        "prompt": "In the testing pyramid from Week 4, which tier has the **fewest** tests because they are the **slowest** and run in a real browser? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Static type & lint checks"
          },
          {
            "id": "B",
            "text": "End-to-end (E2E) tests"
          },
          {
            "id": "C",
            "text": "Component tests"
          },
          {
            "id": "D",
            "text": "Unit tests"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Пирамида тестирования (Week 4, слайд 19): внизу много быстрых **Unit**-тестов (одна функция), посередине **Component**-тесты (render/click/check в jsdom), а наверху немного медленных **End-to-end (E2E)** тестов в реальном браузере."
      },
      {
        "num": 11,
        "part": "A",
        "prompt": "During a 5-minute **usability test**, the participant hesitates and asks where to click to open a blog post. What should you do? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Stay silent, let them think aloud, and record what they try next"
          },
          {
            "id": "B",
            "text": "Briefly explain the card interaction so they finish inside five minutes"
          },
          {
            "id": "C",
            "text": "Pause the task and ask whether they find the card layout clean and clear"
          },
          {
            "id": "D",
            "text": "Give a quick navbar tour first, then restart to remove onboarding friction"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Три правила usability-тестирования (Week 5, слайд 12): дай задачу (не тур), наблюдай и **не помогай** («the moment you explain, the test is over»), записывай факты действий и сюрпризов, а не мнения («дизайн чистый»)."
      },
      {
        "num": 12,
        "part": "A",
        "prompt": "According to the usability testing rule of thumb presented in Week 5, testing a prototype with roughly how many **users** is enough to uncover most of the major usability problems? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "5"
          },
          {
            "id": "B",
            "text": "50"
          },
          {
            "id": "C",
            "text": "1"
          },
          {
            "id": "D",
            "text": "20"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Классическое правило юзабилити-тестирования (Week 5, слайд 12): **5 человек** выявляют большинство крупных проблем интерфейса."
      },
      {
        "num": 13,
        "part": "A",
        "prompt": "How do **UX (User Experience)** and **UI (User Interface)** differ according to Week 5? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "UX covers interactive controls and states; UI covers layout grids, type, and colour tokens"
          },
          {
            "id": "B",
            "text": "UX measures visual consistency and clarity; UI measures task success, time, and errors"
          },
          {
            "id": "C",
            "text": "UI brand colours must be finalized first before UX testing can evaluate navigation flows"
          },
          {
            "id": "D",
            "text": "UX focuses on accomplishing goals (success, time, errors); UI covers what users see and touch"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "UX отвечает на вопрос «может ли пользователь сделать то, зачем пришёл?» (измеряется успехом, временем, ошибками), а UI — «что он видит и нажимает» (layout, typography, colour, controls, states: hover/focus/disabled/loading) (Week 5, слайд 6). Не путай их определения местами!"
      },
      {
        "num": 14,
        "part": "A",
        "prompt": "A React component renders an empty controlled input `<input value={name} onChange={e => setName(e.target.value)} />`. After the initial mount render, the user types the 5-letter word `\"Aisha\"` one key at a time. How many **additional** re-renders occur from typing those 5 letters? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "0"
          },
          {
            "id": "B",
            "text": "5"
          },
          {
            "id": "C",
            "text": "6"
          },
          {
            "id": "D",
            "text": "1"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Контролируемый инпут вызывает `setName` и перерисовывает компонент на **каждое** нажатие клавиши (Week 6, слайд 10). 5 букв = **5** дополнительных ре-рендеров (`0` — для uncontrolled, `6` — если прибавить исходный mount-рендер)."
      },
      {
        "num": 15,
        "part": "A",
        "prompt": "Which React input event fires when a user **leaves** (unfocuses) a form field, making it the ideal moment to mark `touched[field] = true` and reveal a validation error? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "onFocus"
          },
          {
            "id": "B",
            "text": "onInput"
          },
          {
            "id": "C",
            "text": "onBlur"
          },
          {
            "id": "D",
            "text": "onInvalid"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Все 4 события реальны в React/DOM! `onBlur` срабатывает при потере фокуса полем ввода (Week 6, слайд 15), `onFocus` — при входе в поле, `onInput` — при вводе символов, `onInvalid` — при провале встроенной HTML-валидации на submit."
      },
      {
        "num": 16,
        "part": "A",
        "prompt": "Which of the following are good practices for **accessible form error handling**? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Preserve user input and keep Submit enabled so clicking it reveals missing fields"
          },
          {
            "id": "B",
            "text": "Use `placeholder` text instead of `<label>` when the field purpose looks obvious"
          },
          {
            "id": "C",
            "text": "Disable the Submit button until every validation rule passes with zero errors"
          },
          {
            "id": "D",
            "text": "Mark invalid inputs with a red border and a top `\"Invalid input\"` banner only"
          },
          {
            "id": "E",
            "text": "Set `aria-invalid=\"true\"` and link the input to its error via `aria-describedby`"
          }
        ],
        "correct": [
          "A",
          "E"
        ],
        "choose": 2,
        "explanation": "Доступные ошибки форм (Week 6, слайд 16): видимый `<label htmlFor>` (placeholder не заменяет label!), `aria-invalid=\"true\"`, `aria-describedby`, конкретное сообщение «как исправить» (не «Invalid input»), сохранение введённого текста и активная кнопка Submit (отключённая кнопка не объясняет, чего не хватает)."
      },
      {
        "num": 17,
        "part": "A",
        "prompt": "Why does Week 6 recommend computing validation `errors` via a pure `validate(values)` call during render instead of storing `errors` in `useState({})`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "React batches `setValues` and `setErrors` asynchronously, which breaks controlled input cursor positions on fast typing"
          },
          {
            "id": "B",
            "text": "Storing `errors` in `useState` prevents TypeScript from inferring optional field keys on the error object"
          },
          {
            "id": "C",
            "text": "Calling `validate(values)` in render skips validation automatically when fields are untouched, eliminating the need for `touched` state"
          },
          {
            "id": "D",
            "text": "Derived errors can never go stale against `values`, and the pure function is fast to unit-test without a DOM"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "«Store the minimum, derive the rest» (Weeks 6 & 7): хранение `errors` в отдельном `useState` ведёт к рассинхронизации (устаревшим ошибкам). Чистая функция `validate(values)` всегда соответствует текущим `values` и тестируется за миллисекунды без DOM. Состояние `touched` всё равно нужно — оно отвечает за момент показа ошибки."
      },
      {
        "num": 18,
        "part": "A",
        "prompt": "What is a major benefit of pairing **Zod** with TypeScript (`type Values = z.infer<typeof schema>`)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Zod validates inputs at compile time so invalid form submissions become TypeScript build errors before deployment"
          },
          {
            "id": "B",
            "text": "Validation rules and TypeScript types share one source of truth, and the same schema runs on the server"
          },
          {
            "id": "C",
            "text": "Zod replaces React Hook Form by tracking `touched`, `onBlur`, and `onSubmit` state automatically inside the schema"
          },
          {
            "id": "D",
            "text": "Zod automatically generates `aria-invalid` and `aria-describedby` attributes on registered `<input>` elements"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Zod-схема описывает правила валидации в рантайме, выводит TypeScript-тип через `z.infer<typeof schema>` (правила и типы не расходятся) и переиспользуется на сервере (Week 6, слайд 21). Состоянием формы управляет React Hook Form (не Zod), а доступность остаётся ответственностью вашей разметки."
      },
      {
        "num": 19,
        "part": "A",
        "prompt": "In the Week 7 project architecture, which folder is meant for **pure helper/validation functions** along with their `*.test.ts` files (such as `validateRegistration.ts`)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`src/data/`"
          },
          {
            "id": "B",
            "text": "`src/context/`"
          },
          {
            "id": "C",
            "text": "`src/components/ui/`"
          },
          {
            "id": "D",
            "text": "`src/lib/`"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Структура папок из Week 7 (слайд 7): `src/lib/` — чистые функции и их unit-тесты; `src/data/` — типизированные массивы данных (`events.ts`, `skills.ts`); `src/context/` — провайдеры; `src/components/ui/` — компоненты дизайн-системы."
      },
      {
        "num": 20,
        "part": "A",
        "prompt": "In vanilla JavaScript (Week 2), which pair of DOM methods was used to locate a button on the page and react when the user clicks it? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`document.createElement` and `dispatchEvent`"
          },
          {
            "id": "B",
            "text": "`document.getElementsByClassName` and `setAttribute`"
          },
          {
            "id": "C",
            "text": "`document.querySelector` and `addEventListener`"
          },
          {
            "id": "D",
            "text": "`window.matchMedia` and `requestAnimationFrame`"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "На 2-й неделе интерактивность в чистом JS строилась через `document.querySelector(...)` (найти элемент по CSS-селектору) и `addEventListener('click', ...)` (реагировать на клик без перезагрузки страницы)."
      },
      {
        "num": 21,
        "part": "B",
        "prompt": "Which React Native core component replaces HTML's `<input>` for editable text fields on mobile? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "EditText"
          },
          {
            "id": "B",
            "text": "TextInput"
          },
          {
            "id": "C",
            "text": "TextField"
          },
          {
            "id": "D",
            "text": "Text"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "В React Native аналогом HTML `<input>` является `<TextInput>` (Weeks 8–9). `EditText` — это нативный Android (XML), `TextField` — SwiftUI / наш веб-компонент из Week 6, а `<Text>` — только отображение текста."
      },
      {
        "num": 22,
        "part": "B",
        "prompt": "Which of the following statements accurately describe **Expo Router** file-based navigation? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`app/_layout.tsx` wraps routes in that folder and commonly renders `<Stack />` for headers"
          },
          {
            "id": "B",
            "text": "`app/+not-found.tsx` handles `/events/banana` automatically when `[id]` expects a number"
          },
          {
            "id": "C",
            "text": "Expo Router's `<Link>` uses the `to` prop just like React Router rather than `href`"
          },
          {
            "id": "D",
            "text": "Pushing onto a `<Stack />` keeps prior screens mounted, preserving state and scroll"
          },
          {
            "id": "E",
            "text": "Creating `app/events/[id].tsx` defines a dynamic route matching paths like `/events/3`"
          }
        ],
        "correct": [
          "A",
          "D",
          "E"
        ],
        "choose": 3,
        "explanation": "Expo Router (Week 9, слайды 5–8): `_layout.tsx` возвращает `<Stack />`, `[id].tsx` создаёт динамический маршрут, а push в стек оставляет нижние экраны смонтированными. Ложные: `/events/banana` попадает в `[id].tsx` (не в `+not-found.tsx`), а `<Link>` в Expo Router использует `href`, а не `to`."
      },
      {
        "num": 23,
        "part": "B",
        "prompt": "In **Expo Router**, which hook replaces React Router's `useParams()` to read dynamic route parameters like `id` inside `app/events/[id].tsx`? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "usePathname"
          },
          {
            "id": "B",
            "text": "useLocalSearchParams"
          },
          {
            "id": "C",
            "text": "useSegments"
          },
          {
            "id": "D",
            "text": "useParams"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Все 4 хука реальны! В Expo Router динамические параметры `[id]` и query-параметры читаются через `useLocalSearchParams()` (Week 9, слайд 7). `usePathname` возвращает строку пути, `useSegments` — массив сегментов, `useParams` — из React Router."
      },
      {
        "num": 24,
        "part": "B",
        "prompt": "A mobile screen uses `const { width } = useWindowDimensions();` and sets `const cols = width >= 600 ? 2 : 1;` on a `FlatList` (`numColumns={cols}`) displaying **8** event cards. On a tablet whose width is `768`, how many **rows** of cards are rendered? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "4"
          },
          {
            "id": "B",
            "text": "3"
          },
          {
            "id": "C",
            "text": "2"
          },
          {
            "id": "D",
            "text": "8"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "При `width = 768 ≥ 600` получаем `cols = 2` колонки (Week 9, слайд 15). 8 карточек по 2 в ряд дают `8 ÷ 2 = 4` строки! Ловушка: ответить `2` (число колонок вместо числа строк)."
      },
      {
        "num": 25,
        "part": "B",
        "prompt": "A chat input sits at the bottom of a React Native screen and gets hidden behind the on-screen keyboard when the user taps it. Which React Native component solves this? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`SafeAreaView`"
          },
          {
            "id": "B",
            "text": "`ScrollView`"
          },
          {
            "id": "C",
            "text": "`Modal`"
          },
          {
            "id": "D",
            "text": "`KeyboardAvoidingView`"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "`KeyboardAvoidingView` сдвигает/ужимает содержимое экрана при появлении экранной клавиатуры (Week 9, слайд 12). `SafeAreaView` учитывает только вырез (notch) и системные полосы, но не клавиатуру."
      },
      {
        "num": 26,
        "part": "B",
        "prompt": "How does Expo allow the **same** React Native project (`iwamad-mobile`) to be published as a web page on GitHub Pages? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Hermes compiles TypeScript into WebAssembly and draws pixels onto an HTML5 `<canvas>` element"
          },
          {
            "id": "B",
            "text": "Expo's build step transpiles JSX into native Web Components backed by Shadow DOM custom elements"
          },
          {
            "id": "C",
            "text": "`react-native-web` maps `<View>` and `<Text>` primitives to browser DOM elements during export"
          },
          {
            "id": "D",
            "text": "Metro bundles a lightweight iOS/Android runtime shim that emulates Fabric views inside an iframe"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "`react-native-web` транслирует примитивы React Native (`<View>`, `<Text>`) в обычные DOM-элементы (`<div>` и др.), позволяя экспортировать проект в статический сайт для GitHub Pages (Week 8, слайды 13–14)."
      },
      {
        "num": 27,
        "part": "C",
        "prompt": "How does **Axios** differ from the built-in browser `fetch()` API? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Axios automatically rejects HTTP `4xx`/`5xx` statuses and parses JSON response bodies"
          },
          {
            "id": "B",
            "text": "Axios caches `GET` responses across mounted React components and exposes `isPending`/`isError` states"
          },
          {
            "id": "C",
            "text": "Axios automatically retries failed network requests 3 times with exponential backoff by default"
          },
          {
            "id": "D",
            "text": "Axios is included natively in modern browsers and Node.js, requiring no `npm install`"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Сравнение из Week 10 (слайд 11): Axios — это HTTP-клиент (ставится через npm), который в отличие от `fetch` сам реджектит статусы 404/500 и сам парсит JSON. Кэш, `isPending` и 3 ретрая с бэкоффом — это функции TanStack Query, а не Axios."
      },
      {
        "num": 28,
        "part": "C",
        "prompt": "After `const response = await fetch(url)`, which boolean property on `response` is `true` only when the HTTP status code is in the `200–299` range? *(Term · 3 pts)*",
        "code": "if (!response.________) {\n  throw new Error(`HTTP ${response.status}`);\n}",
        "options": [
          {
            "id": "A",
            "text": "redirected"
          },
          {
            "id": "B",
            "text": "bodyUsed"
          },
          {
            "id": "C",
            "text": "statusText"
          },
          {
            "id": "D",
            "text": "ok"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Все 4 свойства реальны у объекта `Response` в Fetch API! Именно `response.ok` — булево свойство, равное `true` при статусах `200–299` (Week 10, слайд 12)."
      },
      {
        "num": 29,
        "part": "C",
        "prompt": "Which of the following are strict rules of valid **JSON** syntax? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`JSON.parse` coerces `\"2\"` into a JavaScript number when typed as `number`"
          },
          {
            "id": "B",
            "text": "Single-quoted keys (`'title'`) are valid alongside double quotes in strict JSON"
          },
          {
            "id": "C",
            "text": "All object keys and string values in JSON must be wrapped in double quotes (`\"`)"
          },
          {
            "id": "D",
            "text": "Comments (`//`, `/* */`) and trailing commas after the last item are disallowed"
          },
          {
            "id": "E",
            "text": "ISO date strings like `\"2026-10-22\"` are automatically parsed as `Date` objects"
          }
        ],
        "correct": [
          "C",
          "D"
        ],
        "choose": 2,
        "explanation": "JSON — строгий текстовый формат (Week 10, слайд 7): только двойные кавычки, без комментариев и без trailing commas. `JSON.parse` не превращает `\"2\"` в число и не превращает ISO-строки в `Date`."
      },
      {
        "num": 30,
        "part": "C",
        "prompt": "In TanStack Query, after the last screen using a query unmounts, for how many **minutes** does the default `gcTime` keep that unused cache entry in memory before dropping it? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "1"
          },
          {
            "id": "B",
            "text": "5"
          },
          {
            "id": "C",
            "text": "0"
          },
          {
            "id": "D",
            "text": "10"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "По умолчанию в TanStack Query `gcTime` равен **`5`** минутам (`300_000` мс) после размонтирования последнего экрана (Week 10, слайд 15). Ловушки: `0` (default `staleTime`), `1` (`staleTime: 60_000` с практики), `10` (`max-age=600` GitHub Pages)."
      },
      {
        "num": 31,
        "part": "C",
        "prompt": "Which method of the global `JSON` object converts a JavaScript array or object into a JSON text string before passing it to `AsyncStorage.setItem`? *(Term · 3 pts)*",
        "code": "await AsyncStorage.setItem(KEY, JSON.________(ids));",
        "options": [
          {
            "id": "A",
            "text": "stringify"
          },
          {
            "id": "B",
            "text": "parse"
          },
          {
            "id": "C",
            "text": "toJSON"
          },
          {
            "id": "D",
            "text": "rawJSON"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "`AsyncStorage` принимает только строки, поэтому массив `ids` сериализуют через `JSON.stringify(ids)`, а обратно читают через `JSON.parse(text)` (Week 11, слайд 7)."
      },
      {
        "num": 32,
        "part": "C",
        "prompt": "Why does the code below crash on a user's **very first launch** of the app? *(Single choice · 2 pts)*",
        "code": "const ids = JSON.parse(await AsyncStorage.getItem(KEY));\nconst isSaved = ids.includes(eventId);",
        "options": [
          {
            "id": "A",
            "text": "`getItem` returns `null`, `JSON.parse(null)` returns `null`, and `null.includes()` throws a TypeError"
          },
          {
            "id": "B",
            "text": "`AsyncStorage.getItem` rejects with a `KeyNotFoundError` when the key has never been written before"
          },
          {
            "id": "C",
            "text": "`JSON.parse(null)` throws a `SyntaxError: Unexpected token null` before the second line is reached"
          },
          {
            "id": "D",
            "text": "`getItem` returns an empty string `\"\"`, and calling `JSON.parse(\"\")` returns `undefined`"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Тонкая ловушка из Week 11 (слайд 9): при первом запуске `getItem` возвращает `null` (не `\"\"` и не исключение). В JS `JSON.parse(null)` НЕ падает с `SyntaxError`, а возвращает `null`, и краш происходит на `null.includes(...)`! Нужен фоллбэк: `text ? JSON.parse(text) : []`."
      },
      {
        "num": 33,
        "part": "C",
        "prompt": "Your event details screen fetches optional public holidays from a third-party API (`date.nager.at`). What does **\"fail soft\"** mean if that third-party API goes down? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Catch the error silently and retry `date.nager.at` in a loop until `200 OK` returns"
          },
          {
            "id": "B",
            "text": "Redirect back to the events list with a toast so incomplete details are never shown"
          },
          {
            "id": "C",
            "text": "Show a small fallback note while keeping the main event details screen usable"
          },
          {
            "id": "D",
            "text": "Clear TanStack Query caches for both `['holidays']` and `['events']` immediately"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Принцип «fail soft» (Week 11, слайд 14): отказ второстепенного внешнего API (праздники) деградирует мягко (короткая пометка «Holidays unavailable»), не ломая основной экран события."
      },
      {
        "num": 34,
        "part": "C",
        "prompt": "What two prerequisites must a mobile app obtain before a backend server can send it remote **push notifications** while the app is closed? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "User notification permission and a device push token registered with your backend"
          },
          {
            "id": "B",
            "text": "A persistent background WebSocket and a valid `Bearer` JWT saved in `AsyncStorage`"
          },
          {
            "id": "C",
            "text": "An active Firebase `onSnapshot` listener in `_layout.tsx` plus location permission"
          },
          {
            "id": "D",
            "text": "The phone's hardware MAC address and an `HttpOnly` session cookie from APNs or FCM"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Когда приложение закрыто, WebSocket и `onSnapshot` не работают! Удалённые push-уведомления доставляются через сервисы ОС (APNs / FCM / Expo Push), для чего нужны разрешение пользователя и push-токен устройства, сохранённый на сервере (Week 12)."
      },
      {
        "num": 35,
        "part": "D",
        "prompt": "A **signed-in** student sends a valid JWT in `Authorization: Bearer ...` to `DELETE /api/courses/101`, which only admins are allowed to perform. Which HTTP status code should the server return? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "404"
          },
          {
            "id": "B",
            "text": "405"
          },
          {
            "id": "C",
            "text": "401"
          },
          {
            "id": "D",
            "text": "403"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Пользователь аутентифицирован (токен валидный), но не имеет прав (авторизации) на удаление → **`403 Forbidden`**. `401` — не вошёл / невалидный токен, `405` — метод вообще не поддерживается эндпоинтом (Weeks 10 & 13)."
      },
      {
        "num": 36,
        "part": "D",
        "prompt": "Which of the following statements about **client-side vs. server-side security** are true? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Sharing a Zod schema in the browser prevents malformed payloads from reaching the API"
          },
          {
            "id": "B",
            "text": "`VITE_` and `EXPO_PUBLIC_` env vars are bundled into client code and readable by anyone"
          },
          {
            "id": "C",
            "text": "Client validation can be bypassed with DevTools or `curl`, so the server must revalidate"
          },
          {
            "id": "D",
            "text": "Using HTTPS with TLS 1.3 prevents SQL injection payloads from reaching the backend query"
          },
          {
            "id": "E",
            "text": "Wrapping `/admin` in `<RequireAdmin />` stops unprivileged users calling admin endpoints"
          }
        ],
        "correct": [
          "B",
          "C"
        ],
        "choose": 2,
        "explanation": "Клиентский код полностью под контролем пользователя: его можно обойти через DevTools/`curl`, а переменные `VITE_*` / `EXPO_PUBLIC_*` вшиваются в открытый бандл (Weeks 6, 11, 13). HTTPS шифрует трафик (не спасает от SQL-инъекций), а React Router `<RequireAdmin />` защищает только UI, не серверный API."
      },
      {
        "num": 37,
        "part": "D",
        "prompt": "What is the primary defense against **SQL Injection** when a backend queries a relational database using user-supplied input? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Running a Zod schema in the frontend form to reject strings containing single quotes (`'`) or semicolons (`;`)"
          },
          {
            "id": "B",
            "text": "Escaping user strings with JSX curly braces `{query}` and sending them inside a JSON `POST` body over HTTPS"
          },
          {
            "id": "C",
            "text": "Using parameterized queries (prepared statements) so input is treated strictly as data"
          },
          {
            "id": "D",
            "text": "Replacing `+` concatenation with JavaScript template literals interpolating `${email}`"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Главная защита от SQL-инъекций — параметризованные запросы (prepared statements), где значения передаются отдельно от SQL-шаблона и никогда не интерпретируются как SQL-код (Week 13). Template literals — это та же небезопасная склейка строк!"
      },
      {
        "num": 38,
        "part": "D",
        "prompt": "What is the name of the special Git configuration file that tells Git not to track files like `.env`, `node_modules/`, or private keys? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": ".gitkeep"
          },
          {
            "id": "B",
            "text": ".gitignore"
          },
          {
            "id": "C",
            "text": ".gitattributes"
          },
          {
            "id": "D",
            "text": ".gitmodules"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Все 4 файла реальны в Git! `.gitignore` исключает файлы из отслеживания (Weeks 1 & 13); `.gitattributes` задаёт правила переноса строк/diff, `.gitmodules` — сабмодули, `.gitkeep` — негласное соглашение для коммита пустых папок."
      },
      {
        "num": 39,
        "part": "D",
        "prompt": "In web performance auditing (Core Web Vitals / Lighthouse), what does **CLS (Cumulative Layout Shift)** measure? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "The delay between a user clicking a button and the browser painting the next interactive frame"
          },
          {
            "id": "B",
            "text": "The time until the largest hero image or heading inside the viewport finishes rendering"
          },
          {
            "id": "C",
            "text": "The total size in kilobytes of render-blocking CSS and JavaScript downloaded before first paint"
          },
          {
            "id": "D",
            "text": "How much visible content unexpectedly shifts position while the page loads"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Три главные метрики Core Web Vitals (Week 14): **CLS** — визуальная стабильность (прыжки макета из-за картинок без размеров и т.п.), **LCP** — отрисовка самого крупного видимого элемента, **INP** — задержка отклика на клик/ввод."
      },
      {
        "num": 40,
        "part": "D",
        "prompt": "When is React's `useMemo` hook actually helpful for performance? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "When preventing a child component from re-rendering even though its parent still passes new inline callbacks on every render"
          },
          {
            "id": "B",
            "text": "When caching HTTP responses from `fetch()` across route transitions without installing TanStack Query"
          },
          {
            "id": "C",
            "text": "When skipping a genuinely expensive computation (e.g. filtering thousands of items) on unrelated re-renders"
          },
          {
            "id": "D",
            "text": "When preserving derived state across full component unmounts and browser refreshes in memory"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "`useMemo` кэширует результат дорогостоящего вычисления между рендерами, пока не изменились его зависимости (Week 14). При размонтировании кэш `useMemo` сбрасывается, а новые inline-коллбэки без `useCallback` всё равно ломают `React.memo`."
      }
    ]
  },
  {
    "id": "iwamad-v4",
    "tag": "IWaMAD · Web & Mobile",
    "title": "IWaMAD — Variant 4",
    "subtitle": "Full Final Exam Simulation (Weeks 1–14 · 40 Qs · 100 pts)",
    "durationMinutes": 50,
    "builtin": false,
    "caseInfo": null,
    "questions": [
      {
        "num": 1,
        "part": "A",
        "prompt": "What distinguishes an **interactive application** from **static content** according to Week 1? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Static content is server-rendered HTML; interactive apps must be React SPAs"
          },
          {
            "id": "B",
            "text": "The user acts, the system visibly responds, and state changes instead of one-way reading"
          },
          {
            "id": "C",
            "text": "Interactive apps require a backend database, while static pages cannot run JS"
          },
          {
            "id": "D",
            "text": "Static content lacks hyperlinks and responsive layouts, unlike interactive apps"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Определение из Week 1 (слайд 11): статический контент передаёт информацию в одну сторону (пользователь только читает), а в интерактивном приложении пользователь действует → система отвечает → состояние меняется (даже без бэкенда и даже на vanilla JS!)."
      },
      {
        "num": 2,
        "part": "A",
        "prompt": "Which value of the CSS `box-sizing` property makes `width` and `height` **include** an element's `padding` and `border` so boxes do not grow unexpectedly? *(Term · 3 pts)*",
        "code": "* {\n  box-sizing: ________;\n}",
        "options": [
          {
            "id": "A",
            "text": "padding-box"
          },
          {
            "id": "B",
            "text": "content-box"
          },
          {
            "id": "C",
            "text": "border-box"
          },
          {
            "id": "D",
            "text": "margin-box"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "`box-sizing: border-box` включает `padding` и `border` внутрь заданных `width`/`height` (в отличие от дефолтного `content-box`) (Week 2). `margin` никогда не входит в `width`."
      },
      {
        "num": 3,
        "part": "A",
        "prompt": "A flex container has `box-sizing: border-box`, `width: 500px`, `padding: 0 20px` (left and right), and `gap: 10px`. It contains three children with `flex: 2`, `flex: 1`, and `flex: 1`. How wide is the **first child** (`flex: 2`), in pixels? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "220"
          },
          {
            "id": "B",
            "text": "230"
          },
          {
            "id": "C",
            "text": "250"
          },
          {
            "id": "D",
            "text": "110"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Ширина контента внутри padding: `500 − 20×2 = 460px`. Между 3 детьми 2 промежутка `gap`: `460 − 10×2 = 440px`. Сумма долей `2 + 1 + 1 = 4` → 1 доля = `110px`. Первый ребёнок (`flex: 2`) = **`220`**. Ловушки: `110` (`flex: 1`), `230` (забыли gap), `250` (`500 ÷ 2`)."
      },
      {
        "num": 4,
        "part": "A",
        "prompt": "A CSS Grid container declares `grid-template-columns: repeat(4, 1fr)` and `grid-template-rows: repeat(3, 100px)`. How many explicit **grid cells** does this grid define? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "7"
          },
          {
            "id": "B",
            "text": "16"
          },
          {
            "id": "C",
            "text": "9"
          },
          {
            "id": "D",
            "text": "12"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "4 колонки × 3 строки = **`12`** ячеек сетки (Week 2, слайд 9). Частая ошибка — сложить `4 + 3 = 7`."
      },
      {
        "num": 5,
        "part": "A",
        "prompt": "How do data and user events flow between parent and child components in React? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Data binds two ways via props so editing a prop in a child updates its parent"
          },
          {
            "id": "B",
            "text": "Data flows down via read-only props; events flow back up via callback props"
          },
          {
            "id": "C",
            "text": "Data flows down through Context providers while events bubble as DOM events"
          },
          {
            "id": "D",
            "text": "Children expose their local `useState` setters upward to parents automatically"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Однонаправленный поток данных в React (Week 3, слайды 9–10): данные спускаются сверху вниз через неизменяемые (read-only) props, а события поднимаются обратно вверх через callback-функции."
      },
      {
        "num": 6,
        "part": "A",
        "prompt": "In the React handler below, `count` starts at `5`. After clicking the button **once**, what value does `count` display? *(Number · 3 pts)*",
        "code": "const [count, setCount] = useState(5);\n\nfunction handleClick() {\n  setCount((c) => c + 2);\n  setCount((c) => c + 2);\n  setCount((c) => c + 2);\n}",
        "options": [
          {
            "id": "A",
            "text": "8"
          },
          {
            "id": "B",
            "text": "11"
          },
          {
            "id": "C",
            "text": "7"
          },
          {
            "id": "D",
            "text": "9"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Функциональный апдейтер `(c) => c + 2` получает актуальное значение из очереди обновлений на каждом шаге: `5 → 7 → 9 → 11`! Обычный `setCount(count + 2)` дал бы `7`."
      },
      {
        "num": 7,
        "part": "A",
        "prompt": "Which React function is called in Step 1 of the Context API to define a typed shared-state channel (e.g. `________<LikesValue | null>(null)`)? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "useContext"
          },
          {
            "id": "B",
            "text": "createRef"
          },
          {
            "id": "C",
            "text": "createContext"
          },
          {
            "id": "D",
            "text": "createElement"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Все 4 функции реальны в React! Три шага Context API (Week 4, слайд 14): 1) `createContext(...)`, 2) Provide (`<LikesContext value={...}>`), 3) Consume (`useContext`)."
      },
      {
        "num": 8,
        "part": "A",
        "prompt": "When writing a Vitest + React Testing Library test for a protected route (`/drafts`), why do you wrap the app in `<MemoryRouter initialEntries={['/drafts']}>` instead of `<BrowserRouter>`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`BrowserRouter` ignores `<Navigate replace />` redirects inside `jsdom`"
          },
          {
            "id": "B",
            "text": "`MemoryRouter` mocks auth context automatically without `<AuthProvider>`"
          },
          {
            "id": "C",
            "text": "`MemoryRouter` keeps history in memory and starts directly at `/drafts`"
          },
          {
            "id": "D",
            "text": "`BrowserRouter` cannot mount twice in Vitest because `location` is read-only"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "`<MemoryRouter initialEntries={['/drafts']}>` (Week 7, слайд 17) хранит стек истории полностью в памяти, позволяя каждому тесту изолированно стартовать с нужного пути `/drafts` без привязки к `window.location`."
      },
      {
        "num": 9,
        "part": "A",
        "prompt": "Why does Week 4 warn that *\"a test with no Act and no real Assert proves nothing\"*? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Vitest marks any test missing `userEvent` or `expect` as skipped in summaries"
          },
          {
            "id": "B",
            "text": "Testing Library never flushes `useState` or Context until `userEvent` runs"
          },
          {
            "id": "C",
            "text": "`jsdom` hides rendered text nodes unless queried directly with `getByRole`"
          },
          {
            "id": "D",
            "text": "Calling only `render()` can stay green even when click behavior is completely broken"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Анатомия компонентного теста — **Arrange / Act / Assert** (Weeks 4 & 7). Тест без действия пользователя и проверки видимого результата останется зелёным даже при полностью сломанном обработчике клика — тест, который невозможно заставить упасть, ничего не доказывает."
      },
      {
        "num": 10,
        "part": "A",
        "prompt": "Which CSS function reads a design-system custom property defined in `tokens.css` (e.g. `background: ________(--color-primary);`)? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "env"
          },
          {
            "id": "B",
            "text": "var"
          },
          {
            "id": "C",
            "text": "attr"
          },
          {
            "id": "D",
            "text": "calc"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Все 4 — настоящие CSS-функции! `var(--color-primary)` читает CSS custom property из `tokens.css` (Week 5, слайд 16). `env()` читает переменные окружения ОС (например `safe-area-inset-top`), `attr()` — HTML-атрибут, `calc()` — арифметику."
      },
      {
        "num": 11,
        "part": "A",
        "prompt": "In a layered **design system** (`Tokens → Components → Patterns → Pages`), why should components never contain raw hex values like `#1d4ed8`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "CSS custom properties resolve at parse time, painting faster than hex strings"
          },
          {
            "id": "B",
            "text": "Chrome DevTools only checks WCAG AA ratios on colours declared via `:root`"
          },
          {
            "id": "C",
            "text": "Vite strips hardcoded hex colours inside `ui/` during production minification"
          },
          {
            "id": "D",
            "text": "Editing one token restyles every component and enables dark themes via value swaps"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Дизайн-система строится от токенов (Week 5, слайды 15–16): когда компоненты используют только `var(--...)`, изменение одного токена мгновенно обновляет всё приложение, а тёмная тема сводится к переопределению значений тех же имён токенов."
      },
      {
        "num": 12,
        "part": "A",
        "prompt": "Under **WCAG 2.2 Level AA**, normal 16px body text requires a contrast ratio of at least `4.5 : 1`. Out of four colour pairs with measured ratios `2.5 : 1`, `3.1 : 1`, `4.4 : 1`, and `6.7 : 1`, how many **pass** Level AA for 16px body text? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "2"
          },
          {
            "id": "B",
            "text": "0"
          },
          {
            "id": "C",
            "text": "1"
          },
          {
            "id": "D",
            "text": "3"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Для обычного текста 16px порог строго `≥ 4.5 : 1` (Week 5, слайды 17–18). `2.5` (fail), `3.1` (только крупный текст `3:1`), `4.4` (не хватает 0.1!), `6.7` (pass). Проходит ровно **`1`** пара."
      },
      {
        "num": 13,
        "part": "A",
        "prompt": "When choosing between **controlled** and **uncontrolled** inputs in React (Week 6), what is the key deciding question? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Whether the form uses client-side validation at all, since uncontrolled inputs cannot be validated before submit"
          },
          {
            "id": "B",
            "text": "Whether the form has more than one field, because `FormData` only supports single-field uncontrolled forms"
          },
          {
            "id": "C",
            "text": "Whether you need the value on every keystroke before submit (live counters, formatting, live errors)"
          },
          {
            "id": "D",
            "text": "Whether the component uses TypeScript, because `useRef` cannot type-check DOM `<input>` values"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Оба подхода — правильный React (Week 6, слайд 10). Uncontrolled-формы спокойно валидируются на submit через `FormData` (и поддерживают любое число полей!), но если значение нужно до отправки (живой поиск, счётчик символов, форматирование), выбирают controlled."
      },
      {
        "num": 14,
        "part": "A",
        "prompt": "Inside a form's `onSubmit` handler, which method of `event` stops the browser's default full-page reload so your JavaScript validation can run? *(Term · 3 pts)*",
        "code": "function handleSubmit(event: React.FormEvent) {\n  event.________();\n  // run validation\n}",
        "options": [
          {
            "id": "A",
            "text": "stopPropagation"
          },
          {
            "id": "B",
            "text": "stopImmediatePropagation"
          },
          {
            "id": "C",
            "text": "persist"
          },
          {
            "id": "D",
            "text": "preventDefault"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Все 4 метода реальны на объекте события в React/DOM! `event.preventDefault()` отменяет стандартное поведение браузера (перезагрузку при отправке формы) (Week 6, слайды 7 и 9). `stopPropagation` и `stopImmediatePropagation` влияют лишь на всплытие события."
      },
      {
        "num": 15,
        "part": "A",
        "prompt": "A requirement says **\"password must be at least 8 characters\"**. What bug is in the check below? *(Single choice · 2 pts)*",
        "code": "if (values.password.length <= 8) {\n  errors.password = 'Use at least 8 characters';\n}",
        "options": [
          {
            "id": "A",
            "text": "`<= 8` mistakenly rejects an exact 8-character password like `\"almaty26\"`"
          },
          {
            "id": "B",
            "text": "Missing `.trim()` causes an 8-space password to fail when it should pass"
          },
          {
            "id": "C",
            "text": "Using `<= 8` allows a 7-character password to pass when it contains digits"
          },
          {
            "id": "D",
            "text": "It should check `values.password.length < 7` so 8-character passwords pass"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Граничный баг из Week 6 (слайды 13 и 17): «at least 8» обязано принимать ровно 8 символов. Оператор `<= 8` ошибочно бракует `\"almaty26\"` (длина 8) — правильно `< 8` (а `< 7` пропустило бы 7 символов!)."
      },
      {
        "num": 16,
        "part": "A",
        "prompt": "In a React form, how do you control a **checkbox** (`<input type=\"checkbox\" />`)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "With `defaultChecked={accepted}` and `onChange={(e) => setAccepted(e.target.checked)}`"
          },
          {
            "id": "B",
            "text": "With `value={accepted}` and `onChange={(e) => setAccepted(Boolean(e.target.value))}`"
          },
          {
            "id": "C",
            "text": "With `checked={accepted}` and `onChange={(e) => setAccepted(e.target.checked)}`"
          },
          {
            "id": "D",
            "text": "With `selected={accepted}` and `onClick={(e) => setAccepted(!accepted)}`"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Тонкая деталь из Week 6 (слайд 8): чекбокс контролируется через булев проп `checked` (НЕ `value` и НЕ `defaultChecked`, который делает его неконтролируемым!) и `e.target.checked`."
      },
      {
        "num": 17,
        "part": "A",
        "prompt": "According to the course's **state-placement guide** (Weeks 4 & 7), which of the following classifications are correct? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Remote API data such as events or weather belongs in TanStack Query cache"
          },
          {
            "id": "B",
            "text": "Whether a single dropdown is open belongs in local `useState` inside it"
          },
          {
            "id": "C",
            "text": "Form validation errors belong in their own `useState` synced via `useEffect`"
          },
          {
            "id": "D",
            "text": "Global theme and signed-in state should be prop-drilled through every layout"
          },
          {
            "id": "E",
            "text": "Which detail screen is active (e.g. `/events/2`) belongs in the URL"
          }
        ],
        "correct": [
          "A",
          "B",
          "E"
        ],
        "choose": 3,
        "explanation": "Лестница выбора места состояния (Week 7, слайд 12): локальное UI-состояние → `useState`; данные сервера → TanStack Query; что сейчас на экране → URL. Ошибки формы вычисляют на лету (не хранят в `useState` + `useEffect`), а для далёких компонентов используют Context вместо prop drilling."
      },
      {
        "num": 18,
        "part": "A",
        "prompt": "Two sibling components — a seat counter and a ticket booking form — both need the same `seatsLeft` number. What is the simplest, most idiomatic React solution? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Lift `useState` to their closest common parent and pass value/updater via props"
          },
          {
            "id": "B",
            "text": "Create a root `SeatsContext` above `<BrowserRouter>` so every route reads it"
          },
          {
            "id": "C",
            "text": "Keep `seatsLeft` in the form and share it to the sibling through a `useRef`"
          },
          {
            "id": "D",
            "text": "Write `seatsLeft` into `queryClient` so TanStack Query syncs both siblings"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Вторая ступень лестницы из Week 7 (слайд 12): «Ask top to bottom — stop at the first yes». Когда одно состояние нужно двум соседним компонентам (siblings), самое простое и идиоматичное решение — поднять `useState` к ближайшему общему родителю (lifting state up), не заводя глобальный Context или кэш."
      },
      {
        "num": 19,
        "part": "A",
        "prompt": "What makes a **Progressive Web App (PWA)** special among web-based applications (Week 1)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "It compiles React components into native Kotlin and Swift views while still being distributed via a browser URL"
          },
          {
            "id": "B",
            "text": "It ships through the App Store and Play Store yet avoids human review by loading updates dynamically from a URL"
          },
          {
            "id": "C",
            "text": "It gives browser JavaScript unrestricted access to every native OS sensor with zero permission prompts"
          },
          {
            "id": "D",
            "text": "It runs via URL, yet can be installed from the browser and support offline use without a store"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "PWA (Week 1, слайды 16–18) остаётся веб-приложением по URL (без App Store / Google Play), но может устанавливаться на главный экран из браузера и работать офлайн (при настройке)."
      },
      {
        "num": 20,
        "part": "A",
        "prompt": "In the CSS Box Model, how do `padding` and `margin` differ? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Both sit inside `box-sizing: border-box`, but only `margin` collapses between adjacent flex items"
          },
          {
            "id": "B",
            "text": "`padding` adds space inside the border (showing background); `margin` adds space outside the border"
          },
          {
            "id": "C",
            "text": "`margin` adds space between content and border, while `padding` controls outer spacing between sibling boxes"
          },
          {
            "id": "D",
            "text": "`padding` is transparent outside the border edge, whereas `margin` expands the clickable background area of a button"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "CSS Box Model (Week 2, слайд 7): `content → padding (внутри границы, закрашивается фоном) → border → margin (прозрачный отступ снаружи границы)`. `margin` никогда не входит в `border-box` и не схлопывается у flex-элементов."
      },
      {
        "num": 21,
        "part": "B",
        "prompt": "Which fundamental React Native non-scrolling layout container replaces HTML's `<div>`? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "ScrollView"
          },
          {
            "id": "B",
            "text": "SafeAreaView"
          },
          {
            "id": "C",
            "text": "Pressable"
          },
          {
            "id": "D",
            "text": "View"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "`<View>` — базовый нескроллящийся контейнер разметки в React Native, прямой аналог `<div>` (Week 8, слайд 10)."
      },
      {
        "num": 22,
        "part": "B",
        "prompt": "Which of the following statements accurately compare the **Android** and **iOS** native ecosystems? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Android uses Kotlin + Jetpack Compose, while iOS uses Swift + SwiftUI"
          },
          {
            "id": "B",
            "text": "Xcode and iOS Simulator require macOS; Android Studio runs on Win/Mac/Linux"
          },
          {
            "id": "C",
            "text": "Both Android and iOS allow sideloading `.apk`/`.ipa` apps directly from any URL"
          },
          {
            "id": "D",
            "text": "The iOS Simulator runs natively on Windows whenever Expo Go is installed"
          },
          {
            "id": "E",
            "text": "Android Studio supports macOS and Linux, while Windows requires Xcode instead"
          }
        ],
        "correct": [
          "A",
          "B"
        ],
        "choose": 2,
        "explanation": "Таблица из Week 8 (слайд 5): Android — Kotlin/Jetpack Compose, Android Studio и Emulator работают на любой ОС (Win/Mac/Linux), возможна прямая установка APK; iOS — Swift/SwiftUI, Xcode и Simulator только на macOS, публикация через App Store с ревью человеком."
      },
      {
        "num": 23,
        "part": "B",
        "prompt": "A React Native `<View>` has height `800` (default `flexDirection: 'column'`, no padding, no gap). Inside it are three children: a fixed header (`height: 80`), a body (`flex: 3`), and a bottom bar (`flex: 1`). What is the height of the **body**? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "540"
          },
          {
            "id": "B",
            "text": "480"
          },
          {
            "id": "C",
            "text": "600"
          },
          {
            "id": "D",
            "text": "180"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Вычитаем фиксированный хедер: `800 − 80 = 720`. Остаток делится в отношении `3 : 1` (4 доли): `720 ÷ 4 = 180` на долю. Высота body (`flex: 3`) = `3 × 180 = 540`. Ловушки: `600` (забыли вычесть хедер), `180` (bottom bar)."
      },
      {
        "num": 24,
        "part": "B",
        "prompt": "Which `<Pressable>` prop expands the initial tappable touch area around a small icon button (e.g. a 24×24 close `×` icon) without enlarging its visible layout box? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "pressRetentionOffset"
          },
          {
            "id": "B",
            "text": "hitSlop"
          },
          {
            "id": "C",
            "text": "contentInset"
          },
          {
            "id": "D",
            "text": "padding"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Проп `hitSlop` у `<Pressable>` (Week 9, слайд 10) невидимо расширяет начальную зону касания вокруг маленькой иконки без изменения вёрстки. Ловушка — `pressRetentionOffset` (реальный проп `<Pressable>`, но он задаёт, как далеко палец может сдвинуться *после* начала нажатия до его отмены!)."
      },
      {
        "num": 25,
        "part": "B",
        "prompt": "Why do smooth swipe-to-delete and drag gestures in React Native rely on **Gesture Handler** and **Reanimated** instead of driving every touch frame through plain React `useState`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "React Native's `StyleSheet.create` freezes transform properties (`translateX`), preventing `useState` from animating rows"
          },
          {
            "id": "B",
            "text": "They batch 60 touch events into a single JavaScript render per second so Hermes avoids garbage collection pauses"
          },
          {
            "id": "C",
            "text": "Standard `<Pressable>` events are disabled inside `<FlatList>` rows unless wrapped in Reanimated worklets"
          },
          {
            "id": "D",
            "text": "They run touch tracking and animations on the native UI thread at 60–120 fps even if JS is busy"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Палец движется 60–120 раз в секунду: прогонять каждый кадр через JS-поток и `useState` даёт лаги. Gesture Handler и Reanimated выполняют отслеживание жеста и анимацию прямо на нативном **UI-потоке** (Week 11, слайд 16)."
      },
      {
        "num": 26,
        "part": "B",
        "prompt": "In React Native's **New Architecture** (Week 8), what are the roles of **Fabric** and **TurboModules**? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Fabric compiles TS to native bytecode; TurboModules serialize JSON over the bridge"
          },
          {
            "id": "B",
            "text": "Fabric renders UI synchronously; TurboModules lazily load native modules when used"
          },
          {
            "id": "C",
            "text": "TurboModules render native UI synchronously; Fabric lazily imports JS modules"
          },
          {
            "id": "D",
            "text": "Fabric replaces Hermes as the JS engine; TurboModules power `react-native-web`"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "В New Architecture React Native (Week 8, слайд 9): **Hermes** — JS-движок, **JSI** — прямые вызовы без старого async bridge, **Fabric** — синхронный рендерер UI, **TurboModules** — ленивая загрузка нативных модулей (только когда они реально вызваны). Не путай роли Fabric и TurboModules местами!"
      },
      {
        "num": 27,
        "part": "C",
        "prompt": "A browser already has a cached copy of `events.json` and checks with the server whether it changed. The file is unchanged, so the server replies with an empty body telling the browser to reuse its cached copy. Which HTTP status code is this? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "204"
          },
          {
            "id": "B",
            "text": "301"
          },
          {
            "id": "C",
            "text": "304"
          },
          {
            "id": "D",
            "text": "200"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Статус **`304 Not Modified`** (семейство `3xx`, Week 10, слайд 6) сообщает браузеру: файл не изменился, используй кэш. `204` — No Content (успешный ответ без тела, например после DELETE), `301` — постоянный редирект."
      },
      {
        "num": 28,
        "part": "C",
        "prompt": "Which TanStack Query wrapper component must wrap your app root (e.g. in `app/_layout.tsx`) to supply a `QueryClient` instance to every `useQuery` hook below it? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "QueryClient"
          },
          {
            "id": "B",
            "text": "QueryCache"
          },
          {
            "id": "C",
            "text": "HydrationBoundary"
          },
          {
            "id": "D",
            "text": "QueryClientProvider"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Все 4 — настоящие экспорты `@tanstack/react-query`! Именно `<QueryClientProvider client={queryClient}>` раздаёт общий `QueryClient` всему дереву экранов (Week 10, слайд 12)."
      },
      {
        "num": 29,
        "part": "C",
        "prompt": "An API changes its `200 OK` JSON response from `[ { \"id\": 1 } ]` to `{ \"events\": [ { \"id\": 1 } ] }`, while your TypeScript function still declares `Promise<CampusEvent[]>`. What happens when the screen calls `data.filter(...)`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "TanStack Query catches the schema mismatch before rendering and switches `isError` to `true` automatically"
          },
          {
            "id": "B",
            "text": "TypeScript compiles cleanly, then the app crashes at runtime because `data` is an object without `.filter`"
          },
          {
            "id": "C",
            "text": "`response.json()` throws a runtime `TypeError` because the JSON root does not match the declared `CampusEvent[]` return type"
          },
          {
            "id": "D",
            "text": "TypeScript rejects the build during `tsc --noEmit` because `response.json()` returns `unknown` rather than `any`"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "«A type is a promise, not a check» (Week 10, слайды 7–8)! `response.json()` в стандартной библиотеке DOM типизирован как `Promise<any>`, а типы TypeScript стираются после компиляции — в рантайме `data` окажется объектом `{ events: [...] }` и упадёт с `data.filter is not a function`."
      },
      {
        "num": 30,
        "part": "C",
        "prompt": "Which two `FlatList` props wire up **pull-to-refresh** with TanStack Query's `useEvents()` hook? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`refreshing={isPending}` and `onRefresh={() => fetchEvents()}`"
          },
          {
            "id": "B",
            "text": "`isLoading={isRefetching}` and `onEndReached={() => refetch()}`"
          },
          {
            "id": "C",
            "text": "`refreshing={isStale}` and `onPull={() => queryClient.invalidateQueries()}`"
          },
          {
            "id": "D",
            "text": "`refreshing={isRefetching}` and `onRefresh={() => refetch()}`"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Паттерн из Week 10 (слайд 15): `FlatList` использует пропы `refreshing={isRefetching}` и `onRefresh={() => refetch()}`. `isPending` равно `true` только при первой загрузке без кэша (а прямой вызов `fetchEvents()` обойдёт кэш TanStack Query), и `onEndReached` отвечает за доскролл до конца списка (infinite scroll)."
      },
      {
        "num": 31,
        "part": "C",
        "prompt": "Which browser security mechanism requires a third-party API to send explicit response headers (such as `Access-Control-Allow-Origin`) before a web build on GitHub Pages can read its response — even though a native phone app does not enforce it? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "CORS"
          },
          {
            "id": "B",
            "text": "CSP"
          },
          {
            "id": "C",
            "text": "HSTS"
          },
          {
            "id": "D",
            "text": "CSRF"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Все 4 — реальные механизмы безопасности браузера! **CORS** (Cross-Origin Resource Sharing) проверяет заголовок `Access-Control-Allow-Origin` в браузере (на мобильном в Expo Go его нет) (Week 11, слайд 14). CSP ограничивает источники скриптов/ресурсов, HSTS форсит HTTPS, CSRF — подделка межсайтовых запросов."
      },
      {
        "num": 32,
        "part": "C",
        "prompt": "When implementing swipe-to-save with `ReanimatedSwipeable` (Week 11), why must you ALSO keep a visible button or long-press alternative? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`ReanimatedSwipeable` disables swipe callbacks on `react-native-web` builds unless a fallback `<Pressable>` is mounted inside the row"
          },
          {
            "id": "B",
            "text": "Android's system edge-back gesture intercepts all horizontal swipes inside a `<Stack />`, making swipe actions iOS-only"
          },
          {
            "id": "C",
            "text": "Swipes are invisible, so users and keyboard/screen-reader visitors need a discoverable alternative"
          },
          {
            "id": "D",
            "text": "`GestureHandlerRootView` only fires swipe callbacks after a row has been tapped once to gain focus"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Принцип UX/доступности из Weeks 9 и 11 (слайд 16): «Nobody can see a gesture» — жест свайпа невидим, поэтому для обнаруживаемости, клавиатуры и скринридеров всегда нужна видимая альтернатива."
      },
      {
        "num": 33,
        "part": "C",
        "prompt": "Which browser-native storage API is designed for storing **large structured datasets and offline caches** in a **web** application (when `localStorage` is too small)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`IndexedDB`"
          },
          {
            "id": "B",
            "text": "`expo-sqlite`"
          },
          {
            "id": "C",
            "text": "`AsyncStorage`"
          },
          {
            "id": "D",
            "text": "`sessionStorage`"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Таблица выбора локального хранилища (Week 11, слайд 10): в веб-приложениях для больших структурированных объёмов и офлайн-кэша используется встроенное браузерное API **`IndexedDB`**. `sessionStorage` ограничен ~5MB и очищается при закрытии вкладки, а `AsyncStorage` в вебе просто оборачивает `localStorage`."
      },
      {
        "num": 34,
        "part": "C",
        "prompt": "Which of the following statements about **cloud backends (Firebase / Supabase)** and **realtime features** are true? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Realtime listeners or WebSockets push updates without manual refreshes"
          },
          {
            "id": "B",
            "text": "Static JSON on GitHub Pages accepts authenticated `POST` and `PATCH` writes"
          },
          {
            "id": "C",
            "text": "Server-side security rules must enforce who can read or write each record"
          },
          {
            "id": "D",
            "text": "Cloud backends provide writable databases supporting `POST`, `PATCH`, `DELETE`"
          },
          {
            "id": "E",
            "text": "Firebase `onSnapshot` listeners unsubscribe automatically on component unmount"
          }
        ],
        "correct": [
          "A",
          "C",
          "D"
        ],
        "choose": 3,
        "explanation": "Облачные BaaS-бэкенды (Firebase / Supabase, Weeks 11–12) дают базу с записью (`POST`/`PUT`/`PATCH`/`DELETE`), realtime-синхронизацию и серверные правила безопасности. Статический GitHub Pages работает только на `GET`, а от `onSnapshot` обязательно отписываться в cleanup-функции `useEffect`."
      },
      {
        "num": 35,
        "part": "D",
        "prompt": "What is the exact difference between **authentication** and **authorization**? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Authentication checks role permissions (`403`); authorization checks identity (`401`)"
          },
          {
            "id": "B",
            "text": "Authentication verifies who the user is; authorization checks what they may do"
          },
          {
            "id": "C",
            "text": "Authentication uses JWTs on mobile APIs; authorization uses `HttpOnly` cookies on web"
          },
          {
            "id": "D",
            "text": "Authentication validates form schemas; authorization encrypts tokens over TLS"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Фундаментальное различие (Week 13): **Authentication** (аутентификация — «кто ты?», ошибка `401`) vs **Authorization** (авторизация — «что тебе можно?», ошибка `403`). Не перепутай их местами!"
      },
      {
        "num": 36,
        "part": "D",
        "prompt": "Why do modern token-based sign-in systems pair a **short-lived access token** (e.g. 15 minutes) with a **longer-lived refresh token**? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "To limit leaked-token damage while keeping users signed in by minting fresh access tokens"
          },
          {
            "id": "B",
            "text": "Because JWT signatures mathematically expire after 15 minutes and cannot be verified for longer lifetimes"
          },
          {
            "id": "C",
            "text": "To send the refresh token on every API `GET` request while reserving the access token strictly for admin `POST`/`DELETE` mutations"
          },
          {
            "id": "D",
            "text": "Because `expo-secure-store` can only hold short-lived tokens, forcing refresh tokens to be persisted inside `AsyncStorage`"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Короткий срок жизни access-токена ограничивает окно атаки при его утечке (так как stateless JWT сложно отозвать мгновенно), а refresh-токен хранится строже и позволяет незаметно выпускать новые access-токены без повторного ввода пароля (Week 13)."
      },
      {
        "num": 37,
        "part": "D",
        "prompt": "Which three-letter security vulnerability occurs when an attacker injects malicious JavaScript into a web page (for example via unsanitized `innerHTML`) so it runs in another user's browser? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "CSP"
          },
          {
            "id": "B",
            "text": "CORS"
          },
          {
            "id": "C",
            "text": "XSS"
          },
          {
            "id": "D",
            "text": "CSRF"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Все 4 — термины веб-безопасности! **XSS** (Cross-Site Scripting) — внедрение и выполнение чужого JS в браузере жертвы (Week 13). CSRF — отправка поддельного запроса от имени залогиненного юзера, CSP — политика защиты, CORS — кросс-доменный доступ."
      },
      {
        "num": 38,
        "part": "D",
        "prompt": "A GitHub Actions workflow has two independent **parallel** jobs: `lint` (2 steps: `npm ci`, `npm run lint`) and `test` (3 steps: `npm ci`, `tsc --noEmit`, `npm test`), plus a downstream `deploy` job (`needs: [lint, test]`, 2 steps). Independent parallel jobs run to completion, while a job with `needs:` is skipped if any dependency fails. If `lint` succeeds but `tsc --noEmit` fails, how many **total steps** run across the entire workflow? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "4"
          },
          {
            "id": "B",
            "text": "2"
          },
          {
            "id": "C",
            "text": "5"
          },
          {
            "id": "D",
            "text": "6"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Считаем шаги по каждой джобе (Week 14): `lint` выполняется параллельно и проходит целиком (**2** шага); в `test` выполняется `npm ci` (1) и падает `tsc --noEmit` (2) → `npm test` пропускается (**2** шага); `deploy` зависит от `[lint, test]` и пропускается (**0** шагов). Итого: `2 + 2 + 0 = 4`."
      },
      {
        "num": 39,
        "part": "D",
        "prompt": "Which of the following practices belong in a reliable **CI/CD pipeline** (e.g. GitHub Actions) for a React + TypeScript app? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Running `npm install --force` in CI so runners pick newest minor patches on push"
          },
          {
            "id": "B",
            "text": "Committing `.env` into a private repo so GitHub Actions reads staging secrets directly"
          },
          {
            "id": "C",
            "text": "Running `tsc --noEmit` and `npm test` as automated gates before building or deploying"
          },
          {
            "id": "D",
            "text": "Using `npm ci` for clean deterministic installs pinned to `package-lock.json`"
          },
          {
            "id": "E",
            "text": "Storing deploy keys in encrypted GitHub Actions Secrets instead of workflow YAML"
          }
        ],
        "correct": [
          "C",
          "D",
          "E"
        ],
        "choose": 3,
        "explanation": "Надёжный CI/CD (Week 14): воспроизводимая установка через `npm ci`, проверки `tsc --noEmit` и `npm test` до деплоя, секреты — только в GitHub Actions Secrets (даже в приватный репо коммитить `.env` нельзя!)."
      },
      {
        "num": 40,
        "part": "D",
        "prompt": "Why does Vite append content hashes to built asset filenames (such as `index-D4x9kL.js`), while keeping `index.html` unhashed? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Hashed JS/CSS can be cached long-term since edits change filenames, while `index.html` stays unhashed to point to the latest assets"
          },
          {
            "id": "B",
            "text": "Content hashes act as Subresource Integrity (SRI) signatures that prevent XSS scripts from executing in the browser"
          },
          {
            "id": "C",
            "text": "Browser ES module loaders refuse to cache `.js` chunks unless a 6-character build hash appears in the filename"
          },
          {
            "id": "D",
            "text": "Hashing JS/CSS bundles ensures GitHub Pages routes deep links like `/skills` to `404.html` without stale redirects"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Cache busting в production-сборках Vite (Week 14): хэш в имени файла позволяет кэшировать JS/CSS на месяцы (при любом изменении кода меняется URL файла), а `index.html` остаётся с прежним именем и всегда подтягивает свежие хэшированные бандлы."
      }
    ]
  },
  {
    "id": "iwamad-v5",
    "tag": "IWaMAD · Web & Mobile",
    "title": "IWaMAD — Variant 5",
    "subtitle": "Full Final Exam Simulation (Weeks 1–14 · 40 Qs · 100 pts)",
    "durationMinutes": 50,
    "builtin": false,
    "caseInfo": null,
    "questions": [
      {
        "num": 1,
        "part": "A",
        "prompt": "A university wants a public campus events listing that students and visitors must be able to find directly via Google search and open from a shared link without installing anything. Which option from Week 8 fits best? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Flutter compiled ahead of time so the campus brand looks pixel-identical on every phone"
          },
          {
            "id": "B",
            "text": "React Native with Expo published to Google Play and App Store using deep links"
          },
          {
            "id": "C",
            "text": "Separate native Kotlin and Swift apps to maximize cold start-up speed and offline caching"
          },
          {
            "id": "D",
            "text": "A responsive web app — no store-installed mobile app at all"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Разбор со слайда 11 Week 8 («Which Would You Choose?» #4): если главный сценарий — находимость в Google и доступ по URL без установки, лучшее решение — веб-приложение, а не стор-приложение."
      },
      {
        "num": 2,
        "part": "A",
        "prompt": "An element uses `box-sizing: content-box` with `width: 180px`, `padding: 12px 24px` (vertical `12px`, horizontal `24px`), `border: 3px solid`, and `margin: 10px` on all sides. What is its rendered border-box width (excluding margin), in pixels? *(Number · 3 pts)*",
        "code": ".box {\n  box-sizing: content-box;\n  width: 180px;\n  padding: 12px 24px;\n  border: 3px solid #1f2937;\n  margin: 10px;\n}",
        "options": [
          {
            "id": "A",
            "text": "207"
          },
          {
            "id": "B",
            "text": "234"
          },
          {
            "id": "C",
            "text": "210"
          },
          {
            "id": "D",
            "text": "254"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "В сокращении `padding: 12px 24px` первое число — верх/низ (`12px`), второе — лево/право (`24px`). При `content-box`: `180 + 24×2 + 3×2 = 180 + 48 + 6 = 234`. Ловушки: `210` (взяли `12px` вместо `24px`), `207` (прибавили только с одной стороны), `254` (добавили внешний `margin`)."
      },
      {
        "num": 3,
        "part": "A",
        "prompt": "In semantic HTML5 (Week 2), which landmark element wraps the single primary content of a page (used once per document, alongside `<header>` and `<footer>`)? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "aside"
          },
          {
            "id": "B",
            "text": "section"
          },
          {
            "id": "C",
            "text": "article"
          },
          {
            "id": "D",
            "text": "main"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "В семантическом HTML5 (Week 2, слайд 6) на странице используется один `<main>` для основного содержимого, а внутри него может быть сколько угодно `<section>` и `<article>`."
      },
      {
        "num": 4,
        "part": "A",
        "prompt": "Why does clicking **Add** fail to show the new skill on screen in the React component below? *(Single choice · 2 pts)*",
        "code": "const [skills, setSkills] = useState(['HTML', 'CSS']);\n\nfunction handleAdd() {\n  skills.push('React');\n  setSkills(skills);\n}",
        "options": [
          {
            "id": "A",
            "text": "`skills.push()` returns the new array length instead of the array, so `setSkills` receives a number"
          },
          {
            "id": "B",
            "text": "`setSkills` receives the same mutated array reference, so `Object.is` treats state as unchanged and skips re-rendering"
          },
          {
            "id": "C",
            "text": "React freezes state arrays with `Object.freeze`, causing `skills.push('React')` to silently fail in strict mode"
          },
          {
            "id": "D",
            "text": "Adding elements to an array inside an event handler only updates on the next `useEffect` cycle unless `useCallback` is used"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "React сравнивает старое и новое состояние через `Object.is`. Так как `.push()` мутирует тот же массив на месте, ссылка остаётся прежней (`Object.is(skills, skills) === true`), и React пропускает ре-рендер (Week 3 / `react.dev`). Правильно: `setSkills([...skills, 'React'])`."
      },
      {
        "num": 5,
        "part": "A",
        "prompt": "In the React snippet below, `skills` is an empty array `[]`. What actually renders inside the `<div>`? *(Single choice · 2 pts)*",
        "code": "return (\n  <div>\n    {skills.length && <SkillList skills={skills} />}\n  </div>\n);",
        "options": [
          {
            "id": "A",
            "text": "Nothing renders because React treats all falsy JavaScript values (`0`, `false`, `null`, `''`) identically in JSX"
          },
          {
            "id": "B",
            "text": "`<SkillList />` renders with an empty array because `[]` itself is truthy before `.length` is evaluated"
          },
          {
            "id": "C",
            "text": "The number `0` is rendered literally as text inside the `<div>`"
          },
          {
            "id": "D",
            "text": "React throws a runtime error because `&&` requires a boolean expression on its left-hand side in TypeScript"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Классическая ловушка `react.dev`! В JSX React игнорирует `false`, `null`, `undefined`, но **число `0` рендерится как текст**. Когда `skills` пуст, `0 && <SkillList />` вычисляется в `0`. Правильно: `skills.length > 0 && ...` или тернарник `skills.length === 0 ? <Empty /> : <SkillList />`."
      },
      {
        "num": 6,
        "part": "A",
        "prompt": "A CSS Grid container has `box-sizing: border-box`, `width: 740px`, `padding: 0 20px` (left and right), `gap: 20px`, and `grid-template-columns: 1fr 2fr 1fr`. How wide is the **middle column** (`2fr`), in pixels? *(Number · 3 pts)*",
        "code": ".layout {\n  display: grid;\n  box-sizing: border-box;\n  width: 740px;\n  padding: 0 20px;\n  gap: 20px;\n  grid-template-columns: 1fr 2fr 1fr;\n}",
        "options": [
          {
            "id": "A",
            "text": "350"
          },
          {
            "id": "B",
            "text": "165"
          },
          {
            "id": "C",
            "text": "330"
          },
          {
            "id": "D",
            "text": "370"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Внутренняя ширина без padding: `740 − 20×2 = 700px`. Между 3 колонками 2 промежутка `gap`: `700 − 20×2 = 660px`. Всего `1 + 2 + 1 = 4` доли → `1fr = 165px`, средняя колонка (`2fr`) = **`330`**. Ловушки: `165` (`1fr`), `350` (забыли gap или padding), `370` (забыли и то и другое)."
      },
      {
        "num": 7,
        "part": "A",
        "prompt": "In the Figma-to-code table from Week 5, which Figma layout feature (`direction`, `gap`, `padding`, `alignment`) maps directly to CSS Flexbox? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Variants"
          },
          {
            "id": "B",
            "text": "Auto layout"
          },
          {
            "id": "C",
            "text": "Constraints"
          },
          {
            "id": "D",
            "text": "Variables"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Все 4 понятия реальны в Figma! **Auto layout** (direction, gap, padding, alignment) напрямую соответствует CSS Flexbox (Week 5, слайд 11). Constraints отвечают за привязку при ресайзе фрейма, Variants — за props, Variables — за CSS custom properties."
      },
      {
        "num": 8,
        "part": "A",
        "prompt": "Given the React Router route table below, which component renders when the user opens `/skills/42/edit`? *(Single choice · 2 pts)*",
        "code": "<Routes>\n  <Route element={<Layout />}>\n    <Route index element={<HomePage />} />\n    <Route path=\"skills\" element={<SkillsPage />} />\n    <Route path=\"skills/:id\" element={<SkillDetailPage />} />\n    <Route path=\"*\" element={<NotFoundPage />} />\n  </Route>\n</Routes>",
        "options": [
          {
            "id": "A",
            "text": "`NotFoundPage`, because `skills/:id` matches only a single segment after `skills/`"
          },
          {
            "id": "B",
            "text": "`SkillDetailPage` with `{ id: \"42\" }`, because React Router ignores unmatched trailing segments"
          },
          {
            "id": "C",
            "text": "`SkillsPage`, because the router falls back to the closest matching static parent prefix"
          },
          {
            "id": "D",
            "text": "`SkillDetailPage`, with `useParams()` returning `{ id: \"42/edit\" }`"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Динамический сегмент `:id` в React Router совпадает ровно с **одним** сегментом пути (до следующего `/`), поэтому `/skills/42/edit` не подходит ни под `skills`, ни под `skills/:id` и попадает в catch-all `*` → `NotFoundPage` (Week 4, слайд 10)."
      },
      {
        "num": 9,
        "part": "A",
        "prompt": "In Week 4's `LikesContext` pattern, `createContext<LikesContextValue | null>(null)` is paired with a custom `useLikes()` hook. Why does `useLikes()` explicitly check `if (!ctx) throw new Error(...)`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "To automatically trigger React's `<ErrorBoundary>` fallback and re-wrap the component inside `<LikesProvider>`"
          },
          {
            "id": "B",
            "text": "Because React Router requires every Context hook to throw before `<BrowserRouter>` mounts child routes"
          },
          {
            "id": "C",
            "text": "Because `useContext` returns `undefined` instead of `null` until the parent component finishes its first `useEffect`"
          },
          {
            "id": "D",
            "text": "So calling `useLikes()` outside `<LikesProvider>` fails fast with a clear message and narrows the TypeScript return type"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Проверка `if (!ctx) throw new Error(...)` в кастомном хуке (Week 4 Practice) решает сразу две задачи: мгновенно выдаёт понятную ошибку, если забыли обернуть дерево в `<LikesProvider>`, и сужает тип для TypeScript с `LikesContextValue | null` до `LikesContextValue`."
      },
      {
        "num": 10,
        "part": "A",
        "prompt": "Which React hook returns a mutable `{ current }` object whose value persists across renders **without** triggering a re-render when modified? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "useRef"
          },
          {
            "id": "B",
            "text": "useMemo"
          },
          {
            "id": "C",
            "text": "useState"
          },
          {
            "id": "D",
            "text": "useId"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "`useRef` (`react.dev`) хранит изменяемое значение `.current` между рендерами (например, ссылку на DOM-элемент или ID таймера) и **не** вызывает перерисовку компонента при изменении `.current`."
      },
      {
        "num": 11,
        "part": "A",
        "prompt": "Which of the following statements about **Figma handoff** and **Design Systems** (Week 5) are true? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Developers are responsible for catching accessibility and UI edge cases the static design omitted (focus, contrast, empty, and error states)"
          },
          {
            "id": "B",
            "text": "Editing a copied Figma Instance automatically updates the original master Component across every screen"
          },
          {
            "id": "C",
            "text": "In a token-based design system, components may mix raw hex literals alongside CSS variables as long as colours match Figma"
          },
          {
            "id": "D",
            "text": "A Figma Component corresponds to a reusable React component definition (`function Card()`) while an Instance corresponds to `<Card />` in JSX"
          },
          {
            "id": "E",
            "text": "Design systems layer bottom-up from Tokens → Components → Patterns → Pages"
          }
        ],
        "correct": [
          "A",
          "D",
          "E"
        ],
        "choose": 3,
        "explanation": "Из Week 5 (слайды 11, 13, 15): Component ↔ функция компонента, Instance ↔ использование `<Card />` (именно Instance наследует изменения от master Component, не наоборот!), слои идут `Tokens → Components → Patterns → Pages`, компоненты строятся строго на токенах без сырых hex-значений, а разработчик отлавливает пропущенные contrast/focus/empty/error состояния."
      },
      {
        "num": 12,
        "part": "A",
        "prompt": "On a blog post card (Week 5 «Spot the Problems»), **\"Read more\"** and **\"Delete\"** appear side by side as identical filled primary blue buttons. Which UX principle from Week 5 is most directly violated? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Feedback"
          },
          {
            "id": "B",
            "text": "Proximity"
          },
          {
            "id": "C",
            "text": "Hierarchy"
          },
          {
            "id": "D",
            "text": "Where am I?"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Принцип **Hierarchy** (Week 5, слайды 7–8): «The most important thing looks it — one primary action per screen». Одинаково яркое оформление безопасного основного действия («Read more») и опасного («Delete») ломает визуальную иерархию."
      },
      {
        "num": 13,
        "part": "A",
        "prompt": "Under **WCAG 2.2 Level AA**, **large bold heading text** (24px bold) requires a minimum contrast ratio of `3.0 : 1`. Out of four colour pairs measuring `2.5 : 1`, `3.0 : 1`, `3.7 : 1`, and `6.7 : 1`, how many **pass** Level AA for that large heading? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "2"
          },
          {
            "id": "B",
            "text": "3"
          },
          {
            "id": "C",
            "text": "4"
          },
          {
            "id": "D",
            "text": "1"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Для крупного текста порог WCAG 2.2 Level AA составляет `≥ 3.0 : 1` (Week 5, слайд 17). Проходят `3.0 : 1`, `3.7 : 1` и `6.7 : 1` — итого **`3`** пары (`2.5 : 1` не проходит). Ловушка — применить порог `4.5 : 1` для обычного текста и ответить `1`."
      },
      {
        "num": 14,
        "part": "A",
        "prompt": "In the controlled React input below, `name` starts as `\"\"`. The user types `aliya`. What does the field display? *(Single choice · 2 pts)*",
        "code": "<input\n  value={name}\n  onChange={(e) => setName(e.target.value.toUpperCase())}\n/>",
        "options": [
          {
            "id": "A",
            "text": "`aliya`, because `toUpperCase()` updates React state asynchronously without modifying the native DOM value"
          },
          {
            "id": "B",
            "text": "An empty string `\"\"`, because calling `.toUpperCase()` mutates `e.target.value` and cancels React's synthetic event"
          },
          {
            "id": "C",
            "text": "`ALIYA`, because `onChange` uppercases each keystroke in state and `value={name}` drives the screen"
          },
          {
            "id": "D",
            "text": "`Aliya`, because controlled inputs only transform the first character before the browser takes over autofill"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Разбор из Week 6 (слайд 11B «What Happens Next?»): при каждом нажатии `onChange` сохраняет `e.target.value.toUpperCase()` в state, а на следующем рендере `value={name}` отображает `ALIYA` — именно поэтому controlled inputs удобны для живого форматирования."
      },
      {
        "num": 15,
        "part": "A",
        "prompt": "In a **Zod** object schema (Week 6), which method adds a custom cross-field validation check (such as `confirmPassword === password`) with a target `path` and `message`? *(Term · 3 pts)*",
        "code": "const schema = z\n  .object({ password: z.string(), confirmPassword: z.string() })\n  .________((v) => v.confirmPassword === v.password, {\n    path: ['confirmPassword'],\n    message: 'Passwords do not match',\n  });",
        "options": [
          {
            "id": "A",
            "text": "transform"
          },
          {
            "id": "B",
            "text": "extend"
          },
          {
            "id": "C",
            "text": "parse"
          },
          {
            "id": "D",
            "text": "refine"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Все 4 метода реальны в Zod! `.refine(...)` добавляет кастомную проверку (в том числе кросс-полевую, как в Week 6, слайд 21). `.transform()` преобразует значение, `.extend()` добавляет поля в объект, `.parse()` запускает валидацию."
      },
      {
        "num": 16,
        "part": "A",
        "prompt": "A registration validator checks email format with the single line below. Which input exposes the bug by falsely **passing** as a valid email? *(Single choice · 2 pts)*",
        "code": "if (!values.email.includes('@')) {\n  errors.email = 'Enter a valid email';\n}",
        "options": [
          {
            "id": "A",
            "text": "`\"aliya@example\"`"
          },
          {
            "id": "B",
            "text": "`\"aliya.kbtu.kz\"`"
          },
          {
            "id": "C",
            "text": "`\"\"`"
          },
          {
            "id": "D",
            "text": "`\"   \"`"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Пример прямо из Week 6 (слайды 13 и 17): `\"aliya@example\"` содержит символ `@`, но не имеет доменной зоны (например `.com`/`.kz`), однако проверка `.includes('@')` ошибочно пропускает его без ошибки."
      },
      {
        "num": 17,
        "part": "A",
        "prompt": "In Week 7's route guard (`return signedIn ? <Outlet /> : <Navigate to=\"/signin\" replace />;`), why is the `replace` prop important? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Without `replace`, React Router unmounts `<AuthProvider>` and resets the `signedIn` boolean on redirect"
          },
          {
            "id": "B",
            "text": "It replaces `/drafts` in browser history so pressing Back does not bounce into a redirect loop"
          },
          {
            "id": "C",
            "text": "It forces a full page reload to clear sensitive draft state from React's memory before showing `/signin`"
          },
          {
            "id": "D",
            "text": "Without `replace`, `<Navigate>` appends `/signin` onto the current path, producing `/drafts/signin`"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Проп `replace` (Week 7, слайд 17) заменяет защищённый URL `/drafts` в стеке истории браузера на `/signin`. Без `replace` нажатие кнопки «Назад» возвращало бы пользователя обратно на `/drafts`, откуда его снова бы перекидывало на `/signin` (ловушка Back-кнопки)."
      },
      {
        "num": 18,
        "part": "A",
        "prompt": "Which ARIA attribute connects an invalid `<input>` to its error message element's `id` so screen readers announce the hint together with the field? *(Term · 3 pts)*",
        "code": "<input id=\"email\" aria-invalid={Boolean(error)} ________={error ? 'email-err' : undefined} />\n{error && <p id=\"email-err\">{error}</p>}",
        "options": [
          {
            "id": "A",
            "text": "aria-controls"
          },
          {
            "id": "B",
            "text": "aria-owns"
          },
          {
            "id": "C",
            "text": "aria-labelledby"
          },
          {
            "id": "D",
            "text": "aria-describedby"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Из Week 6 (слайд 16): `aria-describedby` связывает поле ввода с текстом подсказки/ошибки, чтобы скринридер прочитал сообщение вместе с полем. `aria-labelledby` задаёт имя поля (вместо `<label>`), `aria-controls` указывает на управляемый виджет."
      },
      {
        "num": 19,
        "part": "A",
        "prompt": "In Week 7's `validateSignup(values, seatsLeft)` pure function, `seatsLeft` is `4` and `tickets` must be a **whole integer** between `1` and `seatsLeft` inclusive. Out of the five inputs `0`, `1`, `1.5`, `4`, and `5`, how many are **valid**? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "3"
          },
          {
            "id": "B",
            "text": "4"
          },
          {
            "id": "C",
            "text": "2"
          },
          {
            "id": "D",
            "text": "1"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Граничные кейсы из Week 7 (слайд 16: «Hunt the edges: 0, 4, 5, 1.5 tickets»): `0` (< 1 — fail), `1` (pass), `1.5` (не целое — fail), `4` (равно `seatsLeft` — pass), `5` (> 4 — fail). Валидны ровно **`2`** значения (`1` и `4`)."
      },
      {
        "num": 20,
        "part": "A",
        "prompt": "Following the Week 7 folder convention, where should a generic `<Badge>` styled strictly with CSS tokens live versus a domain-specific `<PostCard>` used on the blog list? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`<Badge>` in `src/components/ui/` and `<PostCard>` in `src/components/`"
          },
          {
            "id": "B",
            "text": "`<Badge>` in `src/components/` and `<PostCard>` in `src/components/ui/`"
          },
          {
            "id": "C",
            "text": "`<Badge>` in `src/styles/` and `<PostCard>` in `src/pages/`"
          },
          {
            "id": "D",
            "text": "`<Badge>` in `src/lib/` and `<PostCard>` in `src/data/`"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Таблица архитектуры Week 7 (слайды 7–8): компоненты дизайн-системы на токенах (`Button`, `Card`, `Badge`, `TextField`) лежат в `src/components/ui/`, а прикладные куски страниц (`Header`, `EventCard`, `PostCard`) — в `src/components/`."
      },
      {
        "num": 21,
        "part": "B",
        "prompt": "A bank's mobile app must adopt a brand-new iOS hardware/OS API on the exact day Apple releases it. Which development strategy from Week 8 fits best? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "A Progressive Web App so Safari grants immediate access to new native iOS SDKs"
          },
          {
            "id": "B",
            "text": "Native development (Swift/SwiftUI for iOS, Kotlin/Jetpack Compose for Android)"
          },
          {
            "id": "C",
            "text": "Flutter, because its own rendering engine automatically exposes day-one iOS platform APIs"
          },
          {
            "id": "D",
            "text": "Expo Go managed workflow so over-the-air JS bundles bypass Apple's SDK release cycle"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Разбор из Week 8 (слайды 8 и 11 #1): нативная разработка (`Kotlin + Swift`) — «first to every new OS feature». Кроссплатформенные фреймворки зависят от появления биндингов/обёрток под новые API ОС."
      },
      {
        "num": 22,
        "part": "B",
        "prompt": "In React Native's execution pipeline (Week 8), which JavaScript engine runs your compiled TSX bundle before JSI calls native views? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "V8"
          },
          {
            "id": "B",
            "text": "Metro"
          },
          {
            "id": "C",
            "text": "Fabric"
          },
          {
            "id": "D",
            "text": "Hermes"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Схема Week 8 (слайд 9): `Your TSX → JavaScript engine (Hermes) → JSI (direct calls) → Native views`. `Fabric` — UI-рендерер, `Metro` — бандлер, `V8` — движок Chrome/Node.js."
      },
      {
        "num": 23,
        "part": "B",
        "prompt": "Your phone and laptop are connected to campus Wi-Fi that blocks direct device-to-device LAN traffic, so scanning the Expo Go QR code times out. Which `npx expo start` option solves this? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`--localhost`"
          },
          {
            "id": "B",
            "text": "`--clear`"
          },
          {
            "id": "C",
            "text": "`--tunnel`"
          },
          {
            "id": "D",
            "text": "`--offline`"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Из Week 8 (слайд 14): когда телефон и ноутбук не видят друг друга по локальной Wi-Fi сети (например из-за изоляции клиентов на кампусе), запускают `npx expo start --tunnel`. `--clear` лишь очищает кэш Metro."
      },
      {
        "num": 24,
        "part": "B",
        "prompt": "Which of the following statements about **mobile development with React Native** (Weeks 8–9) are true? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Expo Go requires installing Android Studio on Windows before it can scan a QR code on a physical Android phone"
          },
          {
            "id": "B",
            "text": "Standard CSS hyphenated property names like `background-color` and `font-size` are valid keys inside `StyleSheet.create`"
          },
          {
            "id": "C",
            "text": "In React Native, `<Image source={...} />` replaces HTML's `<img src=\"...\" />`"
          },
          {
            "id": "D",
            "text": "React Native components inherit CSS styles automatically from parent `<View>` elements into nested `<Text>` elements"
          },
          {
            "id": "E",
            "text": "Touch interfaces have no `:hover` state and rely on gestures like tap, long-press, swipe, and pull-to-refresh"
          }
        ],
        "correct": [
          "C",
          "E"
        ],
        "choose": 2,
        "explanation": "Из Week 8 (слайды 6, 10, 13): на тач-экранах нет hover; `<Image source>` заменяет `<img src>`. Ложные: `StyleSheet.create` использует camelCase (`backgroundColor`), Expo Go не требует Android Studio/Xcode, а `<View>` НЕ передаёт текстовые стили по наследству в `<Text>` (только `<Text>` внутри `<Text>` наследует)."
      },
      {
        "num": 25,
        "part": "B",
        "prompt": "A mobile screen computes `const cols = width >= 600 ? 3 : width >= 390 ? 2 : 1;` and passes `numColumns={cols}` to a `FlatList` displaying **9** event cards. On a phone with `width = 412`, how many **rows** are rendered to display all 9 cards (including any partial final row)? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "9"
          },
          {
            "id": "B",
            "text": "5"
          },
          {
            "id": "C",
            "text": "3"
          },
          {
            "id": "D",
            "text": "4"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "При `width = 412` (`390 ≤ 412 < 600`) получаем `cols = 2` колонки. Для 9 карточек по 2 в ряд нужно `⌈9 ÷ 2⌉ = 5` строк (4 полных ряда по 2 карточки + 1 ряд с последней карточкой). Ловушки: `4` (округлили вниз), `3` (посчитали для 3 колонок)."
      },
      {
        "num": 26,
        "part": "B",
        "prompt": "When a user rotates their phone so `cols` changes dynamically from `1` to `2`, `<FlatList numColumns={cols} />` throws an error saying changing `numColumns` on the fly is not supported. What is the standard React fix? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Add `extraData={cols}` to `<FlatList>` so it recalculates its column layout without remounting"
          },
          {
            "id": "B",
            "text": "Switch `flexDirection` to `'row'` on `contentContainerStyle` instead of passing `numColumns`"
          },
          {
            "id": "C",
            "text": "Pass `key={cols}` to `<FlatList>` so React unmounts and remounts it cleanly when `cols` changes"
          },
          {
            "id": "D",
            "text": "Wrap `numColumns` in `useMemo(() => cols, [cols])` so `FlatList` receives a memoized integer"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "`FlatList` не умеет менять `numColumns` «на лету» (даже с `extraData` или `useMemo`). Добавление `key={cols}` заставляет React пересоздать экземпляр `FlatList` с новым числом колонок (паттерн из Week 9 + `react.dev`)."
      },
      {
        "num": 27,
        "part": "C",
        "prompt": "A client sends a `POST` request with `fetch(url, { method: 'POST', body: JSON.stringify(payload) })` but forgets `headers: { 'Content-Type': 'application/json' }`. What usually goes wrong on the API server? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`fetch()` throws a `TypeError` locally because `JSON.stringify` bodies require an explicit `Content-Type` header"
          },
          {
            "id": "B",
            "text": "The server still parses JSON automatically, yet omits `Access-Control-Allow-Origin` from the response"
          },
          {
            "id": "C",
            "text": "The body is sent as `text/plain`, so the backend's JSON parser skips it or rejects with `400`/`415`"
          },
          {
            "id": "D",
            "text": "The browser strips the `body` field completely and downgrades the request to a `GET` without payload"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "При передаче строки в `body` без явного `Content-Type` браузер отправляет `text/plain;charset=UTF-8`. JSON-парсер на сервере не распознаёт тело как JSON — `req.body` оказывается пустым или возвращается `400 Bad Request` / `415 Unsupported Media Type` (Week 10)."
      },
      {
        "num": 28,
        "part": "C",
        "prompt": "In TanStack Query, which hook is designed for server **write** operations (`POST`, `PUT`, `DELETE`) and is typically paired with `queryClient.invalidateQueries()` in `onSuccess`? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "useMutation"
          },
          {
            "id": "B",
            "text": "useInfiniteQuery"
          },
          {
            "id": "C",
            "text": "useQueryClient"
          },
          {
            "id": "D",
            "text": "useQuery"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Все 4 хука реальны в TanStack Query! `useQuery` отвечает за чтение (`GET`), `useMutation` — за изменения на сервере (`POST`/`PUT`/`PATCH`/`DELETE`), а `useQueryClient` даёт доступ к `queryClient` для инвалидации кэша."
      },
      {
        "num": 29,
        "part": "C",
        "prompt": "A screen already has cached `events` data (`staleTime: 0`). The user switches back to it, triggering a background refresh. During that background request, what are `isPending` and `isFetching` in TanStack Query? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`isPending` is `true` and `isFetching` is `false` until the previous cache entry is garbage-collected"
          },
          {
            "id": "B",
            "text": "Both `isPending` and `isFetching` stay `false` during background refetches and only turn `true` on pull-to-refresh"
          },
          {
            "id": "C",
            "text": "`isPending` is `true` and `isFetching` is `true`, so the screen replaces the list with a full-screen spinner"
          },
          {
            "id": "D",
            "text": "`isPending` is `false` and `isFetching` is `true`, letting cached data stay visible while updating"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Ключевое отличие в TanStack Query v5: `isPending` равно `true` только когда **кэша ещё нет** (первая загрузка), а `isFetching` равно `true` при **любом** активном запросе, включая фоновое обновление — поэтому старые данные остаются на экране без мигания спиннером!"
      },
      {
        "num": 30,
        "part": "C",
        "prompt": "A `useQuery` hook is configured with `retry: 2` and retry delays of `1s` (before retry 1) and `2s` (before retry 2). Suppose every network attempt fails after exactly `1s`. From the start of the initial attempt until `isError` becomes `true`, how many total **seconds** elapse? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "6"
          },
          {
            "id": "B",
            "text": "7"
          },
          {
            "id": "C",
            "text": "5"
          },
          {
            "id": "D",
            "text": "3"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Считаем последовательно: 1-я попытка (`1s`) → пауза (`1s`) → повтор 1 (`1s`) → пауза (`2s`) → повтор 2 (`1s`) → `isError: true`. Итого: `1 + 1 + 1 + 2 + 1 = 6` секунд! Ловушки: `3` (посчитали только паузы `1+2`), `5` (забыли последнюю попытку), `7` (дефолтные `1+2+4`)."
      },
      {
        "num": 31,
        "part": "C",
        "prompt": "Which of the following statements about **local storage** in web and mobile apps (Week 11) are true? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`expo-secure-store` relies on native Keychain/Keystore and is unavailable in static web builds"
          },
          {
            "id": "B",
            "text": "Browser `localStorage` clears all saved entries automatically whenever the user presses Refresh (`F5`)"
          },
          {
            "id": "C",
            "text": "Guarding a save `useEffect` with an `isLoaded` flag prevents initial empty state `[]` from overwriting stored data"
          },
          {
            "id": "D",
            "text": "`IndexedDB` is React Native's built-in encrypted keystore for storing JWT access tokens on iOS and Android"
          },
          {
            "id": "E",
            "text": "`AsyncStorage.setItem` serializes JavaScript arrays and objects into JSON automatically under the hood"
          }
        ],
        "correct": [
          "A",
          "C"
        ],
        "choose": 2,
        "explanation": "Из Week 11: флаг `isLoaded` (или запись только в обработчиках клика) спасает от перезаписи пустым массивом при старте, а `expo-secure-store` работает только на нативных мобильных платформах. `AsyncStorage` требует ручного `JSON.stringify`, `localStorage` переживает Refresh и закрытие вкладки, а `IndexedDB` — браузерное API."
      },
      {
        "num": 32,
        "part": "C",
        "prompt": "Which standard Web / React Native API creates a `signal` passed into `fetch(url, { signal })` so a `useEffect` cleanup can cancel an in-flight request on unmount? *(Term · 3 pts)*",
        "code": "const controller = new ________();\nfetch(url, { signal: controller.signal });\nreturn () => controller.abort();",
        "options": [
          {
            "id": "A",
            "text": "AbortController"
          },
          {
            "id": "B",
            "text": "ReadableStream"
          },
          {
            "id": "C",
            "text": "EventSource"
          },
          {
            "id": "D",
            "text": "MutationObserver"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "`AbortController` (`controller.signal` + `controller.abort()`) отменяет незавершённый `fetch` при размонтировании компонента или смене параметров запроса (предотвращая race conditions и лишнюю работу)."
      },
      {
        "num": 33,
        "part": "C",
        "prompt": "A chat app currently runs `setInterval(fetchMessages, 1000)` across 5,000 open clients. What is the main architectural advantage of switching to a **WebSocket** or Firebase realtime subscription? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Firebase realtime listeners cache data locally forever without needing cleanup callbacks inside `useEffect`"
          },
          {
            "id": "B",
            "text": "WebSockets eliminate the need for server-side authorization rules once the initial HTTP handshake finishes"
          },
          {
            "id": "C",
            "text": "WebSockets continue running in the background after the user force-closes the mobile app, replacing APNs/FCM push notifications"
          },
          {
            "id": "D",
            "text": "The server pushes updates only when messages change, avoiding constant empty HTTP requests and lowering latency"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Поллинг раз в секунду от 5 000 клиентов создаёт 5 000 впустую отправленных HTTP-запросов/сек. WebSocket / realtime-подписка держит открытый канал и доставляет данные мгновенно только при появлении новых сообщений (Week 12). Когда приложение закрыто, нужны push-уведомления (APNs/FCM), а не WebSocket."
      },
      {
        "num": 34,
        "part": "C",
        "prompt": "A `DELETE /api/events/5` request succeeds with HTTP **`204 No Content`** (an empty response body). Why does the snippet below still throw an error even though `response.ok` is `true`? *(Single choice · 2 pts)*",
        "code": "const response = await fetch('/api/events/5', { method: 'DELETE' });\nif (!response.ok) throw new Error('Delete failed');\nreturn response.json();",
        "options": [
          {
            "id": "A",
            "text": "`204` has an empty body, so `response.json()` throws a `SyntaxError` parsing empty text"
          },
          {
            "id": "B",
            "text": "`fetch()` does not allow calling `response.json()` on `DELETE` requests regardless of the status code"
          },
          {
            "id": "C",
            "text": "`204` responses trigger a browser CORS rejection whenever the response lacks a `Content-Type` header"
          },
          {
            "id": "D",
            "text": "`response.ok` is `false` for `204` because only `200 OK` counts as a successful `fetch` response"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "`204 No Content` входит в диапазон `200–299` (поэтому `response.ok === true`!), но тело ответа пустое — попытка распарсить пустую строку через `response.json()` падает с `SyntaxError: Unexpected end of JSON input`."
      },
      {
        "num": 35,
        "part": "D",
        "prompt": "Which security attack does setting `SameSite=Lax` or `SameSite=Strict` on a session cookie primarily defend against? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "SQL injection payloads embedded inside cookie session identifiers"
          },
          {
            "id": "B",
            "text": "Network eavesdropping on cookies transmitted over unencrypted HTTP"
          },
          {
            "id": "C",
            "text": "XSS scripts reading `document.cookie` on the same origin"
          },
          {
            "id": "D",
            "text": "CSRF attacks where a malicious site triggers cross-site requests with the user's cookie"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Три главных флага cookie (Week 13): **`SameSite`** защищает от **CSRF** (блокируя автоматическую отправку cookie при сторонних межсайтовых запросах), **`HttpOnly`** — от чтения через `document.cookie` при **XSS**, **`Secure`** — от перехвата по незашифрованному HTTP."
      },
      {
        "num": 36,
        "part": "D",
        "prompt": "Which HTTP security response header lets a web server restrict which script sources are permitted to execute in the browser, acting as defense-in-depth against XSS? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Content-Security-Policy"
          },
          {
            "id": "B",
            "text": "Access-Control-Allow-Origin"
          },
          {
            "id": "C",
            "text": "X-Content-Type-Options"
          },
          {
            "id": "D",
            "text": "Strict-Transport-Security"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Все 4 заголовка реальны! `Content-Security-Policy` (CSP) задаёт белый список источников скриптов/стилей/ресурсов, снижая риск выполнения внедрённых XSS-скриптов (Week 13). `Access-Control-Allow-Origin` — CORS, `Strict-Transport-Security` — HSTS (принудительный HTTPS)."
      },
      {
        "num": 37,
        "part": "D",
        "prompt": "Why do password-hashing algorithms like bcrypt and Argon2 mix a unique random **salt** into every user's password before hashing? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "To encrypt the password in transit between the browser form and the backend API without TLS"
          },
          {
            "id": "B",
            "text": "So identical passwords yield different hashes and precomputed rainbow tables fail"
          },
          {
            "id": "C",
            "text": "To allow the server to reverse the hash with the salt whenever a user requests password recovery"
          },
          {
            "id": "D",
            "text": "To make bcrypt run faster on the backend CPU by shortening long user passwords before hashing"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Уникальная случайная соль (salt) гарантирует, что у двух пользователей с одинаковым паролем будут разные хеши, и делает бесполезными заранее вычисленные радужные таблицы (rainbow tables) (Week 13). Хеширование всегда необратимо!"
      },
      {
        "num": 38,
        "part": "D",
        "prompt": "A GitHub Actions workflow runs `lint` (`35s`) and `test` (`50s`) in **parallel**, followed by `build` (`40s`, `needs: [lint, test]`) and `deploy` (`20s`, `needs: [build]`). Assuming all jobs succeed and ignoring runner startup overhead, what is the total wall-clock time in **seconds**? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "145"
          },
          {
            "id": "B",
            "text": "110"
          },
          {
            "id": "C",
            "text": "95"
          },
          {
            "id": "D",
            "text": "90"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Параллельные джобы `lint` (`35s`) и `test` (`50s`) завершаются за `max(35, 50) = 50s`. Далее последовательно идут `build` (`40s`) и `deploy` (`20s`): `50 + 40 + 20 = 110` секунд (Week 14). Ловушки: `145` (сложили параллельные джобы), `95` (взяли `35` вместо `50`), `90` (забыли `deploy`)."
      },
      {
        "num": 39,
        "part": "D",
        "prompt": "Which of the following statements about **web security, performance, and deployment** (Weeks 13–14) are true? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "LCP (Largest Contentful Paint) measures how quickly the largest visible content element renders"
          },
          {
            "id": "B",
            "text": "Setting `base: '/repo-name/'` in `vite.config.ts` prevents broken JS/CSS asset URLs on GitHub Pages project sites"
          },
          {
            "id": "C",
            "text": "Configuring CORS `Access-Control-Allow-Origin` on the server authenticates the caller's identity in place of a JWT"
          },
          {
            "id": "D",
            "text": "Marking a session cookie `HttpOnly` stops the browser from attaching it automatically on same-site `fetch` requests"
          },
          {
            "id": "E",
            "text": "Any value stored in `VITE_API_KEY` is inlined into the compiled browser JavaScript and visible to users"
          }
        ],
        "correct": [
          "A",
          "B",
          "E"
        ],
        "choose": 3,
        "explanation": "Верны утверждения про `VITE_API_KEY`, `base` и `LCP`. Ложные: CORS не является механизмом аутентификации (легко обходится через `curl`), а `HttpOnly` запрещает чтение cookie из JS (`document.cookie`), но браузер **продолжает** автоматически отправлять эту cookie в HTTP-запросах!"
      },
      {
        "num": 40,
        "part": "D",
        "prompt": "A Vite + React app is deployed to `https://user.github.io/iwamad-practice/`. The HTML document returns `200 OK`, yet the page is blank and DevTools reports `404` for `/assets/index-Ab12Cd.js`. What was misconfigured? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "GitHub Pages requires `npm install` instead of `npm ci` to preserve relative ES module imports in `docs/`"
          },
          {
            "id": "B",
            "text": "`postbuild` did not copy `docs/index.html` to `docs/404.html`, blocking root asset resolution"
          },
          {
            "id": "C",
            "text": "`base: '/iwamad-practice/'` is missing from `vite.config.ts`, so asset paths point to the domain root"
          },
          {
            "id": "D",
            "text": "Vite hashed the JavaScript bundle filename instead of outputting an unhashed `index.js` entry point"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "По умолчанию Vite собирает пути от корня домена (`/assets/...`), что на `https://user.github.io/iwamad-practice/` даёт 404. Нужна опция `base: '/iwamad-practice/'` в `vite.config.ts` (Week 4 Practice & Week 14)."
      }
    ]
  },
  {
    "id": "iwamad-v6",
    "tag": "IWaMAD · Web & Mobile",
    "title": "IWaMAD — Variant 6",
    "subtitle": "Full Final Exam Simulation (Weeks 1–14 · 40 Qs · 100 pts)",
    "durationMinutes": 50,
    "builtin": false,
    "caseInfo": null,
    "questions": [
      {
        "num": 1,
        "part": "A",
        "prompt": "A 5-person startup has 6 months to ship a messaging app on both the iOS App Store and Google Play with push notifications and offline access. Which path from Week 1 fits best? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "A plain server-rendered marketing website accessed only via browser URL without store distribution"
          },
          {
            "id": "B",
            "text": "Two independent native codebases in Kotlin and Swift to minimize development cost and maintenance"
          },
          {
            "id": "C",
            "text": "A static HTML/CSS site hosted on GitHub Pages paired with a contact form"
          },
          {
            "id": "D",
            "text": "A hybrid / cross-platform framework (e.g. React Native or Flutter) sharing one codebase"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Кейс со слайда 18 Week 1 («Classify the App» #3): маленькая команда (5 человек) и сжатые сроки под iOS + Android — классический сценарий для гибридной / кроссплатформенной разработки с одной кодовой базой."
      },
      {
        "num": 2,
        "part": "A",
        "prompt": "A horizontal flex container has `box-sizing: border-box`, `width: 600px`, `padding: 16px` on all sides, and `gap: 12px`. It contains **4** equal children with `flex: 1`. How wide is each child, in pixels? *(Number · 3 pts)*",
        "code": ".row {\n  display: flex;\n  box-sizing: border-box;\n  width: 600px;\n  padding: 16px;\n  gap: 12px;\n}",
        "options": [
          {
            "id": "A",
            "text": "130"
          },
          {
            "id": "B",
            "text": "150"
          },
          {
            "id": "C",
            "text": "133"
          },
          {
            "id": "D",
            "text": "141"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Внутренняя ширина без padding: `600 − 16×2 = 568px`. Между 4 детьми **3 промежутка** `gap`: `3 × 12 = 36px`. Оставшаяся ширина: `568 − 36 = 532px`. Делим на 4 равных элемента: `532 ÷ 4 = 133`. Ловушки: `150` (`600÷4`), `141` (забыли padding), `130` (вычли 4 gap вместо 3)."
      },
      {
        "num": 3,
        "part": "A",
        "prompt": "Which built-in React component (often written in shorthand as `<>...</>`) lets a component return multiple sibling elements without adding an extra wrapper node to the DOM? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Fragment"
          },
          {
            "id": "B",
            "text": "Suspense"
          },
          {
            "id": "C",
            "text": "StrictMode"
          },
          {
            "id": "D",
            "text": "Portal"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Все 4 компонента — встроенные в React (`react.dev`)! `Fragment` (`<>...</>`) группирует соседние элементы без лишнего DOM-узла (Week 3, слайд 8). `Suspense` показывает fallback при загрузке, `StrictMode` включает проверки в dev-режиме."
      },
      {
        "num": 4,
        "part": "A",
        "prompt": "Why does React forbid calling a hook conditionally inside an `if` statement (`if (signedIn) { const [draft, setDraft] = useState(''); }`)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "React automatically unmounts the entire parent component whenever any local variable inside an `if` branch changes"
          },
          {
            "id": "B",
            "text": "TypeScript cannot infer the setter type when `useState` is declared inside a block scope rather than function top level"
          },
          {
            "id": "C",
            "text": "React tracks hooks by call order across renders, so skipping one misaligns later hook slots"
          },
          {
            "id": "D",
            "text": "Hooks inside `if` blocks execute asynchronously after `useEffect`, causing stale values on the first render"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Rules of Hooks (`react.dev`): React хранит состояния хуков компонента в упорядоченном списке по **порядку вызова**. Если хук вызывается внутри `if` или цикла, порядок сбивается между рендерами и React подставляет чужое состояние в следующие хуки."
      },
      {
        "num": 5,
        "part": "A",
        "prompt": "A parent renders `<ProfileEditor key={selectedUserId} userId={selectedUserId} />`. What happens to `ProfileEditor`'s internal `useState` draft text when `selectedUserId` changes from `1` to `2`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "React logs a duplicate-key warning because `key` is only valid inside `.map()` list renders"
          },
          {
            "id": "B",
            "text": "React keeps the same `ProfileEditor` instance mounted and only updates the `userId` prop while preserving the old draft"
          },
          {
            "id": "C",
            "text": "React unmounts the old instance and mounts a fresh one, resetting all local state"
          },
          {
            "id": "D",
            "text": "React saves the draft for `userId = 1` in a hidden cache and restores it automatically if the user switches back"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Важный паттерн из `react.dev` («Resetting state with a key»): смена `key` сообщает React, что это **другой** экземпляр компонента, поэтому старое дерево размонтируется, а новое монтируется с чистым начальным состоянием."
      },
      {
        "num": 6,
        "part": "A",
        "prompt": "In the React handler below, `count` starts at `10`. After clicking the button **once**, what value does `count` display? *(Number · 3 pts)*",
        "code": "const [count, setCount] = useState(10);\n\nfunction handleClick() {\n  setCount(count + 1);\n  setCount((c) => c * 2);\n  setCount(count + 5);\n}",
        "options": [
          {
            "id": "A",
            "text": "27"
          },
          {
            "id": "B",
            "text": "32"
          },
          {
            "id": "C",
            "text": "15"
          },
          {
            "id": "D",
            "text": "22"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Очередь обновлений React (`react.dev`): в этом рендере `count === 10`. 1) `setCount(10 + 1)` → заменить на `11`; 2) `setCount(c => c * 2)` → `11 × 2 = 22`; 3) `setCount(10 + 5)` → **заменить на `15`** (перезаписывает `22`, так как `count` в замыкании всё ещё `10`!). Итог: **`15`**."
      },
      {
        "num": 7,
        "part": "A",
        "prompt": "In Figma (Week 5), placing a copy of a master Component onto a screen — which stays linked to the original just like `<Card />` in JSX — creates an ________. *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Component"
          },
          {
            "id": "B",
            "text": "Frame"
          },
          {
            "id": "C",
            "text": "Instance"
          },
          {
            "id": "D",
            "text": "Variant"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Из таблицы Week 5 (слайд 11 «Figma, Read Like Your Code»): **Component** — «Draw it once» (`function Card()`), а **Instance** — «Place a copy — it follows the original» (`<Card />` в JSX)."
      },
      {
        "num": 8,
        "part": "A",
        "prompt": "In Week 4's app, `<LikesProvider>` wraps `<App />` above `<Routes>`. The user likes twice (count = `2`), visits `/skills`, returns to `/`, and then presses browser Refresh (`F5`). What does the like count show after refresh? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`null`, because `createContext<LikesContextValue | null>(null)` reinitializes before `<LikesProvider>` mounts"
          },
          {
            "id": "B",
            "text": "`0`, because Context lives in memory and resets on a full browser reload"
          },
          {
            "id": "C",
            "text": "`2` on localhost dev mode, but `0` on GitHub Pages because `404.html` clears Context"
          },
          {
            "id": "D",
            "text": "`2`, because wrapping `<LikesProvider>` above `<Routes>` persists state across browser reloads"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Прямое предупреждение из методички Week 4 (Part 2 Step 1): Context сохраняет состояние при SPA-переходах между маршрутами, но полная перезагрузка браузера (`F5`) сбрасывает всю память JS обратно в `0` — для переживания рефреша нужно локальное хранилище (Week 11)."
      },
      {
        "num": 9,
        "part": "A",
        "prompt": "Why does Week 4's `src/main.tsx` configure `<BrowserRouter basename={import.meta.env.BASE_URL}>`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "To tell Vite to output compiled HTML and JavaScript bundles into the `docs/` directory"
          },
          {
            "id": "B",
            "text": "So React Router strips the repo subpath (e.g. `/iwamad-practice/`) before matching routes"
          },
          {
            "id": "C",
            "text": "So `<NavLink>` converts relative paths into absolute external URLs that reload cleanly"
          },
          {
            "id": "D",
            "text": "Because `react-router` v8 throws an error if `<BrowserRouter>` is rendered without a `basename` prop"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "На GitHub Pages сайт живёт в подпапке `/iwamad-practice/`. `basename={import.meta.env.BASE_URL}` берёт `base` из `vite.config.ts`, чтобы React Router сопоставлял маршрут `skills` с `/iwamad-practice/skills`, а не падал в 404 (Week 4 Practice)."
      },
      {
        "num": 10,
        "part": "A",
        "prompt": "Which React Router component is used in Vitest component tests instead of `<BrowserRouter>` so you can start a test directly at a path via `initialEntries={['/drafts']}`? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "BrowserRouter"
          },
          {
            "id": "B",
            "text": "HashRouter"
          },
          {
            "id": "C",
            "text": "MemoryRouter"
          },
          {
            "id": "D",
            "text": "StaticRouter"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Все 4 роутера реальны в React Router! Именно `<MemoryRouter initialEntries={['/drafts']}>` держит историю в памяти и используется в компонентных тестах (Week 7, слайды 16–17)."
      },
      {
        "num": 11,
        "part": "A",
        "prompt": "Which of the following statements about **UX principles, accessibility, and responsive design** (Week 5) are true? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Recovery gives users a clear way back from mistakes, such as undo or a 404 page with a link home"
          },
          {
            "id": "B",
            "text": "Clear accessible names replace vague links like `\"click here\"` with text describing the destination"
          },
          {
            "id": "C",
            "text": "Proximity means placing related details (such as a post's title, date, and tags) together in one group"
          },
          {
            "id": "D",
            "text": "Consistency requires styling both primary and destructive buttons with the exact same solid primary fill colour"
          },
          {
            "id": "E",
            "text": "Mobile-first responsive CSS starts with a 1440px desktop default and collapses columns via `@media (max-width: ...)`"
          }
        ],
        "correct": [
          "A",
          "B",
          "C"
        ],
        "choose": 3,
        "explanation": "Из Week 5 (слайды 7, 8, 17, 19): Proximity, Recovery и Clear names описаны точно. Ложные: одинаковый primary-цвет для Delete нарушает Hierarchy (слайд 8), а mobile-first начинает с узкого экрана и расширяется через `min-width` (слайд 19)."
      },
      {
        "num": 12,
        "part": "A",
        "prompt": "After running a 5-minute **usability test** (Week 5), which written note is genuinely **useful** for improving the product? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "\"After I explained where the filter menu was, they completed the remaining tasks smoothly.\""
          },
          {
            "id": "B",
            "text": "\"The participant liked the layout and said the typography feels clean and modern.\""
          },
          {
            "id": "C",
            "text": "\"They tapped the post title instead of 'Read more' — they expected the title to open the post.\""
          },
          {
            "id": "D",
            "text": "\"They rated the prototype 9 out of 10 and suggested switching the primary button to green.\""
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Прямой пример из Week 5 (слайд 12 «Worthless vs. Useful»): ценны конкретные наблюдаемые **действия и неожиданности**, а не комплименты («liked it / clean»), субъективные вкусы о цвете или результаты после подсказки ведущего."
      },
      {
        "num": 13,
        "part": "A",
        "prompt": "A CSS Grid container has `box-sizing: border-box`, `width: 920px`, `padding: 0 20px` (left and right), `gap: 20px`, and `grid-template-columns: repeat(auto-fill, minmax(220px, 1fr))`. How many **columns** fit in one row? *(Number · 3 pts)*",
        "code": ".grid {\n  display: grid;\n  box-sizing: border-box;\n  width: 920px;\n  padding: 0 20px;\n  gap: 20px;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n}",
        "options": [
          {
            "id": "A",
            "text": "3"
          },
          {
            "id": "B",
            "text": "4"
          },
          {
            "id": "C",
            "text": "5"
          },
          {
            "id": "D",
            "text": "2"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Внутренняя ширина без padding: `920 − 20×2 = 880px`. Проверяем число колонок: 3 колонки требуют `3×220 + 2×20 = 700px ≤ 880px` (влезают); 4 колонки требуют `4×220 + 3×20 = 940px > 880px` (не влезают!). Ответ: **`3`**. Коварная ловушка `4`: `880 ÷ 220 = 4`, если забыть про `gap`!"
      },
      {
        "num": 14,
        "part": "A",
        "prompt": "Plain HTML `<form>` attributes (`required`, `type=\"email\"`, `minlength=\"8\"`) provide free validation. What key limitation requires custom JavaScript validation in Week 6's registration form? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Pressing Enter inside a plain HTML `<input>` does not submit the form unless `onSubmit` is attached"
          },
          {
            "id": "B",
            "text": "Built-in HTML validation blocks `FormData` from reading input values inside JavaScript submit handlers"
          },
          {
            "id": "C",
            "text": "Plain HTML forms cannot trigger mobile email keyboards or browser autofill without React"
          },
          {
            "id": "D",
            "text": "Native HTML validation cannot compare two fields (`confirmPassword !== password`) or control message styling and timing"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Таблица из Week 6 (слайд 7 «The Browser Already Does Forms»): Enter, нужная мобильная клавиатура и autofill даются браузером бесплатно, но встроенная HTML-валидация не умеет сравнивать два поля, показывает по одной ошибке и не даёт управлять дизайном и моментом показа."
      },
      {
        "num": 15,
        "part": "A",
        "prompt": "In an **uncontrolled** React form (Week 6), which standard browser API reads all named fields from `event.currentTarget` on submit (`new ________(event.currentTarget)`)? *(Term · 3 pts)*",
        "code": "function handleSubmit(event: React.FormEvent<HTMLFormElement>) {\n  event.preventDefault();\n  const data = new ________(event.currentTarget);\n  const email = data.get('email');\n}",
        "options": [
          {
            "id": "A",
            "text": "SubmitEvent"
          },
          {
            "id": "B",
            "text": "Headers"
          },
          {
            "id": "C",
            "text": "URLSearchParams"
          },
          {
            "id": "D",
            "text": "FormData"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Из Week 6 (слайд 9): в неконтролируемой форме значения всех полей с атрибутом `name` удобно прочитать один раз на submit через `new FormData(event.currentTarget)` и `data.get('email')`."
      },
      {
        "num": 16,
        "part": "A",
        "prompt": "Why does **React Hook Form** (`register('email')`) usually cause fewer component re-renders while typing than a hand-written `useState` form? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "It automatically wraps every `<input>` inside `React.memo` and debounces `onChange` by 300ms"
          },
          {
            "id": "B",
            "text": "It stores all form keystrokes in `localStorage` and reads them back only when `handleSubmit` fires"
          },
          {
            "id": "C",
            "text": "It delegates input rendering to a Web Worker thread so the main React component never re-renders"
          },
          {
            "id": "D",
            "text": "It uses uncontrolled DOM inputs under the hood instead of calling `setState` on every keystroke"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Из Week 6 (слайды 10 и 20): React Hook Form опирается на неконтролируемые инпуты (через `ref`, возвращаемый `register(...)`), поэтому ввод каждого символа не вызывает ре-рендер всей формы."
      },
      {
        "num": 17,
        "part": "A",
        "prompt": "In Week 7's **seven-layer architecture** (Markup/CSS at bottom → Tests & Publishing at top), how should you read the stack when **building** versus **debugging**? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Build bottom-up (each layer stands on the one below) and debug top-down (published? tests? route? state? markup?)"
          },
          {
            "id": "B",
            "text": "Debug exclusively at the Markup & CSS layer first, because visual bugs are the root cause of failing Vitest suites"
          },
          {
            "id": "C",
            "text": "Build top-down starting with publishing and tests, then debug bottom-up starting from raw HTML tags"
          },
          {
            "id": "D",
            "text": "Both building and debugging should always start in the middle at Routing and work outward in both directions"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Прямой слайд из Week 7 (слайд 6 «One App, Seven Layers»): строим приложение **снизу вверх** (разметка → дизайн-система → компоненты → роутинг → стейт → формы → тесты/деплой), а отлаживаем **сверху вниз** (опубликовано? тесты зелёные? какой маршрут? какой стейт? затем смотрим разметку)."
      },
      {
        "num": 18,
        "part": "A",
        "prompt": "Which JSX attribute on a `<label>` element associates it with an `<input id=\"email\" />` to give the input its accessible name (replacing HTML's `for`)? *(Term · 3 pts)*",
        "code": "<label ________=\"email\">Email</label>\n<input id=\"email\" type=\"email\" />",
        "options": [
          {
            "id": "A",
            "text": "aria-label"
          },
          {
            "id": "B",
            "text": "htmlFor"
          },
          {
            "id": "C",
            "text": "for"
          },
          {
            "id": "D",
            "text": "name"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Поскольку `for` — зарезервированное слово JavaScript, в JSX используется `htmlFor` + `id` (Week 6, слайд 16). Это связывает `<label>` с полем, позволяя кликать по тексту метки и находить поле через `getByLabelText`."
      },
      {
        "num": 19,
        "part": "A",
        "prompt": "A design system has four 16px body-text colour pairs with measured contrast ratios `6.7 : 1`, `3.7 : 1`, `2.5 : 1`, and `14.7 : 1`. How many of these pairs **FAIL** WCAG 2.2 Level AA for 16px body text (`4.5 : 1`)? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "2"
          },
          {
            "id": "B",
            "text": "3"
          },
          {
            "id": "C",
            "text": "0"
          },
          {
            "id": "D",
            "text": "1"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Внимательно читай вопрос — спрашивают, сколько **НЕ проходят (FAIL)** порог `4.5 : 1` для 16px текста (Week 5, слайд 18): `3.7 : 1` (fail!) и `2.5 : 1` (fail!), а `6.7 : 1` и `14.7 : 1` проходят. Проваливаются ровно **`2`** пары."
      },
      {
        "num": 20,
        "part": "A",
        "prompt": "In Week 6's form-tool comparison, when should you reach for **React 19 form actions** (`<form action={fn}>` + `useActionState`)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Whenever a React Native `<TextInput>` needs live character counting without re-rendering on keystrokes"
          },
          {
            "id": "B",
            "text": "When a form posts directly to a server/async action and manages submission state through `useActionState`"
          },
          {
            "id": "C",
            "text": "When migrating a legacy Formik + Yup form strictly into client-only `localStorage` without any network calls"
          },
          {
            "id": "D",
            "text": "When replacing Zod schemas with native browser HTML5 `pattern` attributes for static sites"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Таблица «Choosing a Form Tool» из Week 6 (слайд 22): React 19 form actions (`<form action={fn}>`, `useActionState`) предназначены для форм, отправляющих данные в серверный/асинхронный action."
      },
      {
        "num": 21,
        "part": "B",
        "prompt": "You are running `npx expo start` on a **Windows** laptop and press `i` in the terminal to open the iOS Simulator. What happens? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "It builds an `.ipa` file locally and installs it over USB onto any connected Android or iPhone device"
          },
          {
            "id": "B",
            "text": "It fails because the iOS Simulator requires Xcode on macOS; on Windows use Expo Go, Android Emulator (`a`), or web (`w`)"
          },
          {
            "id": "C",
            "text": "Expo CLI downloads a lightweight iOS Simulator container automatically via Node.js"
          },
          {
            "id": "D",
            "text": "It opens Safari in headless mode through `react-native-web` to emulate iOS native views"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Из Week 8 (слайды 5 и 14): Xcode и iOS Simulator работают **только на macOS**. На Windows для проверки используют Expo Go на телефоне, Android Emulator (клавиша `a`) или веб-браузер (клавиша `w`)."
      },
      {
        "num": 22,
        "part": "B",
        "prompt": "Which React Native core component replaces HTML's `<img src=\"...\" />` (taking a `source` prop instead of `src`)? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Canvas"
          },
          {
            "id": "B",
            "text": "Icon"
          },
          {
            "id": "C",
            "text": "ImageBackground"
          },
          {
            "id": "D",
            "text": "Image"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Таблица из Week 8 (слайд 10): HTML `<img src>` → React Native `<Image source>`. `ImageBackground` используется лишь когда поверх фоновой картинки нужно рендерить дочерние компоненты."
      },
      {
        "num": 23,
        "part": "B",
        "prompt": "In a new Expo project (`iwamad-mobile/`, Week 8), what is the distinct role of `app.json` compared to `package.json`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`app.json` declares the static TypeScript routes for Expo Router, while `package.json` stores the app icon and splash image paths"
          },
          {
            "id": "B",
            "text": "`app.json` configures Expo app settings (name, icon, splash, web settings), while `package.json` manages npm dependencies and scripts"
          },
          {
            "id": "C",
            "text": "`app.json` holds encrypted environment secrets for `expo-secure-store`, while `package.json` configures `StyleSheet` tokens"
          },
          {
            "id": "D",
            "text": "`app.json` is generated only after running web export into `docs/`, while `package.json` registers the root `App.tsx` component"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Анатомия Expo-проекта (Week 8, слайд 15): `app.json` — имя, иконка, splash и настройки веба/Expo; `package.json` — пакеты (`expo`, `react`, `react-native`) и скрипты; `index.ts` — регистрация корневого `App`; `docs/` — веб-экспорт для GitHub Pages."
      },
      {
        "num": 24,
        "part": "B",
        "prompt": "Which of the following statements about **mobile UX and React Native styling** (Weeks 8–9) are true? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Device capabilities like camera, location, and contacts are granted to installed store apps automatically without runtime prompts"
          },
          {
            "id": "B",
            "text": "CSS `grid-template-columns: repeat(3, 1fr)` is the standard layout engine inside `StyleSheet.create`"
          },
          {
            "id": "C",
            "text": "Every React Native `<View>` scrolls vertically automatically whenever its children exceed the phone screen height"
          },
          {
            "id": "D",
            "text": "`StyleSheet.create` uses unitless numbers for spacing/sizing and camelCase properties like `fontWeight`"
          },
          {
            "id": "E",
            "text": "Mobile apps have no browser address bar, so navigation relies on stacks (`push`/`pop`) plus system Back and swipe-back"
          }
        ],
        "correct": [
          "D",
          "E"
        ],
        "choose": 2,
        "explanation": "Из Week 8 (слайды 6 и 10): в мобилке навигация — это стек (push/pop + Back/swipe-back), а `StyleSheet.create` использует Flexbox, camelCase и числа без `px`. `<View>` не скроллится сам (нужен `ScrollView`/`FlatList`), доступ к камере/геолокации требует разрешений пользователя, а CSS Grid в RN не поддерживается."
      },
      {
        "num": 25,
        "part": "B",
        "prompt": "A React Native `<View>` (`flexDirection: 'column'`, height `840`, `paddingVertical: 20`, `gap: 10`) contains 3 children: Header (`height: 60`), Content (`flex: 2`), and Footer (`flex: 1`). What is the height of **Content**? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "240"
          },
          {
            "id": "B",
            "text": "500"
          },
          {
            "id": "C",
            "text": "520"
          },
          {
            "id": "D",
            "text": "480"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Высота `840` − `paddingVertical: 20` (сверху `20` и снизу `20` = `40`) → `800`. Между 3 детьми 2 промежутка `gap`: `800 − 2×10 = 780`. Вычитаем фиксированный Header (`60`) → `720`. Делим `720` в отношении `2 : 1` (3 доли → `240` на долю): Content (`flex: 2`) = **`480`**. Ловушки: `240` (Footer), `520` (забыли `paddingVertical` и `gap`)."
      },
      {
        "num": 26,
        "part": "B",
        "prompt": "In **Expo Router**, after a user successfully signs in on `/signin`, why is `router.replace('/events')` preferred over `router.push('/events')`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`router.replace` persists the route to `AsyncStorage` automatically so the app reopens on `/events`"
          },
          {
            "id": "B",
            "text": "`router.push` only works for dynamic routes like `/events/[id]` and throws on static paths"
          },
          {
            "id": "C",
            "text": "`router.replace` swaps `/signin` out of the stack so Back skips the login screen"
          },
          {
            "id": "D",
            "text": "`router.push` unmounts the root `_layout.tsx` provider and clears authentication state"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "`router.push` кладёт `/events` поверх `/signin` в стеке — кнопка «Назад» вернула бы уже вошедшего пользователя обратно на экран логина. `router.replace` заменяет запись в стеке (аналог `<Navigate replace />` в вебе)."
      },
      {
        "num": 27,
        "part": "C",
        "prompt": "A component calls `useQuery({ queryKey: ['events'], queryFn: fetchEvents })` with **default** TanStack Query options (`staleTime: 0`). The user switches to another screen and returns 5 seconds later. What happens? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "No network request is sent because default `gcTime` keeps cached entries fresh for 5 minutes"
          },
          {
            "id": "B",
            "text": "Cached data is shown immediately while TanStack Query refetches fresh data in the background"
          },
          {
            "id": "C",
            "text": "TanStack Query blocks rendering for 5 seconds and only refetches if `refetch()` is called manually"
          },
          {
            "id": "D",
            "text": "TanStack Query wipes the cache after unmount and shows a blank loading spinner until the new request finishes"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "При дефолтном `staleTime: 0` данные сразу считаются устаревшими (stale), но **остаются в памяти** в течение `gcTime` (5 мин). Поэтому при возвращении экран мгновенно показывает кэш (stale-while-revalidate) и параллельно делает фоновый refetch (Week 10, слайд 15)."
      },
      {
        "num": 28,
        "part": "C",
        "prompt": "In TanStack Query v5, which boolean property returned by `useQuery()` is `true` specifically when the query has **no cached data yet** and is loading for the first time? *(Term · 3 pts)*",
        "code": "const { data, ________, isError } = useQuery({ queryKey: ['events'], queryFn: fetchEvents });",
        "options": [
          {
            "id": "A",
            "text": "isPending"
          },
          {
            "id": "B",
            "text": "isRefetching"
          },
          {
            "id": "C",
            "text": "isStale"
          },
          {
            "id": "D",
            "text": "isPlaceholderData"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Из Week 4 (слайд 16) и Week 10: `isPending` равно `true`, пока данных ещё нет (начальная загрузка). `isRefetching` — повторный запрос при уже имеющемся кэше, `isStale` — данные устарели."
      },
      {
        "num": 29,
        "part": "C",
        "prompt": "A detail screen first fetches `event` via `useQuery`, and then needs a second `useQuery` to load the organizer using `event.organizerId`. How do you wait until `event` exists without breaking React's Rules of Hooks? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Call the second `useQuery(...)` unconditionally at the top level with `enabled: Boolean(event)`"
          },
          {
            "id": "B",
            "text": "Invoke the second `useQuery(...)` inside the first query's `queryFn` callback right after `response.json()`"
          },
          {
            "id": "C",
            "text": "Place the second `useQuery(...)` inside `if (event) { ... }` right below the first hook"
          },
          {
            "id": "D",
            "text": "Pass `staleTime: Infinity` to the second `useQuery` so it pauses automatically until `event` is non-null"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Вызывать хуки внутри `if` или внутри обычных коллбэков запрещено Rules of Hooks! В TanStack Query для зависимых запросов (dependent queries) хук вызывается на верхнем уровне с опцией `enabled: Boolean(event)`."
      },
      {
        "num": 30,
        "part": "C",
        "prompt": "A client sends `POST /api/events` with valid JSON and the server successfully inserts a brand-new event record into the database. Which HTTP status code specifically indicates that a **new resource was created**? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "201"
          },
          {
            "id": "B",
            "text": "200"
          },
          {
            "id": "C",
            "text": "202"
          },
          {
            "id": "D",
            "text": "204"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "В семействе `2xx`: `200 OK` (общий успех), **`201 Created`** (ресурс успешно создан после `POST`), `202 Accepted` (принято в асинхронную очередь), `204 No Content` (успех без тела ответа)."
      },
      {
        "num": 31,
        "part": "C",
        "prompt": "Which of the following statements about **HTTP, `fetch`, and TanStack Query** (Weeks 10–12) are true? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`fetch()` rejects its Promise on offline/DNS network failures even before you inspect `response.ok`"
          },
          {
            "id": "B",
            "text": "Setting `gcTime: 0` stops `useQuery` from caching or returning `data` while the component is still mounted"
          },
          {
            "id": "C",
            "text": "HTTP `503 Service Unavailable` belongs to the `5xx` server-error family"
          },
          {
            "id": "D",
            "text": "An HTTP `304 Not Modified` response includes the full refreshed JSON payload in its response body"
          },
          {
            "id": "E",
            "text": "Calling `queryClient.invalidateQueries({ queryKey: ['events'] })` marks matching cache entries stale and refetches active ones"
          }
        ],
        "correct": [
          "A",
          "C",
          "E"
        ],
        "choose": 3,
        "explanation": "Верны утверждения про `invalidateQueries`, `503` и сетевой реджект `fetch`. Ложные: `gcTime` начинает отсчёт только **после** размонтирования последнего подписчика (пока экран смонтирован, кэш жив), а `304 Not Modified` приходит с пустым телом (браузер берёт свою кэшированную копию)."
      },
      {
        "num": 32,
        "part": "C",
        "prompt": "Which browser Web Storage object stores string key-value pairs only for the lifetime of a **single browser tab** (cleared when that tab closes, unlike `localStorage`)? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "sessionStorage"
          },
          {
            "id": "B",
            "text": "AsyncStorage"
          },
          {
            "id": "C",
            "text": "IndexedDB"
          },
          {
            "id": "D",
            "text": "localStorage"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "`sessionStorage` хранит пары ключ-значение в пределах одной вкладки (переживает `F5`, но очищается при закрытии вкладки), тогда как `localStorage` сохраняется между сессиями браузера (Week 11)."
      },
      {
        "num": 33,
        "part": "C",
        "prompt": "A user rapidly clicks Event 1 then Event 2, triggering two raw `fetch` calls inside `useEffect([eventId])`. Event 1's slow response arrives *after* Event 2's response and overwrites the screen with Event 1. How do you prevent this race condition? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Add `data` into the `useEffect` dependency array (`[eventId, data]`) so stale responses trigger a fresh re-render"
          },
          {
            "id": "B",
            "text": "Replace `setEvent(data)` with `setEvent(prev => data)` so React discards responses from older renders automatically"
          },
          {
            "id": "C",
            "text": "Move the `fetch` call out of `useEffect` into an `async` component function so React awaits them in order"
          },
          {
            "id": "D",
            "text": "Abort the previous request with `AbortController` (or check a `cancelled` boolean) in the `useEffect` cleanup"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Классический race condition из `react.dev` («Fetching data with Effects»): при смене `eventId` сначала запускается cleanup предыдущего эффекта, где нужно вызвать `controller.abort()` или выставить `cancelled = true` (игнорируя запоздалый ответ) — либо использовать TanStack Query, который решает это автоматически!"
      },
      {
        "num": 34,
        "part": "C",
        "prompt": "A student uses Firebase/Supabase and ships the project's public client API key in the Expo bundle. Why is this safe **only** when server-side Security Rules / Row Level Security (RLS) are enforced? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Because Firebase encrypts `EXPO_PUBLIC_` keys inside `app.json` once RLS is enabled in the dashboard"
          },
          {
            "id": "B",
            "text": "Because RLS automatically strips the public API key out of the production bundle during `npx expo export`"
          },
          {
            "id": "C",
            "text": "Because the client key only identifies the project — server rules enforce who may read or write each record"
          },
          {
            "id": "D",
            "text": "Because client API keys expire every 15 minutes like access tokens unless RLS extends their lifetime"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Публичный client/anon ключ Firebase или Supabase лишь указывает, к какому проекту подключаться — его видит любой пользователь. Реальная защита данных держится исключительно на серверных Security Rules / RLS (Weeks 11–13)."
      },
      {
        "num": 35,
        "part": "D",
        "prompt": "An authentication cookie is configured with `HttpOnly; SameSite=Lax`, but **omits** the `Secure` attribute. What vulnerability remains? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Cross-site `<form>` submissions from another domain can still read the cookie via `document.cookie`"
          },
          {
            "id": "B",
            "text": "The browser can send the cookie over plain `http://`, exposing it to network sniffing"
          },
          {
            "id": "C",
            "text": "The server cannot verify the cookie's cryptographic signature because `Secure` enables HMAC signing"
          },
          {
            "id": "D",
            "text": "Inline XSS scripts on the same origin can bypass `HttpOnly` whenever `Secure` is not set"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Флаг `Secure` гарантирует отправку cookie **только по шифрованному HTTPS** (Week 13). Без него при случайном переходе или запросе по `http://` токен улетит по сети открытым текстом."
      },
      {
        "num": 36,
        "part": "D",
        "prompt": "In a standard three-part JWT (`header.________.signature`), which segment contains the Base64URL-encoded user claims such as `sub`, `role`, and `exp`? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "signature"
          },
          {
            "id": "B",
            "text": "header"
          },
          {
            "id": "C",
            "text": "salt"
          },
          {
            "id": "D",
            "text": "payload"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "JWT состоит из `header.payload.signature` (Week 13): `header` задаёт тип и алгоритм (`alg`), **`payload`** хранит claims пользователя (`sub`, `role`, `exp`) в Base64URL, а `signature` подтверждает подлинность."
      },
      {
        "num": 37,
        "part": "D",
        "prompt": "A backend developer configures `Access-Control-Allow-Origin: https://myapp.github.io` and skips checking JWTs on `DELETE /api/posts/5`, assuming CORS blocks outsiders. Why is this a critical security flaw? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Browsers skip CORS checks whenever the server returns `204 No Content` instead of `200 OK`"
          },
          {
            "id": "B",
            "text": "CORS is enforced only by browsers; anyone can call the endpoint directly with `curl` or a script"
          },
          {
            "id": "C",
            "text": "CORS headers only apply to `GET` requests and are ignored by browsers on `DELETE` requests"
          },
          {
            "id": "D",
            "text": "GitHub Pages automatically overrides `Access-Control-Allow-Origin` to `*` on every cross-origin fetch"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "CORS — это ограничение на стороне браузера (Week 11 & 13), а не серверная авторизация! Любой скрипт, `curl` или Postman игнорирует CORS и спокойно выполнит `DELETE /api/posts/5`, если сервер не проверяет токен и права."
      },
      {
        "num": 38,
        "part": "D",
        "prompt": "On a modern **120 Hz (120 fps)** mobile display, what is the maximum whole number of **milliseconds** available to render one frame without dropping frames (rounded down)? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "8"
          },
          {
            "id": "B",
            "text": "12"
          },
          {
            "id": "C",
            "text": "16"
          },
          {
            "id": "D",
            "text": "33"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "`1000 мс ÷ 120 кадров = 8.33... мс` → округляем вниз до **`8`** мс (`16` — 60 fps, `33` — 30 fps) (Week 14)."
      },
      {
        "num": 39,
        "part": "D",
        "prompt": "Which of the following statements about **React and web performance** (Week 14) are true? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Reserving explicit `width`/`height` or `aspect-ratio` on images reduces Cumulative Layout Shift (CLS)"
          },
          {
            "id": "B",
            "text": "Wrapping a component in `React.memo` prevents it from re-rendering even when its own internal `useState` changes"
          },
          {
            "id": "C",
            "text": "Values cached by `useMemo` persist across component unmounts and route changes like TanStack Query's cache"
          },
          {
            "id": "D",
            "text": "`useCallback` preserves a callback's reference across renders so a `React.memo` child can skip re-rendering"
          },
          {
            "id": "E",
            "text": "Disabling gzip/Brotli compression on static JS bundles improves LCP by avoiding browser decompression work"
          }
        ],
        "correct": [
          "A",
          "D"
        ],
        "choose": 2,
        "explanation": "Верны утверждения про `useCallback` и явные размеры изображений для CLS (`react.dev` & Week 14). Ложные: `React.memo` проверяет только входящие props (свой `useState` и Context всё равно перерисуют компонент), кэш `useMemo` сбрасывается при размонтировании, а сжатие gzip/Brotli ускоряет загрузку и улучшает LCP."
      },
      {
        "num": 40,
        "part": "D",
        "prompt": "A search input fetches `/api/events?q=...` as the user types `\"hackathon\"`. What does **debouncing** the search by `300ms` accomplish? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "It delays updating the controlled `<input>` value on screen for 300ms so React skips intermediate renders"
          },
          {
            "id": "B",
            "text": "It caches every keystroke's HTTP response inside `localStorage` for 300ms before calling `fetch`"
          },
          {
            "id": "C",
            "text": "It sends the first letter immediately, then sends at most one request every 300ms while typing continues"
          },
          {
            "id": "D",
            "text": "It waits until 300ms pass with no new keystrokes before sending one request"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "**Debounce** откладывает вызов запроса, пока пользователь не сделает паузу на `300ms` (сокращая 9 лишних запросов до 1). Отправка не чаще раза в интервал — это **throttling**, а поле ввода при этом должно оставаться отзывчивым мгновенно (Week 14)."
      }
    ]
  },
  {
    "id": "iwamad-v7",
    "tag": "IWaMAD · Web & Mobile",
    "title": "IWaMAD — Variant 7",
    "subtitle": "Full Final Exam Simulation (Weeks 1–14 · 40 Qs · 100 pts)",
    "durationMinutes": 50,
    "builtin": false,
    "caseInfo": null,
    "questions": [
      {
        "num": 1,
        "part": "A",
        "prompt": "In an email app, swiping left on a message permanently deletes it on the Inbox screen, but archives it on the Search screen. Which Week 1 interactivity principle does this break? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Responsiveness & Feedback"
          },
          {
            "id": "B",
            "text": "User Control & Freedom"
          },
          {
            "id": "C",
            "text": "Accessibility"
          },
          {
            "id": "D",
            "text": "Predictability & Consistency"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Прямой пример из Week 1 (слайд 25): «The same gesture should produce the same result everywhere in the app. Swipe-to-delete on one screen shouldn't mean swipe-to-archive on another» — это принцип **Predictability & Consistency**."
      },
      {
        "num": 2,
        "part": "A",
        "prompt": "A card uses `box-sizing: border-box` with `width: 360px`, `padding: 16px 24px` (vertical `16px`, horizontal `24px`), and `border: 4px solid` on all sides. What is the inner **content width**, in pixels? *(Number · 3 pts)*",
        "code": ".card {\n  box-sizing: border-box;\n  width: 360px;\n  padding: 16px 24px;\n  border: 4px solid #d1d5db;\n}",
        "options": [
          {
            "id": "A",
            "text": "332"
          },
          {
            "id": "B",
            "text": "304"
          },
          {
            "id": "C",
            "text": "416"
          },
          {
            "id": "D",
            "text": "320"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "При `border-box` общая ширина `360px` включает горизонтальный padding (`24×2 = 48px`) и левую+правую границы (`4×2 = 8px`). Ширина контента = `360 − 48 − 8 = 304`. Ловушки: `320` (вычли `16×2` вместо `24×2`), `332` (вычли с одной стороны), `416` (прибавили как `content-box`)."
      },
      {
        "num": 3,
        "part": "A",
        "prompt": "In CSS Flexbox (Week 2), which container property aligns flex items along the **cross axis** (perpendicular to `flex-direction`)? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "flex-wrap"
          },
          {
            "id": "B",
            "text": "flex-direction"
          },
          {
            "id": "C",
            "text": "align-items"
          },
          {
            "id": "D",
            "text": "justify-content"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Из Week 2 (слайд 8): `justify-content` управляет главной осью (main axis), а **`align-items`** выравнивает элементы вдоль поперечной оси (cross axis)."
      },
      {
        "num": 4,
        "part": "A",
        "prompt": "A teammate writes `function PostCard({ post }: { post: any })` to silence a TypeScript warning. Why did Week 3 forbid using `any` anywhere in the codebase? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Using `any` forces TypeScript to insert runtime `typeof` checks around every prop access, slowing renders"
          },
          {
            "id": "B",
            "text": "Vite strips functions containing `any` annotations out of the production bundle during tree-shaking"
          },
          {
            "id": "C",
            "text": "`any` disables type checks on `post`, letting typos and wrong prop types pass build and crash at runtime"
          },
          {
            "id": "D",
            "text": "React prevents components typed with `any` props from reading shared values via `useContext`"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Смысл TypeScript-контракта на props (Week 3, слайд 11 и Practice 3: «No any, anywhere»): `any` отключает компиляторные проверки — пропущенные пропы, неверные типы и опечатки в полях (`post.titel`) перестают ловиться до запуска в браузере."
      },
      {
        "num": 5,
        "part": "A",
        "prompt": "Consider the effect below. When `roomId` changes from `\"general\"` to `\"react\"`, in what exact order does React run the cleanup and effect functions? *(Single choice · 2 pts)*",
        "code": "useEffect(() => {\n  const conn = connect(roomId);\n  return () => conn.disconnect();\n}, [roomId]);",
        "options": [
          {
            "id": "A",
            "text": "Commits the `\"react\"` render, runs `disconnect()` for `\"general\"`, then runs `connect(\"react\")`"
          },
          {
            "id": "B",
            "text": "Runs `disconnect()` synchronously before calling the component function, then paints `\"react\"` without re-connecting"
          },
          {
            "id": "C",
            "text": "Skips cleanup on prop changes and keeps both `\"general\"` and `\"react\"` connections open until route navigation"
          },
          {
            "id": "D",
            "text": "Runs `connect(\"react\")` first, then calls `disconnect()` for `\"general\"` only after the component completely unmounts"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Жизненный цикл `useEffect` (`react.dev` — Synchronizing with Effects): при смене зависимости React сначала коммитит новый рендер, затем запускает **cleanup предыдущего эффекта** (со старым `roomId = \"general\"`), и только потом запускает новый эффект (`\"react\"`)."
      },
      {
        "num": 6,
        "part": "A",
        "prompt": "A CSS Grid container has `box-sizing: border-box`, `width: 780px`, `padding: 0 30px` (left and right), `gap: 30px`, and `grid-template-columns: 120px 1fr 2fr`. How wide is the **third column** (`2fr`), in pixels? *(Number · 3 pts)*",
        "code": ".grid {\n  display: grid;\n  box-sizing: border-box;\n  width: 780px;\n  padding: 0 30px;\n  gap: 30px;\n  grid-template-columns: 120px 1fr 2fr;\n}",
        "options": [
          {
            "id": "A",
            "text": "340"
          },
          {
            "id": "B",
            "text": "360"
          },
          {
            "id": "C",
            "text": "400"
          },
          {
            "id": "D",
            "text": "180"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Внутренняя ширина без padding: `780 − 30×2 = 720px`. Между 3 колонками 2 промежутка `gap`: `720 − 30×2 = 660px`. Вычитаем фиксированную 1-ю колонку (`120px`) → на `1fr + 2fr = 3fr` остаётся `540px`. Значит `1fr = 180px`, а третья колонка (`2fr`) = **`360`**. Ловушки: `180` (`1fr`), `400` (забыли padding или gap), `340` (вычли 3 gap вместо 2)."
      },
      {
        "num": 7,
        "part": "A",
        "prompt": "In Figma (Week 5), a component's named states or options (such as `Primary` vs `Secondary` button styles that map to React props like `variant=\"primary\"`) are called ________. *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Frames"
          },
          {
            "id": "B",
            "text": "Auto layout"
          },
          {
            "id": "C",
            "text": "Variables"
          },
          {
            "id": "D",
            "text": "Variants"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Таблица из Week 5 (слайд 11): Figma **Variants / properties** (`Primary` / `Secondary`, текстовая метка) соответствуют React **props** (`variant=\"primary\"`). Variables соответствуют CSS custom properties."
      },
      {
        "num": 8,
        "part": "A",
        "prompt": "In the React Router nested route setup below, which URL renders `<Overview />` inside `<DashboardLayout />`'s `<Outlet />`? *(Single choice · 2 pts)*",
        "code": "<Route path=\"dashboard\" element={<DashboardLayout />}>\n  <Route index element={<Overview />} />\n  <Route path=\"stats\" element={<Stats />} />\n</Route>",
        "options": [
          {
            "id": "A",
            "text": "Both `/dashboard` and `/dashboard/stats`, because `index` acts as a persistent wrapper above sibling routes"
          },
          {
            "id": "B",
            "text": "`/dashboard`, because an `index` route renders at its parent route's exact URL"
          },
          {
            "id": "C",
            "text": "`/dashboard/index`, because `index` creates a literal path segment named `index`"
          },
          {
            "id": "D",
            "text": "`/`, because `index` routes always bind to the root of `<BrowserRouter>` regardless of nesting"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "В React Router `index`-маршрут рендерится в `<Outlet />` родителя, когда URL точно совпадает с путём родителя — здесь `/dashboard` (не `/dashboard/index` и не `/`) (Week 4, слайды 7–8)."
      },
      {
        "num": 9,
        "part": "A",
        "prompt": "In a React Testing Library test, you want to assert that an error message is **absent** before the user blurs the email field (`expect(...).not.toBeInTheDocument()`). Why must you use `screen.queryByText(...)` instead of `screen.getByText(...)`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`queryByText` waits asynchronously for React state updates to settle, whereas `getByText` inspects stale `jsdom` markup"
          },
          {
            "id": "B",
            "text": "`getByText` returns an array of matching nodes, which cannot be passed into `jest-dom`'s `.toBeInTheDocument()`"
          },
          {
            "id": "C",
            "text": "`getByText` throws immediately when no element matches, failing before `.not.toBeInTheDocument()` runs"
          },
          {
            "id": "D",
            "text": "`getByText` skips elements marked with `aria-describedby` unless `hidden: true` is passed in its options"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "В React Testing Library `getBy*` кидает исключение, если элемент не найден — для проверки отсутствия элемента используют `queryBy*`, который возвращает `null`. Асинхронного ожидания `queryBy*` не делает (для этого есть `findBy*`)."
      },
      {
        "num": 10,
        "part": "A",
        "prompt": "In Week 5's five-stage design progression (`Sketch → Wireframe → ________ → Prototype → Code`), which stage introduces real brand colours and typography before building clickable flows? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Token"
          },
          {
            "id": "B",
            "text": "Spec"
          },
          {
            "id": "C",
            "text": "Mockup"
          },
          {
            "id": "D",
            "text": "Pattern"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Пять этапов из Week 5 (слайд 10): 1) Sketch (бумага, 5 мин), 2) Wireframe (серые блоки), 3) **Mockup** (реальные цвета и типографика), 4) Prototype (кликабельные экраны), 5) Code (реальное приложение)."
      },
      {
        "num": 11,
        "part": "A",
        "prompt": "Which of the following statements about **React state, Context, and effects** (Weeks 4–7 & `react.dev`) are true? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "When only two sibling components share one value, lifting `useState` to their common parent is simpler than Context"
          },
          {
            "id": "B",
            "text": "Placing `<LikesProvider>` inside `<BrowserRouter>` preserves its state across a full browser Refresh (`F5`)"
          },
          {
            "id": "C",
            "text": "`useEffect` callbacks execute synchronously before the browser paints DOM changes onto the screen"
          },
          {
            "id": "D",
            "text": "Calling `setLikes(0)` when `likes` is already `0` always forces React to re-render the entire child subtree"
          },
          {
            "id": "E",
            "text": "In React 19, `<LikesContext value={{ likes, addLike }}>` can render directly as a provider without `.Provider`"
          }
        ],
        "correct": [
          "A",
          "E"
        ],
        "choose": 2,
        "explanation": "Верны утверждения про React 19 `<LikesContext value={...}>` (прямо со слайда 14 Week 4) и lifting state up (Week 7, слайд 12). Ложные: `useEffect` выполняется **после** отрисовки (синхронно до paint работает `useLayoutEffect`), `setLikes(0)` при текущем `0` пропускается через `Object.is`, а `F5` сбрасывает Context."
      },
      {
        "num": 12,
        "part": "A",
        "prompt": "On a blog post card (Week 5 «Spot the Problems»), `\"Posted 3 October 2026\"` is placed far down at the bottom beneath the action buttons, separated from the post title and summary. Which UX principle is most directly broken? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Feedback"
          },
          {
            "id": "B",
            "text": "Where am I?"
          },
          {
            "id": "C",
            "text": "Proximity"
          },
          {
            "id": "D",
            "text": "Recovery"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Принцип **Proximity** (Week 5, слайды 7–8): «Related things sit together — e.g. a post's title, date and tags in one card». Отрывание даты публикации от заголовка и текста поста нарушает близость связанных элементов."
      },
      {
        "num": 13,
        "part": "A",
        "prompt": "A 4-field form (`fullName`, `email`, `password`, `confirmPassword`) displays errors using `touched[field] || submitAttempted ? errors[field] : undefined`. Currently all 4 fields fail validation in `errors`, `submitAttempted` is `false`, and the user has only focused and blurred (`onBlur`) the `email` field. How many error messages are **visible** on screen? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "1"
          },
          {
            "id": "B",
            "text": "0"
          },
          {
            "id": "C",
            "text": "2"
          },
          {
            "id": "D",
            "text": "4"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Правило Week 6 (слайд 15): `submitAttempted` ещё `false`, а `touched` стал `true` только для `email`. Несмотря на то что `validate(values)` уже нашёл 4 ошибки, на экране показывается ровно **`1`** ошибка (у `email`). После нажатия Submit покажутся все 4."
      },
      {
        "num": 14,
        "part": "A",
        "prompt": "A registration form validates every field cleanly with Zod in the browser. Why must the backend server **still** validate incoming registration payloads? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Because Zod's `.min()` and `.email()` rules behave differently in Chrome and Safari JavaScript engines"
          },
          {
            "id": "B",
            "text": "Because `event.preventDefault()` disables client-side validation whenever the user submits with the Enter key"
          },
          {
            "id": "C",
            "text": "Because React strips Zod validation calls out of production builds during `vite build` to reduce bundle size"
          },
          {
            "id": "D",
            "text": "Anyone can bypass browser JS via DevTools or `curl`, and server-only rules (e.g. duplicate email) require the database"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Из Week 6 (слайды 13 и 18): клиентская валидация — для быстрого и дружелюбного UX, а серверная — для безопасности (клиент легко обойти через DevTools/`curl`, плюс только сервер знает, занят ли email в БД)."
      },
      {
        "num": 15,
        "part": "A",
        "prompt": "In **React Hook Form** (Week 6), which `useForm({ mode: '________' })` setting matches the ideal UX timing — showing a field's first error after blur and clearing it immediately on subsequent keystrokes? *(Term · 3 pts)*",
        "code": "const { register, handleSubmit } = useForm({\n  mode: '________',\n});",
        "options": [
          {
            "id": "A",
            "text": "onTouched"
          },
          {
            "id": "B",
            "text": "onBlur"
          },
          {
            "id": "C",
            "text": "onChange"
          },
          {
            "id": "D",
            "text": "onSubmit"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Все 4 режима реальны в React Hook Form! Именно `mode: 'onTouched'` (Week 6, слайд 20) впервые проверяет поле на blur, а затем обновляет статус на каждом изменении, чтобы ошибка исчезла сразу после исправления."
      },
      {
        "num": 16,
        "part": "A",
        "prompt": "In Week 6's `validateRegistration(values)` function, a valid form returns an empty object `{}`. What bug occurs in `handleSubmit` below? *(Single choice · 2 pts)*",
        "code": "const errors = validateRegistration(values);\nif (errors) {\n  return; // abort submit\n}\nsubmitToServer(values);",
        "options": [
          {
            "id": "A",
            "text": "`validateRegistration` returns `undefined` on valid input, causing `if (errors)` to submit invalid forms"
          },
          {
            "id": "B",
            "text": "An empty object `{}` is truthy in JS, so `if (errors)` always aborts and never submits"
          },
          {
            "id": "C",
            "text": "Calling `validateRegistration` inside `handleSubmit` reads stale `values` from the previous render"
          },
          {
            "id": "D",
            "text": "Returning early inside `handleSubmit` skips `event.preventDefault()`, triggering an immediate page reload"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "В JavaScript любой объект, включая пустой `{}`, является **truthy**! Поэтому `if (errors)` сработает всегда и заблокирует отправку даже валидной формы. Правильная проверка из Week 6 (слайд 14): `Object.keys(errors).length === 0`."
      },
      {
        "num": 17,
        "part": "A",
        "prompt": "In Week 7's «Spot the Bug», what problem is hidden in `{events.map((e) => <EventCard event={e} />)}`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Passing an entire object `event={e}` as a prop causes TypeScript to reject `EventCard` unless fields are spread"
          },
          {
            "id": "B",
            "text": "`.map()` mutates `events` in place unless wrapped in `useMemo`, breaking subsequent renders"
          },
          {
            "id": "C",
            "text": "Arrow functions inside `.map()` must use `{ return ... }` braces or JSX renders nothing"
          },
          {
            "id": "D",
            "text": "Missing a stable `key={e.id}` prop triggers a React warning and risks mismatching state when the list changes"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Баг A со слайда 14 Week 7: отсутствует `key={e.id}`. В консоли появится предупреждение React, а при фильтрации/сортировке списка внутреннее состояние карточек может перепутаться."
      },
      {
        "num": 18,
        "part": "A",
        "prompt": "In Week 4's `vite.config.ts` testing block, which Vitest option loads `'./src/setupTests.ts'` (importing `@testing-library/jest-dom/vitest`) automatically before every test file runs? *(Term · 3 pts)*",
        "code": "test: {\n  environment: 'jsdom',\n  globals: true,\n  ________: './src/setupTests.ts',\n}",
        "options": [
          {
            "id": "A",
            "text": "globalSetup"
          },
          {
            "id": "B",
            "text": "include"
          },
          {
            "id": "C",
            "text": "preload"
          },
          {
            "id": "D",
            "text": "setupFiles"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Прямо из методички Week 4 (Part 2 Step 2): `setupFiles: './src/setupTests.ts'` запускает файл настройки в среде каждого теста (подключая матчеры `jest-dom`). `globalSetup` выполняется один раз в Node-процессе вне jsdom-окружения тестов."
      },
      {
        "num": 19,
        "part": "A",
        "prompt": "Your repository has `1` component test in `LikeButton.test.tsx`, `8` tests in `validateRegistration.test.ts`, `6` pure tests in `validateSignup.test.ts`, and `1` page test in `EventsPage.test.tsx`. If `2` tests in `validateSignup.test.ts` fail and all others pass, how many tests does `npm test` report as **passed**? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "16"
          },
          {
            "id": "B",
            "text": "14"
          },
          {
            "id": "C",
            "text": "12"
          },
          {
            "id": "D",
            "text": "15"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Всего тестов: `1 + 8 + 6 + 1 = 16`. Упали 2 теста → прошли `16 − 2 = 14` тестов (Vitest запускает остальные тесты файла даже при падении 2 кейсов)."
      },
      {
        "num": 20,
        "part": "A",
        "prompt": "Why does `react.dev` emphasize keeping React component functions **pure** during render (no mutating external variables or firing side effects in the component body)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "React may call components more than once (e.g. twice in Strict Mode), so render-time mutations produce bugs and duplicate effects"
          },
          {
            "id": "B",
            "text": "Vite moves pure component functions into a separate Web Worker automatically during `npm run build`"
          },
          {
            "id": "C",
            "text": "TypeScript forbids referencing module-level variables inside `.tsx` files whenever `strict: true` is enabled"
          },
          {
            "id": "D",
            "text": "Impure components cannot receive read-only props from a parent `<Layout />` or `<Outlet />`"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Принцип «Keeping Components Pure» из `react.dev`: рендер должен быть чистой функцией от props и state (одинаковые входы → одинаковый JSX). React в Strict Mode специально вызывает рендер дважды, чтобы быстро выявлять побочные эффекты и мутации во время рендера."
      },
      {
        "num": 21,
        "part": "B",
        "prompt": "A game-like mobile app requires custom brand animations that look pixel-identical across every Android and iOS device, and the team is comfortable adopting Dart. Which technology from Week 8 is the strongest fit? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Native Kotlin + Swift"
          },
          {
            "id": "B",
            "text": "Responsive Web App (PWA)"
          },
          {
            "id": "C",
            "text": "Flutter"
          },
          {
            "id": "D",
            "text": "React Native with Expo"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Кейс со слайда 11 Week 8 («Which Would You Choose?» #3): **Flutter** (Dart + собственный движок отрисовки пикселей) обеспечивает pixel-identical кастомную графику и анимации на всех платформах."
      },
      {
        "num": 22,
        "part": "B",
        "prompt": "In React Native's New Architecture (Week 8), which C++ interface replaces the legacy asynchronous JSON bridge so JavaScript can invoke native code directly? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "DOM"
          },
          {
            "id": "B",
            "text": "JSI"
          },
          {
            "id": "C",
            "text": "JNI"
          },
          {
            "id": "D",
            "text": "IPC"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Из Week 8 (слайд 9): **JSI** (JavaScript Interface) позволяет JS (Hermes) вызывать нативный код напрямую и синхронно, заменив старый асинхронный JSON-мост."
      },
      {
        "num": 23,
        "part": "B",
        "prompt": "In **Expo Router**, what is the effect of naming a folder in parentheses like `app/(tabs)/events.tsx`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "It protects every route inside the folder automatically behind an authentication guard"
          },
          {
            "id": "B",
            "text": "It marks `events.tsx` as a dynamic catch-all route equivalent to `[...events].tsx`"
          },
          {
            "id": "C",
            "text": "It hides `events.tsx` from web exports (`react-native-web`) so the screen runs on native phones only"
          },
          {
            "id": "D",
            "text": "It groups routes under a shared layout without adding `(tabs)` to the URL path"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Папка в скобках `(tabs)` в Expo Router — это **route group**: экраны внутри делят общий `app/(tabs)/_layout.tsx` (например `<Tabs />`), но сам сегмент `(tabs)` не попадает в URL (`/events`, а не `/(tabs)/events`)."
      },
      {
        "num": 24,
        "part": "B",
        "prompt": "Which of the following statements about **Expo and React Native** (Weeks 8–9) are true? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`useWindowDimensions()` updates dynamically when the user rotates a phone or resizes a tablet window"
          },
          {
            "id": "B",
            "text": "Expo's dev server provides Fast Refresh, updating edited screens on a phone within about a second"
          },
          {
            "id": "C",
            "text": "`<Pressable>` accepts `style={({ pressed }) => ...}` to style live visual feedback while touched"
          },
          {
            "id": "D",
            "text": "Scaffolding a project with `npx create-expo-app` requires a Mac even if you only run it in Expo Go on Android"
          },
          {
            "id": "E",
            "text": "Pressing `a` inside the Expo CLI terminal opens the iOS Simulator on macOS"
          }
        ],
        "correct": [
          "A",
          "B",
          "C"
        ],
        "choose": 3,
        "explanation": "Верны утверждения про Fast Refresh, `<Pressable style={({ pressed }) => ...}>` и `useWindowDimensions()` (Weeks 8–9). Ложные: `npx create-expo-app` + Expo Go работают на любой ОС (Win/Mac/Linux), а клавиша `a` открывает **Android** Emulator (для iOS Simulator используется `i`)."
      },
      {
        "num": 25,
        "part": "B",
        "prompt": "A phone screen is `844` points tall. `SafeAreaView` reserves `47` points at the top (notch/status bar) and `34` points at the bottom (home indicator). Inside the safe area sits a fixed top header (`height: 55`) and a `<FlatList style={{ flex: 1 }} />` with no padding or gap. What height (in points) remains for the `<FlatList>`? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "789"
          },
          {
            "id": "B",
            "text": "763"
          },
          {
            "id": "C",
            "text": "742"
          },
          {
            "id": "D",
            "text": "708"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Вычитаем верхний safe area (`47`), нижний safe area (`34`) и фиксированный хедер (`55`): `844 − 47 − 34 − 55 = 708`. Ловушки: `763` (забыли хедер), `742` (забыли нижний home indicator), `789` (забыли оба safe area)."
      },
      {
        "num": 26,
        "part": "B",
        "prompt": "When rendering `CampusEvent` items whose `id` property is a `number` inside React Native's `<FlatList>`, what must `keyExtractor` return? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "The array `index` parameter (`(_, index) => index`), because `FlatList` requires sequential integer keys"
          },
          {
            "id": "B",
            "text": "A unique `string` such as `(item) => String(item.id)`"
          },
          {
            "id": "C",
            "text": "The raw numeric `item.id`, because `FlatList` rejects string keys on native Android views"
          },
          {
            "id": "D",
            "text": "A `{ key: item.id }` wrapper object matching the shape of `renderItem`"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "В отличие от JSX-пропа `key` (который принимает и числа), сигнатура `keyExtractor` в `<FlatList>` строго требует возвращать **`string`**: `(item) => String(item.id)` (Week 9)."
      },
      {
        "num": 27,
        "part": "C",
        "prompt": "A dashboard fetches live prices via `useQuery` with `staleTime: 30_000`. The user switches to another browser tab for `10` seconds and returns. Why does TanStack Query **not** trigger a background refetch? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "The cached data is still fresh because `10s < 30s`"
          },
          {
            "id": "B",
            "text": "Window-focus refetches only fire when `isError` was `true` on the previous attempt"
          },
          {
            "id": "C",
            "text": "`gcTime` blocks window-focus refetches for 5 minutes after the initial fetch resolves"
          },
          {
            "id": "D",
            "text": "TanStack Query disables `refetchOnWindowFocus` automatically whenever any non-zero `staleTime` is configured"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Фоновые рефетчи (при возврате фокуса окна или повторном монтировании) запускаются только для **устаревших (stale)** данных. Пока `10s < staleTime (30s)`, данные считаются свежими (fresh), и лишний запрос не идёт (Week 10)."
      },
      {
        "num": 28,
        "part": "C",
        "prompt": "After a `useMutation` successfully posts a new event, which `queryClient` method marks cached queries matching `['events']` as stale so active screens refetch updated data automatically? *(Term · 3 pts)*",
        "code": "queryClient.________({ queryKey: ['events'] });",
        "options": [
          {
            "id": "A",
            "text": "setQueryData"
          },
          {
            "id": "B",
            "text": "prefetchQuery"
          },
          {
            "id": "C",
            "text": "removeQueries"
          },
          {
            "id": "D",
            "text": "invalidateQueries"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "Все 4 метода реальны на `QueryClient`! `invalidateQueries({ queryKey: ['events'] })` помечает кэш устаревшим и запускает refetch активных запросов. `setQueryData` пишет в кэш вручную без запроса, `removeQueries` удаляет кэш, `prefetchQuery` подгружает заранее."
      },
      {
        "num": 29,
        "part": "C",
        "prompt": "Suppose an older app version saved truncated JSON `\"[1,2\"` under `SAVED_KEY` in `AsyncStorage`. What happens if startup code runs `JSON.parse(text)` without `try / catch`, and how should you defend against it? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`JSON.parse` silently repairs truncated arrays into `[1, 2]`, so only `null` values require checking"
          },
          {
            "id": "B",
            "text": "`JSON.parse` throws a `SyntaxError` breaking startup; wrap it in `try / catch` and fall back safely to `[]`"
          },
          {
            "id": "C",
            "text": "`JSON.parse` returns `undefined` on malformed input, so `JSON.parse(text) ?? []` prevents any exception"
          },
          {
            "id": "D",
            "text": "`AsyncStorage.getItem` validates JSON automatically and returns `null` whenever stored text is malformed"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "`AsyncStorage` хранит произвольные строки и не проверяет валидность JSON. Битая строка `\"[1,2\"` заставляет `JSON.parse` бросить `SyntaxError` (оператор `?? []` его не поймает!), поэтому чтение из хранилища оборачивают в `try / catch` с безопасным фоллбэком `[]` (Week 11)."
      },
      {
        "num": 30,
        "part": "C",
        "prompt": "An API returns `Cache-Control: max-age=1800` on `/api/holidays/2026.json`. For how many **minutes** may the browser reuse this cached response without revalidating? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "18"
          },
          {
            "id": "B",
            "text": "3"
          },
          {
            "id": "C",
            "text": "180"
          },
          {
            "id": "D",
            "text": "30"
          }
        ],
        "correct": [
          "D"
        ],
        "choose": 1,
        "explanation": "`max-age` в заголовке `Cache-Control` всегда задаётся в секундах: `1800 ÷ 60 = 30` минут (Week 10)."
      },
      {
        "num": 31,
        "part": "C",
        "prompt": "Which of the following statements about **storage, HTTP, and realtime** (Weeks 10–12) are true? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "An open `WebSocket` should be closed inside a `useEffect` cleanup function to avoid orphaned connections"
          },
          {
            "id": "B",
            "text": "Browser `localStorage.getItem()` is asynchronous and returns a Promise just like `AsyncStorage.getItem()`"
          },
          {
            "id": "C",
            "text": "`expo-sqlite` automatically synchronizes local SQLite rows with Firebase Firestore once internet returns"
          },
          {
            "id": "D",
            "text": "`fetch()` rejects its Promise automatically on HTTP `500 Internal Server Error` even without checking `response.ok`"
          },
          {
            "id": "E",
            "text": "`AsyncStorage.removeItem(key)` deletes only that single key without wiping unrelated stored keys"
          }
        ],
        "correct": [
          "A",
          "E"
        ],
        "choose": 2,
        "explanation": "Верны утверждения про `AsyncStorage.removeItem` и закрытие `WebSocket` в cleanup. Ложные: `expo-sqlite` — чисто локальная БД без автосинхронизации с облаком, `fetch()` не реджектит 500, а `localStorage` в браузере полностью **синхронный** (не возвращает Promise)."
      },
      {
        "num": 32,
        "part": "C",
        "prompt": "Which HTTP method is designed for applying a **partial update** (changing only a few fields of an existing resource rather than replacing the whole resource with `PUT`)? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "OPTIONS"
          },
          {
            "id": "B",
            "text": "POST"
          },
          {
            "id": "C",
            "text": "PATCH"
          },
          {
            "id": "D",
            "text": "PUT"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "В REST HTTP (Weeks 10–12): `POST` создаёт ресурс, `PUT` полностью заменяет ресурс, **`PATCH`** частично обновляет отдельные поля, а `OPTIONS` используется для CORS preflight."
      },
      {
        "num": 33,
        "part": "C",
        "prompt": "When a user taps a star icon to save an event, the UI fills the star immediately before `POST /api/bookmarks` finishes, and reverts the star if the server returns an error. What is this pattern called? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Optimistic UI update, which requires a rollback handler if the request fails"
          },
          {
            "id": "B",
            "text": "Pessimistic locking, which blocks duplicate taps until the server returns `201`"
          },
          {
            "id": "C",
            "text": "Stale-while-revalidate caching, which always keeps the UI ahead of `gcTime`"
          },
          {
            "id": "D",
            "text": "Passive pre-fetching, which speculatively writes to `AsyncStorage` without a server call"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "**Optimistic UI update** мгновенно обновляет интерфейс ради ощущения нулевой задержки, но обязан иметь откат (rollback) в `onError`, если сервер отклонил изменение."
      },
      {
        "num": 34,
        "part": "C",
        "prompt": "A web app on `https://student.github.io` sends a `POST` request with `Content-Type: application/json` and `Authorization: Bearer ...` to `https://api.campus.kz`. Why does DevTools show an automatic `OPTIONS` request right before the `POST`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "The `Authorization: Bearer` header forces TLS to negotiate a fresh HTTPS certificate before each `POST`"
          },
          {
            "id": "B",
            "text": "`fetch()` automatically sends `OPTIONS` on every cross-origin request, including plain `GET` requests without headers"
          },
          {
            "id": "C",
            "text": "The browser sends a CORS preflight check to confirm the API permits that origin, method, and headers"
          },
          {
            "id": "D",
            "text": "TanStack Query sends an `OPTIONS` probe first to test whether the API is online before consuming retry attempts"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Кросс-доменный запрос с `Content-Type: application/json` или кастомным заголовком `Authorization` не является «простым», поэтому браузер сначала шлёт **CORS preflight (`OPTIONS`)**, чтобы проверить разрешения сервера (Weeks 11 & 13). Простой `GET` без кастомных заголовков preflight не вызывает."
      },
      {
        "num": 35,
        "part": "D",
        "prompt": "A user taps **Log out** and the app deletes their stateless JWT from `expo-secure-store`. However, an attacker who copied that JWT 2 minutes earlier still sends it in `Authorization: Bearer ...`. What happens on a purely stateless backend? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "The JWT becomes unreadable because `expo-secure-store` rotates the signing key on sign-out"
          },
          {
            "id": "B",
            "text": "The server still accepts the copied JWT until its `exp` expires unless a server-side revocation list is checked"
          },
          {
            "id": "C",
            "text": "Deleting a JWT from `expo-secure-store` sends an OS signal that invalidates the token signature on the server"
          },
          {
            "id": "D",
            "text": "The server automatically returns `403 Forbidden` because each JWT can only be verified from the original device IP"
          }
        ],
        "correct": [
          "B"
        ],
        "choose": 1,
        "explanation": "Главный компромисс stateless JWT (Week 13): удаление токена на клиенте никак не отзывает его на сервере — любой перехваченный JWT остаётся валидным до истечения `exp`, если сервер не ведёт список отзывов (и именно поэтому access-токены делают короткоживущими!)."
      },
      {
        "num": 36,
        "part": "D",
        "prompt": "Which Core Web Vital metric measures how quickly the **largest visible content element** (such as a hero image or primary heading) finishes rendering in the viewport? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "LCP"
          },
          {
            "id": "B",
            "text": "TTFB"
          },
          {
            "id": "C",
            "text": "INP"
          },
          {
            "id": "D",
            "text": "CLS"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Core Web Vitals (Week 14): **`LCP`** (Largest Contentful Paint) — скорость загрузки главного контента, `INP` — отзывчивость на ввод, `CLS` — стабильность макета, `TTFB` — время до первого байта сервера."
      },
      {
        "num": 37,
        "part": "D",
        "prompt": "A parent wraps `<HeavyList items={items} onSelect={handleSelect} />` in `React.memo`, yet `<HeavyList>` still re-renders every time the parent's unrelated `likes` counter increments. What is the most likely cause? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`handleSelect` is recreated as a new function reference on every render, failing shallow prop equality"
          },
          {
            "id": "B",
            "text": "`HeavyList` reads `likes` implicitly from its parent's closure even though `likes` is not passed as a prop"
          },
          {
            "id": "C",
            "text": "`React.memo` ignores array props like `items` and always re-renders whenever a parent calls `useState`"
          },
          {
            "id": "D",
            "text": "`React.memo` only skips re-renders in production builds (`vite build`) and is disabled under `npm run dev`"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Классическая ловушка `React.memo` (`react.dev` & Week 14): если `handleSelect` создаётся заново при каждом рендере родителя (`const handleSelect = (id) => ...`), то `prevProps.onSelect !== nextProps.onSelect`, и `React.memo` перерисовывает ребёнка — здесь помогает `useCallback`."
      },
      {
        "num": 38,
        "part": "D",
        "prompt": "A GitHub Actions workflow has two independent **parallel** jobs — `typecheck` (3 steps: `checkout`, `npm ci`, `tsc --noEmit`) and `unit` (4 steps: `checkout`, `npm ci`, `npm run lint`, `npm test`) — plus a downstream `publish` job (`needs: [typecheck, unit]`, 3 steps). If `typecheck` succeeds completely, while `unit` fails on step 3 (`npm run lint`), how many **total steps** run across the workflow? *(Number · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "7"
          },
          {
            "id": "B",
            "text": "9"
          },
          {
            "id": "C",
            "text": "6"
          },
          {
            "id": "D",
            "text": "3"
          }
        ],
        "correct": [
          "C"
        ],
        "choose": 1,
        "explanation": "Считаем шаги (Week 14): `typecheck` идёт параллельно и завершает все **3** шага; в `unit` проходят `checkout` (1), `npm ci` (2) и падает `npm run lint` (3) → `npm test` пропускается (**3** шага); `publish` зависит от `[typecheck, unit]` и целиком пропускается (**0** шагов). Итого: `3 + 3 + 0 = 6`."
      },
      {
        "num": 39,
        "part": "D",
        "prompt": "Which of the following statements about **security and CI/CD** (Weeks 13–14) are true? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Parameterized SQL queries bind user input strictly as data so it cannot alter SQL command structure"
          },
          {
            "id": "B",
            "text": "Setting `SameSite=Strict` on cookies prevents XSS scripts from reading tokens saved in `localStorage`"
          },
          {
            "id": "C",
            "text": "Running `vitest run` (`npm test`) automatically executes full TypeScript type-checking (`tsc --noEmit`) on every file"
          },
          {
            "id": "D",
            "text": "JavaScript minification shrinks bundle size but does not protect hardcoded secrets from inspection"
          },
          {
            "id": "E",
            "text": "Deleting an accidentally committed `.env` file in a follow-up commit automatically purges it from Git history"
          }
        ],
        "correct": [
          "A",
          "D"
        ],
        "choose": 2,
        "explanation": "Верны утверждения про минификацию и параметризованные SQL-запросы. Ложные: удаление `.env` в новом коммите НЕ стирает его из истории Git; `SameSite` не защищает `localStorage` от XSS; Vitest/Vite транспилирует TS без полной проверки типов — поэтому в CI отдельно запускают `tsc --noEmit`!"
      },
      {
        "num": 40,
        "part": "D",
        "prompt": "You accidentally commit `.env` containing a live database password, push it to GitHub, and immediately push a second commit deleting `.env` and adding it to `.gitignore`. Is that password safe? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "No — the password remains in the earlier Git commit history and must be rotated immediately"
          },
          {
            "id": "B",
            "text": "Yes, as long as `.gitignore` is pushed within a few minutes before GitHub indexes the branch"
          },
          {
            "id": "C",
            "text": "Yes, provided the repository is private and `.env` is no longer present on `HEAD`"
          },
          {
            "id": "D",
            "text": "No, until you run `git rm --cached .env`, which erases the password from all prior commits on GitHub"
          }
        ],
        "correct": [
          "A"
        ],
        "choose": 1,
        "explanation": "Git хранит полную историю коммитов: ни новый коммит с удалением, ни `.gitignore`, ни `git rm --cached` не стирают уже запушенный секрет из прошлых коммитов. Секрет считается скомпрометированным и подлежит немедленной ротации (смене пароля/ключа) (Weeks 1 & 13)."
      }
    ]
  }
]).map(function(q){ q.builtin = true; return q; }));
