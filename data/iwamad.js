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
        "prompt": "Which of the following is the key advantage of a **web-based application** over native and hybrid mobile apps? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Full unrestricted access to every device hardware sensor without browser limits"
          },
          {
            "id": "B",
            "text": "Full offline functionality works automatically with zero extra code"
          },
          {
            "id": "C",
            "text": "Updates reach all users instantly without waiting for App Store or Play Store review"
          },
          {
            "id": "D",
            "text": "It always outperforms native Kotlin and Swift apps in rendering speed"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "Главный плюс веб-приложений (Week 1) — мгновенные обновления по URL без ревью в App Store / Google Play. Доступ к железу и офлайн-режим у веба наоборот ограничены, а максимальную производительность дают нативные приложения."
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
        "correct": ["A"],
        "choose": 1,
        "explanation": "При `content-box` ширина `width` задаёт только контент. Итоговая ширина до границы (border-box) = `240 + 20×2 (padding) + 5×2 (border) = 290`. Ловушки: `265` (прибавили только с одной стороны) и `320` (добавили внешний `margin`). На реальном экзамене это вопрос типа Number — вводи только `290` без `px`."
      },
      {
        "num": 3,
        "part": "A",
        "prompt": "In CSS Flexbox, when `flex-direction` is set to `column`, which axis does `justify-content` control? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "The horizontal axis (the cross axis)"
          },
          {
            "id": "B",
            "text": "The vertical axis (the main axis)"
          },
          {
            "id": "C",
            "text": "Neither axis — `justify-content` only works with `flex-direction: row`"
          },
          {
            "id": "D",
            "text": "Both axes simultaneously"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "`justify-content` всегда выравнивает элементы вдоль главной оси (main axis), а `align-items` — вдоль поперечной (cross axis). При `flex-direction: column` главная ось становится вертикальной."
      },
      {
        "num": 4,
        "part": "A",
        "prompt": "In JSX, which attribute replaces HTML's `class` attribute because `class` is a reserved JavaScript keyword? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "styleClass"
          },
          {
            "id": "B",
            "text": "cssClass"
          },
          {
            "id": "C",
            "text": "htmlClass"
          },
          {
            "id": "D",
            "text": "className"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "В JSX используется `className` вместо `class`, так как `class` — зарезервированное слово JavaScript (Week 3). На реальном экзамене это вопрос типа Term — нужно ввести точно `className`."
      },
      {
        "num": 5,
        "part": "A",
        "prompt": "Why does clicking the button three times in the React component below still display `0` on screen? *(Single choice · 2 pts)*",
        "code": "function Likes() {\n  let count = 0;\n  return <button onClick={() => count++}>♥ {count}</button>;\n}",
        "options": [
          {
            "id": "A",
            "text": "Mutating a plain local variable does not notify React to re-render the component"
          },
          {
            "id": "B",
            "text": "The `onClick` prop only fires once unless wrapped in `useEffect`"
          },
          {
            "id": "C",
            "text": "React freezes all `let` variables inside function components"
          },
          {
            "id": "D",
            "text": "`count++` is illegal syntax inside a JSX event handler"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Переменная `count` в памяти действительно увеличивается, но React ничего об этом не знает и не перерисовывает компонент (Week 3). Чтобы UI обновился, нужен `useState` и вызов setter-функции."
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
        "correct": ["C"],
        "choose": 1,
        "explanation": "Между 3 колонками ровно **2 промежутка** (`gap`): `2 × 20 = 40px`. Оставшееся место `940 − 40 = 900px` делится на 3 равные доли (`1fr`): `900 ÷ 3 = 300`. Частая ловушка — вычесть 3 gap вместо 2 (`293`) или забыть про gap (`313`). В реальном экзамене (Number) вводи `300`."
      },
      {
        "num": 7,
        "part": "A",
        "prompt": "In Vite, what does **Hot Module Replacement (HMR)** do during development? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Replaces outdated npm packages in `package.json` automatically"
          },
          {
            "id": "B",
            "text": "Automatically deploys every saved file to GitHub Pages"
          },
          {
            "id": "C",
            "text": "Minifies and bundles all assets into `docs/` on every keystroke"
          },
          {
            "id": "D",
            "text": "Updates changed modules in the browser almost instantly without a full page reload"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "HMR (Hot Module Replacement) в Vite (Week 2) обновляет изменённый модуль прямо в работающем браузере без полной перезагрузки страницы, сохраняя состояние приложения."
      },
      {
        "num": 8,
        "part": "A",
        "prompt": "Which of the following are true differences between **JSX** and plain **HTML**? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Every tag, including void tags like `<img />` and `<input />`, must be explicitly closed"
          },
          {
            "id": "B",
            "text": "A component must return a single parent element (or wrap siblings in a fragment `<>...</>`)"
          },
          {
            "id": "C",
            "text": "Event handler props use camelCase (e.g. `onClick={handleClick}`) and receive a function reference"
          },
          {
            "id": "D",
            "text": "Component names in JSX must start with a lowercase letter so React recognizes them"
          },
          {
            "id": "E",
            "text": "JSX supports full `for` and `if` statements directly inside curly braces `{ }`"
          }
        ],
        "correct": ["A", "B", "C"],
        "choose": 3,
        "explanation": "В JSX (Week 3) нужно: один корневой элемент/фрагмент, закрытие всех тегов и camelCase-события (`onClick`). Ложные варианты: внутри `{ }` допускаются только выражения (expressions), а не инструкции `if`/`for`; имена React-компонентов обязаны начинаться с **заглавной** буквы."
      },
      {
        "num": 9,
        "part": "A",
        "prompt": "Why does React recommend using a stable item ID (like `skill.id`) instead of the array index as the `key` prop in `.map()`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Using the array index causes a TypeScript compilation error"
          },
          {
            "id": "B",
            "text": "Array indices are numbers and React only accepts string values for `key`"
          },
          {
            "id": "C",
            "text": "React refuses to render lists longer than 10 items when index keys are used"
          },
          {
            "id": "D",
            "text": "When items are inserted, deleted, or reordered, array indices shift and React can mismatch component state"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "`key` — это «бейдж» элемента для React (Week 3). Если список фильтруется, сортируется или из него удаляют элементы, индексы сдвигаются, и React может привязать локальное состояние к неверному элементу. Числа в `key` разрешены, но индекс нестабилен."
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
            "text": "useEffect"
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
        "correct": ["A"],
        "choose": 1,
        "explanation": "`useState` возвращает текущее значение состояния и setter-функцию для его обновления и перерисовки компонента (Week 3). На экзамене (Term) нужно ввести `useState`."
      },
      {
        "num": 11,
        "part": "A",
        "prompt": "In a React Router single-page app, what happens if you use `<a href=\"/skills\">` instead of `<NavLink to=\"/skills\">` for an internal page? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "React automatically converts `<a href>` into `<NavLink>` during `npm run build`"
          },
          {
            "id": "B",
            "text": "The link navigates smoothly in place, but CSS styles are not loaded"
          },
          {
            "id": "C",
            "text": "The route fails to open because React Router blocks all `<a>` tags"
          },
          {
            "id": "D",
            "text": "The browser requests a fresh HTML document from the server, triggering a full reload and wiping in-memory React state"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "Обычный `<a href>` заставляет браузер делать полную перезагрузку страницы — всё состояние в памяти (Context, `useState`) теряется (Week 4). `<a href>` оставляют только для внешних сайтов и `mailto:`."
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
            "text": "Switch"
          },
          {
            "id": "D",
            "text": "Navigate"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "`<Outlet />` — это слот внутри общего `<Layout />`, куда React Router подставляет текущую дочернюю страницу, не перерисовывая Header и Footer (Week 4). На экзамене (Term): `Outlet`."
      },
      {
        "num": 13,
        "part": "A",
        "prompt": "In the React Testing Library + Vitest setup from Week 4, what is the role of `jsdom`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "It compiles TypeScript into JavaScript before tests execute"
          },
          {
            "id": "B",
            "text": "It simulates a browser DOM environment in Node.js so components can render without launching a real browser"
          },
          {
            "id": "C",
            "text": "It is the test runner that discovers `*.test.tsx` files and prints passed/failed summaries"
          },
          {
            "id": "D",
            "text": "It provides custom matchers like `.toHaveTextContent()`"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Распределение ролей (Week 4): **Vitest** запускает тесты, **React Testing Library** рендерит и ищет элементы, **jest-dom** добавляет матчеры вроде `toHaveTextContent`, а **jsdom** имитирует браузерный DOM внутри Node.js."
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
        "correct": ["D"],
        "choose": 1,
        "explanation": "По WCAG 2.2 Level AA (Week 5): для обычного текста нужно `4.5 : 1`, а для крупного текста и границ элементов управления — **`3 : 1`**. Ловушка — перепутать с `4.5` (body text) или `7` (уровень AAA). На экзамене (Number): `3`."
      },
      {
        "num": 15,
        "part": "A",
        "prompt": "Why are **wireframes** intentionally drawn in greyscale boxes rather than final brand colours? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Because grey boxes automatically pass WCAG 2.2 contrast checks"
          },
          {
            "id": "B",
            "text": "Because browsers render greyscale prototypes faster than mockups"
          },
          {
            "id": "C",
            "text": "So feedback stays focused on layout, hierarchy, and user flow instead of debating colour preferences"
          },
          {
            "id": "D",
            "text": "Because Figma's free plan does not support coloured frames"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "Вайрфреймы (Week 5) делают серыми специально: так команда обсуждает структуру, компоновку и сценарии, не отвлекаясь на споры о цветах и шрифтах."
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
            "text": "device-width"
          },
          {
            "id": "D",
            "text": "screen-width"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "При mobile-first базовый CSS пишется для узкого экрана телефона, а для более широких экранов добавляются правила через `@media (min-width: ...)` (Week 5). `max-width` — это desktop-first подход. На экзамене (Term): `min-width`."
      },
      {
        "num": 17,
        "part": "A",
        "prompt": "What happens when a user clicks inside the React input below and tries to type? *(Single choice · 2 pts)*",
        "code": "<input value=\"Aliya\" />",
        "options": [
          {
            "id": "A",
            "text": "React crashes with a runtime TypeError on mount"
          },
          {
            "id": "B",
            "text": "The user can freely edit \"Aliya\" because React treats it the same as `defaultValue`"
          },
          {
            "id": "C",
            "text": "Typing replaces \"Aliya\" with an empty string on the first keystroke"
          },
          {
            "id": "D",
            "text": "The displayed text stays locked as \"Aliya\" because `value` is hardcoded with no `onChange` handler"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "Если передать проп `value` без `onChange` (Week 6, слайд «What Happens Next?»), поле становится контролируемым с жёстко зафиксированным значением — пользователь не сможет изменить текст. Для начального значения неконтролируемого поля нужен `defaultValue`."
      },
      {
        "num": 18,
        "part": "A",
        "prompt": "In a React form with controlled fields `fullName` and `email`, what bug exists in the `handleChange` function below? *(Single choice · 2 pts)*",
        "code": "function handleChange(e: React.ChangeEvent<HTMLInputElement>) {\n  setValues({ [e.target.name]: e.target.value });\n}",
        "options": [
          {
            "id": "A",
            "text": "Calling `setValues` inside `handleChange` causes an infinite render loop"
          },
          {
            "id": "B",
            "text": "It overwrites the whole `values` object without spreading `...values`, wiping out every other field"
          },
          {
            "id": "C",
            "text": "`e.target.value` always returns `undefined` on text inputs"
          },
          {
            "id": "D",
            "text": "Computed property syntax `[e.target.name]` is invalid in TypeScript"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Без копирования предыдущих полей (`{ ...values, [e.target.name]: e.target.value }`) ввод одной буквы в `email` сотрёт `fullName` (Week 6, слайд 11)."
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
        "correct": ["D"],
        "choose": 1,
        "explanation": "Считаем длину каждой строки: `\"pass123\"` (7 — fail), `\"12345678\"` (8 — pass), `\"qwerty\"` (6 — fail), `\"almaty26\"` (8 — pass, граничный случай из Week 6!), `\"a1b2c3d4e\"` (9 — pass). Итого проходят **3** строки. На экзамене (Number): `3`."
      },
      {
        "num": 20,
        "part": "A",
        "prompt": "In `EventDetailsPage`, `events` has numeric `id` fields (`1, 2, 3`). Why does the lookup below always return `undefined`? *(Single choice · 2 pts)*",
        "code": "const { eventId } = useParams();\nconst event = events.find((e) => e.id === eventId);",
        "options": [
          {
            "id": "A",
            "text": "`events.find()` only works on arrays of strings, not objects"
          },
          {
            "id": "B",
            "text": "`useParams()` always returns URL parameters as strings (e.g. `\"2\"`), so strict `===` against numeric `e.id` is always `false`"
          },
          {
            "id": "C",
            "text": "`useParams()` returns `null` unless wrapped in `useEffect`"
          },
          {
            "id": "D",
            "text": "Strict equality `===` cannot be used inside arrow functions"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Параметры URL из `useParams()` всегда приходят как строки (`\"2\"`), а `e.id` — число (`2`). При строгом сравнении `2 === \"2\"` всегда `false`; нужно преобразовать `Number(eventId)` (Week 7)."
      },
      {
        "num": 21,
        "part": "B",
        "prompt": "How does **Flutter** differ fundamentally from **React Native** in how UI is drawn on screen? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Flutter only runs on Android while React Native only runs on iOS"
          },
          {
            "id": "B",
            "text": "Flutter uses TypeScript while React Native uses Kotlin and Swift"
          },
          {
            "id": "C",
            "text": "Flutter draws every pixel itself with its own rendering engine, while React Native renders real native platform views"
          },
          {
            "id": "D",
            "text": "Flutter renders HTML inside a hidden browser WebView, while React Native draws pixels with Canvas"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "Flutter (на Dart) использует собственный графический движок и сам отрисовывает пиксели (pixel-identical на всех платформах), тогда как React Native создаёт настоящие нативные UI-компоненты платформы (Week 8)."
      },
      {
        "num": 22,
        "part": "B",
        "prompt": "Which React Native core component replaces HTML's `<button>` and supports `onPress`, `onLongPress`, and a `pressed` style callback? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "ActionButton"
          },
          {
            "id": "B",
            "text": "Pressable"
          },
          {
            "id": "C",
            "text": "TouchBox"
          },
          {
            "id": "D",
            "text": "Clickable"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "В React Native для интерактивных нажатий рекомендуется `<Pressable>` — он поддерживает `onPress`, `onLongPress` и функцию `style={({ pressed }) => ...}` для визуального отклика при касании (Weeks 8–9). На экзамене (Term): `Pressable`."
      },
      {
        "num": 23,
        "part": "B",
        "prompt": "Which of the following statements about **React Native** are true? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "StyleSheet dimensions require explicit CSS unit strings such as `'16px'` or `'2rem'`"
          },
          {
            "id": "B",
            "text": "CSS media queries like `@media (min-width: 600px)` are natively supported inside `StyleSheet.create`"
          },
          {
            "id": "C",
            "text": "Plain text strings can be placed directly inside a `<View>` without a `<Text>` wrapper"
          },
          {
            "id": "D",
            "text": "In the New Architecture, JSI allows JavaScript to call native code directly without the old asynchronous bridge"
          },
          {
            "id": "E",
            "text": "Flexbox in React Native defaults to `flexDirection: 'column'` rather than `'row'`"
          }
        ],
        "correct": ["D", "E"],
        "choose": 2,
        "explanation": "Верны два факта (Weeks 8–9): в New Architecture JSI общается с нативным кодом напрямую (без старого асинхронного bridge), и в React Native `flexDirection` по умолчанию `column`. Ложные: размеры задаются числами без `px`, любой текст обязан быть внутри `<Text>`, а вместо CSS media queries используется `useWindowDimensions()`."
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
        "correct": ["D"],
        "choose": 1,
        "explanation": "На сенсорных экранах минимально комфортная область нажатия — **`44`** (44×44 pt/px), иначе палец промахивается (Weeks 5, 8, 9). `24` — это минимум WCAG для курсора мыши. На экзамене (Number): `44`."
      },
      {
        "num": 25,
        "part": "B",
        "prompt": "Which React Native component renders long growing lists efficiently by mounting only the items currently on screen (plus a small buffer)? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "ScrollView"
          },
          {
            "id": "B",
            "text": "ListView"
          },
          {
            "id": "C",
            "text": "FlatList"
          },
          {
            "id": "D",
            "text": "VirtualBox"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "`FlatList` виртуализирует длинные списки (рендерит только видимое окно), в отличие от `ScrollView`, который создаёт в памяти все 2000 строк сразу (Week 9). На экзамене (Term): `FlatList`."
      },
      {
        "num": 26,
        "part": "B",
        "prompt": "In Expo Router, a project has `app/events/[id].tsx` and `app/+not-found.tsx`. A user opens `/events/banana`. Which screen renders? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`app/events/[id].tsx` renders with `id = \"banana\"`, so your own component code must check the data and show a not-found message"
          },
          {
            "id": "B",
            "text": "`app/+not-found.tsx` renders automatically because `banana` is not a number"
          },
          {
            "id": "C",
            "text": "The app crashes with an unhandled routing exception"
          },
          {
            "id": "D",
            "text": "Expo Router redirects back to `app/index.tsx`"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Ловушка из Week 9 (слайд 8)! Динамический сегмент `[id]` совпадает с **любой** строкой, включая `banana`. Поэтому рендерится `app/events/[id].tsx`, а не `+not-found.tsx` — проверку `if (!event)` обязан делать ваш код."
      },
      {
        "num": 27,
        "part": "C",
        "prompt": "A server responds to `fetch(url)` with HTTP status `404` and an HTML error page body. The code does NOT check `response.ok` and immediately calls `await response.json()`. What happens? *(Single choice · 2 pts)*",
        "code": "const response = await fetch(API_URL);\nreturn response.json();",
        "options": [
          {
            "id": "A",
            "text": "`response.json()` returns an empty array `[]`"
          },
          {
            "id": "B",
            "text": "`response.json()` gracefully returns `null` when the status is 404"
          },
          {
            "id": "C",
            "text": "`fetch()` resolves (does not reject on 404), and `response.json()` fails with a JSON parsing error because the body starts with HTML (`<!DOCTYPE html>`)"
          },
          {
            "id": "D",
            "text": "`fetch()` automatically rejects with a 404 Error before `response.json()` is ever reached"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "`fetch()` отклоняет промис только при сетевом сбое (нет интернета/DNS), а на 404 или 500 промис **резолвится**! Без проверки `if (!response.ok)` код пытается распарсить HTML-страницу ошибки как JSON и падает с `SyntaxError` (Week 10)."
      },
      {
        "num": 28,
        "part": "C",
        "prompt": "In TanStack Query's `useQuery({ ________: ['events'], queryFn: fetchEvents })`, which option uniquely identifies the cached data so multiple screens share one request? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "fetchKey"
          },
          {
            "id": "B",
            "text": "cacheId"
          },
          {
            "id": "C",
            "text": "storeKey"
          },
          {
            "id": "D",
            "text": "queryKey"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "`queryKey` — массив-идентификатор кэша в TanStack Query (Weeks 10–11). Одинаковый `queryKey` на разных экранах делит один запрос и один кэш. На экзамене (Term): `queryKey`."
      },
      {
        "num": 29,
        "part": "C",
        "prompt": "What goes wrong in the Expo layout snippet below? *(Single choice · 2 pts)*",
        "code": "export default function RootLayout() {\n  const queryClient = new QueryClient();\n  return (\n    <QueryClientProvider client={queryClient}>\n      <Stack />\n    </QueryClientProvider>\n  );\n}",
        "options": [
          {
            "id": "A",
            "text": "`new QueryClient()` must be awaited inside a `useEffect` hook"
          },
          {
            "id": "B",
            "text": "Creating `new QueryClient()` inside the component body creates a brand-new empty cache on every re-render"
          },
          {
            "id": "C",
            "text": "`QueryClientProvider` cannot wrap Expo Router's `<Stack />`"
          },
          {
            "id": "D",
            "text": "`QueryClient` requires passing an API base URL in its constructor"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Классический баг из Week 10 (слайд 16)! `new QueryClient()` должен создаваться **вне** компонента (или в `useState(() => new QueryClient())`), иначе каждый ре-рендер `RootLayout` полностью стирает кэш."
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
        "correct": ["B"],
        "choose": 1,
        "explanation": "Экспоненциальная задержка 3 повторов: `1 + 2 + 4 = 7` секунд (Week 10, слайд 15). Только после исчерпания всех 3 ретраев `isError` становится `true`. На экзамене (Number): `7`."
      },
      {
        "num": 31,
        "part": "C",
        "prompt": "Which of the following statements accurately compare **`fetch`** and **TanStack Query**? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`fetch` actually sends the HTTP request over the network"
          },
          {
            "id": "B",
            "text": "TanStack Query manages loading (`isPending`), error (`isError`), caching, and automatic retries around your `queryFn`"
          },
          {
            "id": "C",
            "text": "Multiple screens sharing the same cached query avoid duplicating identical network requests while data is fresh"
          },
          {
            "id": "D",
            "text": "`fetch` automatically parses JSON response bodies without calling `response.json()`"
          },
          {
            "id": "E",
            "text": "TanStack Query is an HTTP client library that sends network packets without needing `fetch` or Axios"
          }
        ],
        "correct": ["A", "B", "C"],
        "choose": 3,
        "explanation": "Разделение ответственности (Week 10, слайд 11): `fetch` отправляет сетевой запрос (а JSON нужно парсить вручную через `.json()`), а TanStack Query — это менеджер серверного состояния (не HTTP-клиент), который оборачивает вашу `queryFn`, шарит кэш между экранами и управляет `isPending`, `isError` и ретраями."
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
            "text": "SessionStorage"
          },
          {
            "id": "D",
            "text": "SecureStore"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "`AsyncStorage` — асинхронное нешифрованное хранилище `key → string` в React Native, которое в веб-сборке опирается на `localStorage` (Week 11). На экзамене (Term): `AsyncStorage`."
      },
      {
        "num": 33,
        "part": "C",
        "prompt": "Why does this `useEffect` wipe the user's saved stars every time the app launches? *(Single choice · 2 pts)*",
        "code": "const [savedIds, setSavedIds] = useState<number[]>([]);\n\nuseEffect(() => {\n  storeSavedIds(savedIds);\n}, [savedIds]);",
        "options": [
          {
            "id": "A",
            "text": "`useEffect` cannot invoke helper functions that return Promises"
          },
          {
            "id": "B",
            "text": "React refuses to run `useEffect` when the dependency array contains an array state variable"
          },
          {
            "id": "C",
            "text": "The effect runs on the initial render while `savedIds` is still `[]`, overwriting previously saved device storage before it is loaded"
          },
          {
            "id": "D",
            "text": "`storeSavedIds([])` throws a syntax exception that clears all keys on the phone"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "Баг из Week 11 (слайд 9): эффект с `[savedIds]` срабатывает сразу после первого рендера, когда в стейте ещё пустой массив `[]`, и перезаписывает сохранённые данные пустотой. Правильный паттерн — «read once on mount, write on user change»."
      },
      {
        "num": 34,
        "part": "C",
        "prompt": "Why must you return an unsubscribe function from `useEffect` when subscribing to a Firebase realtime listener (such as `onSnapshot` or `onValue`)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "To detach the listener when the component unmounts, preventing memory leaks and duplicate callbacks"
          },
          {
            "id": "B",
            "text": "Because Firebase refuses to deliver the first message until cleanup runs"
          },
          {
            "id": "C",
            "text": "To flush local `AsyncStorage` data to the cloud database"
          },
          {
            "id": "D",
            "text": "Because React throws a syntax error if `useEffect` returns `undefined`"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Если не отписаться от realtime-подписки (Firebase `onSnapshot` / WebSocket) в cleanup-функции `useEffect`, слушатель останется висеть в памяти после закрытия экрана, накапливая утечки памяти и дублирующиеся вызовы (Week 12)."
      },
      {
        "num": 35,
        "part": "D",
        "prompt": "Where should a mobile Expo app store a user's authentication access token so it stays encrypted on the device? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`expo-secure-store` (iOS Keychain / Android Keystore)"
          },
          {
            "id": "B",
            "text": "`app.json` under the `extra` field"
          },
          {
            "id": "C",
            "text": "A hardcoded constant in `src/lib/api.ts`"
          },
          {
            "id": "D",
            "text": "`AsyncStorage` as a plain JSON string"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "`AsyncStorage` хранит данные открытым текстом, а константы и `app.json` попадают в публичный бандл. Токены и секреты на телефоне хранят в `expo-secure-store`, который использует системные Keychain (iOS) и Keystore (Android) (Weeks 11 & 13)."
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
            "text": "Token"
          },
          {
            "id": "C",
            "text": "Bearer"
          },
          {
            "id": "D",
            "text": "Auth"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "Стандартный формат передачи JWT/access-токена — заголовок `Authorization: Bearer <token>` (Weeks 11 & 13). `Basic` используется для логина/пароля в Base64. На экзамене (Term): `Bearer`."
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
        "correct": ["C"],
        "choose": 1,
        "explanation": "`401 Unauthorized` означает, что пользователь не аутентифицирован (нет токена или токен недействителен/истёк). Ловушка — `403 Forbidden`, который означает: сервер знает, кто вы, но у вас нет прав доступа (Week 10 & 13). На экзамене (Number): `401`."
      },
      {
        "num": 38,
        "part": "D",
        "prompt": "Which of the following statements about **JSON Web Tokens (JWT)** are true? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "The payload is encrypted by default, making it safe to store user passwords inside a JWT"
          },
          {
            "id": "B",
            "text": "A JWT stored in `AsyncStorage` is automatically encrypted by React Native"
          },
          {
            "id": "C",
            "text": "Using JWTs eliminates the need for HTTPS encryption on the wire"
          },
          {
            "id": "D",
            "text": "The payload is only Base64URL-encoded, so anyone who obtains the token can decode and read its claims"
          },
          {
            "id": "E",
            "text": "The cryptographic signature lets the server verify that the token has not been tampered with"
          }
        ],
        "correct": ["D", "E"],
        "choose": 2,
        "explanation": "JWT состоит из `header.payload.signature`. Payload просто закодирован в Base64URL (его может прочитать любой — секреты туда класть нельзя!), а подпись защищает от подделки. HTTPS всё равно обязателен, а `AsyncStorage` ничего не шифрует."
      },
      {
        "num": 39,
        "part": "D",
        "prompt": "Why should a CI workflow (such as GitHub Actions) run `npm ci` instead of `npm install`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`npm ci` performs a clean, deterministic install strictly matching `package-lock.json` and fails if the lockfile is out of sync"
          },
          {
            "id": "B",
            "text": "`npm ci` skips installing `devDependencies` like TypeScript and Vitest"
          },
          {
            "id": "C",
            "text": "`npm ci` compiles TypeScript and runs unit tests in a single command"
          },
          {
            "id": "D",
            "text": "`npm ci` automatically upgrades every dependency to its latest major version"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "`npm ci` (Clean Install) удаляет `node_modules` и ставит точные версии из `package-lock.json` (включая `devDependencies`), не изменяя lockfile — это делает сборки в CI воспроизводимыми и быстрее (Week 14)."
      },
      {
        "num": 40,
        "part": "D",
        "prompt": "Which React technique reduces a web app's **initial** JavaScript download size by loading route code only when the user visits that page? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Moving all local `useState` hooks into a single root Context"
          },
          {
            "id": "B",
            "text": "Code splitting with `React.lazy` and `<Suspense>`"
          },
          {
            "id": "C",
            "text": "Disabling source maps in `vite.config.ts`"
          },
          {
            "id": "D",
            "text": "Replacing CSS variables with inline `style` objects"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Code splitting с `React.lazy` и `<Suspense>` разбивает бандл на чанки и подгружает код редко открываемых страниц только по требованию, ускоряя первую загрузку (Week 14)."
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
            "text": "Virtualization and Caching"
          },
          {
            "id": "B",
            "text": "Responsiveness & Feedback, and User Control & Freedom"
          },
          {
            "id": "C",
            "text": "Code splitting and Type safety"
          },
          {
            "id": "D",
            "text": "Native performance and Offline availability"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Прямой разбор со слайда 28 (Week 1 «Spot the Problem»): отсутствие сообщения нарушает **Responsiveness & Feedback**, а принудительная очистка всех полей отбирает у пользователя **User Control & Freedom**."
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
        "correct": ["D"],
        "choose": 1,
        "explanation": "При `border-box` общая ширина `300px` уже включает `padding` и `border`. Значит, ширина контента = `300 − 24×2 − 2×2 = 300 − 48 − 4 = 248`. Ловушки: `274` (вычли только по одной стороне) и `352` (сложили как при `content-box`). На экзамене (Number): `248`."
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
            "text": "spacing"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "`gap` задаёт отступ исключительно между дочерними элементами внутри Flexbox или CSS Grid, не добавляя лишних полей снаружи (Weeks 2 & 7). На экзамене (Term): `gap`."
      },
      {
        "num": 4,
        "part": "A",
        "prompt": "In the Git core workflow, what is the purpose of `git add README.md` before running `git commit`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "It uploads `README.md` directly to your GitHub remote repository"
          },
          {
            "id": "B",
            "text": "It opens a pull request into `main`"
          },
          {
            "id": "C",
            "text": "It stages the file's changes so they will be included in the next commit snapshot"
          },
          {
            "id": "D",
            "text": "It initializes a brand-new `.git` repository in the current folder"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "Цикл Git (Week 1): `git add` помещает изменения в staging area (выбирает, что войдёт в следующий снапшот), `git commit` сохраняет снапшот локально, а `git push` отправляет коммиты на GitHub."
      },
      {
        "num": 5,
        "part": "A",
        "prompt": "Which layout tool is the best choice for a two-dimensional dashboard or photo gallery where items must align across **both** rows and columns? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "CSS Grid"
          },
          {
            "id": "B",
            "text": "CSS `float: left`"
          },
          {
            "id": "C",
            "text": "HTML `<span>` inline flow"
          },
          {
            "id": "D",
            "text": "CSS Flexbox"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Flexbox — одномерный инструмент (строка или столбец: навбар, группа кнопок), а **CSS Grid** — двумерный, отслеживающий строки и колонки одновременно (Week 2)."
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
        "correct": ["C"],
        "choose": 1,
        "explanation": "Доступная ширина внутри padding: `820 − 20×2 = 780px`. Вычитаем 1 промежуток `gap`: `780 − 20 = 760px`. Всего `1 + 3 = 4` доли → 1 доля = `760 ÷ 4 = 190px`. Child B (`flex: 3`) = `3 × 190 = 570`. Ловушки: `190` (это Child A!), `585` (забыли gap), `600` (забыли padding). На экзамене (Number): `570`."
      },
      {
        "num": 7,
        "part": "A",
        "prompt": "In TypeScript + React, what does the `?` mean in `avatarUrl?: string;` inside a component's props type? *(Single choice · 2 pts)*",
        "code": "type ProfileCardProps = {\n  name: string;\n  role: string;\n  avatarUrl?: string;\n};",
        "options": [
          {
            "id": "A",
            "text": "The `avatarUrl` prop is optional and may be omitted when rendering `<ProfileCard />`"
          },
          {
            "id": "B",
            "text": "The `avatarUrl` prop is automatically fetched from the server"
          },
          {
            "id": "C",
            "text": "The `avatarUrl` prop accepts any type (`any`) without compiler checks"
          },
          {
            "id": "D",
            "text": "The `avatarUrl` prop is read-only while `name` and `role` can be mutated"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Символ `?` в TypeScript обозначает необязательное свойство (`string | undefined`). Передавать `avatarUrl` в `<ProfileCard />` не обязательно, а вот без `name` или `role` компилятор выдаст ошибку (Week 3)."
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
            "text": "index"
          },
          {
            "id": "D",
            "text": "id"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Проп `key` (например `key={skill.id}`) позволяет React отслеживать каждый элемент списка между рендерами (Week 3). На экзамене (Term): `key`."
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
        "correct": ["D"],
        "choose": 1,
        "explanation": "Классическая ловушка React: в одном рендере переменная `likes` фиксирована (`2`), поэтому все три вызова передают в очередь `2 + 1 = 3`. Итог — **`3`**, а не `5`! Чтобы увеличить трижды, нужен функциональный апдейтер `setLikes(prev => prev + 1)`. На экзамене (Number): `3`."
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
            "text": "usePath"
          },
          {
            "id": "C",
            "text": "useRoute"
          },
          {
            "id": "D",
            "text": "useSearch"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "`useParams()` в React Router возвращает объект с динамическими параметрами пути (всегда в виде строк!) (Weeks 4 & 7). На экзамене (Term): `useParams`."
      },
      {
        "num": 11,
        "part": "A",
        "prompt": "Why does the Week 4 practice add a `postbuild` script that copies `docs/index.html` to `docs/404.html` when publishing a React Router app to GitHub Pages? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Because `<NotFoundPage />` only works when a file named `404.html` exists"
          },
          {
            "id": "B",
            "text": "To double the app's caching speed on GitHub's CDN"
          },
          {
            "id": "C",
            "text": "So refreshing a client-side route like `/skills` still serves the React app instead of GitHub's default 404 page"
          },
          {
            "id": "D",
            "text": "Because Vite refuses to compile without a `404.html` file in `docs/`"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "GitHub Pages — статический хостинг: на прямой запрос `/skills` (после F5) файла `skills/index.html` нет, и GitHub отдаёт `404.html`. Если `404.html` является копией `index.html`, загружается React-приложение и React Router сам открывает нужный маршрут (Week 4 & 7)."
      },
      {
        "num": 12,
        "part": "A",
        "prompt": "Where should `<LikesProvider>` be placed in a React Router app so that the like count survives navigating between Home, Skills, and Contact? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Inside `HomePage.tsx` around `<ProfileCard />`"
          },
          {
            "id": "B",
            "text": "Above `<Routes>` (e.g. wrapping `<App />`), so the provider stays mounted across route changes"
          },
          {
            "id": "C",
            "text": "Inside `LikeButton.tsx` around the `<button>` element"
          },
          {
            "id": "D",
            "text": "Inside `NotFoundPage.tsx` as a fallback"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Если положить состояние внутри `HomePage`, при переходе на другую страницу компонент размонтируется и состояние обнулится. Провайдер Context ставится **над маршрутами**, чтобы он не размонтировался при навигации (Week 4)."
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
            "text": "`@token color-primary #1d4ed8;` at the top of `index.html`"
          },
          {
            "id": "C",
            "text": "`.color-primary { #1d4ed8; }` inside `App.css`"
          },
          {
            "id": "D",
            "text": "`$color/primary: #1d4ed8;` inside `body`"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Токены из Figma переносятся в `tokens.css` как CSS custom properties в `:root`, где слэш `/` заменяется на дефис `-`: `--color-primary: #1d4ed8;` (Week 5, слайд 16)."
      },
      {
        "num": 14,
        "part": "A",
        "prompt": "Which of the following are part of the five **WCAG 2.2 Level AA** accessibility checks covered in Week 5? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "All body text on the page must be at least `24px` tall"
          },
          {
            "id": "B",
            "text": "Meaning is never communicated by colour alone (e.g. underline links or pair colour with text/icon)"
          },
          {
            "id": "C",
            "text": "Every external link must open automatically in a new browser tab"
          },
          {
            "id": "D",
            "text": "Every interactive control works with keyboard navigation (Tab/Enter) and shows a visible focus indicator"
          },
          {
            "id": "E",
            "text": "Body text has a contrast ratio of at least `4.5 : 1`"
          }
        ],
        "correct": ["B", "D", "E"],
        "choose": 3,
        "explanation": "Пять проверок WCAG 2.2 Level AA (Week 5, слайд 17): Contrast (4.5:1 / 3:1), Keyboard (Tab/Enter + visible focus), Target size (≥ 24×24 px), Names (`alt`, `label`), Not colour alone. Требований к 24px шрифту и открытию в новой вкладке нет."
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
        "correct": ["D"],
        "choose": 1,
        "explanation": "WCAG 2.2 Level AA требует минимум **`24`** (`24 × 24` CSS px), а `44` — рекомендация для комфортного нажатия пальцем на телефоне (Week 5, слайд 17). На экзамене (Number): `24`."
      },
      {
        "num": 16,
        "part": "A",
        "prompt": "Why does a `<div onClick={handleLike}>Like</div>` fail both accessibility and React Testing Library's `screen.getByRole('button')`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "A `<div>` has no semantic button role, is invisible as a button to screen readers, and cannot be reached by pressing Tab"
          },
          {
            "id": "B",
            "text": "`onClick` handlers are ignored on `<div>` elements in React 19"
          },
          {
            "id": "C",
            "text": "CSS styling cannot be applied to `<button>` elements"
          },
          {
            "id": "D",
            "text": "`screen.getByRole` only searches elements that have a `data-testid` attribute"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Доступная разметка = тестируемая разметка (Week 5, слайд 17). Настоящий `<button>` доступен по Tab/Enter, виден скринридеру и находится через `getByRole('button')`, а `<div onClick>` — нет."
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
            "text": "initialValue"
          },
          {
            "id": "D",
            "text": "placeholder"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "В неконтролируемом инпуте начальное значение задаётся через `defaultValue`, потому что передача `value` сделает инпут контролируемым (Week 6, слайд 9). `placeholder` — это лишь подсказка, а не значение поля. На экзамене (Term): `defaultValue`."
      },
      {
        "num": 18,
        "part": "A",
        "prompt": "When should a form show a field's **first** validation error message for the best user experience? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "When the user leaves the field (`onBlur`) or attempts to submit (`onSubmit`), then clear it immediately once fixed"
          },
          {
            "id": "B",
            "text": "Never show inline errors — only disable the Submit button silently"
          },
          {
            "id": "C",
            "text": "On the very first keystroke (`onChange`) so the error appears after typing one letter"
          },
          {
            "id": "D",
            "text": "Only inside the browser console via `console.error()`"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Показывать ошибку на первой букве (`onChange`) слишком рано — пользователь ещё не дописал email. Правило Week 6 (слайд 15): `touched[field] || submitAttempted ? errors[field] : undefined`, а после исправления ошибка исчезает сразу."
      },
      {
        "num": 19,
        "part": "A",
        "prompt": "What bug is hidden in the validation rule below when the requirement is **\"name must be at least 2 characters\"**? *(Single choice · 2 pts)*",
        "code": "if (values.fullName.length < 2) {\n  errors.fullName = 'Enter your full name';\n}",
        "options": [
          {
            "id": "A",
            "text": "It uses `< 2` instead of `<= 2`, so 2-character names fail"
          },
          {
            "id": "B",
            "text": "Returning an error string mutates `values.fullName`"
          },
          {
            "id": "C",
            "text": "`values.fullName.length` counts bytes instead of characters"
          },
          {
            "id": "D",
            "text": "It does not call `.trim()`, so whitespace like `\"   \"` has length 3 and falsely passes as a valid name"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "Разбор из Week 6 (слайды 13 и 17): три пробела `\"   \"` имеют длину 3 и пройдут проверку без `.trim()`. Всегда делай `values.fullName.trim().length < 2`!"
      },
      {
        "num": 20,
        "part": "A",
        "prompt": "Why is hiding `<NavLink to=\"/drafts\">Drafts</NavLink>` when `!signedIn` **not** sufficient to protect the `/drafts` page? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "React Router ignores conditional `&&` expressions in JSX"
          },
          {
            "id": "B",
            "text": "Hidden `<NavLink>` elements are still rendered invisibly and clicked by screen readers"
          },
          {
            "id": "C",
            "text": "Hiding the link resets `LikesContext` to zero"
          },
          {
            "id": "D",
            "text": "A user can still type `/drafts` directly into the browser address bar unless a route guard redirects them before rendering"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "Скрытие ссылки в меню не закрывает маршрут: любой может открыть `/drafts` напрямую по URL. Для реальной защиты маршрута нужен layout-route `<RequireSignIn />`, возвращающий `<Navigate to=\"/signin\" replace />` (Week 7, слайды 14 и 17)."
      },
      {
        "num": 21,
        "part": "B",
        "prompt": "In a mobile app with bottom **Tabs** (where each tab holds its own navigation **Stack**), what happens to Tab A's stack when the user switches to Tab B and later taps back to Tab A? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Tab A is completely unmounted and all state inside its screens is destroyed"
          },
          {
            "id": "B",
            "text": "Tab A keeps its own navigation history intact — switching tabs does not pop screens off Tab A's stack"
          },
          {
            "id": "C",
            "text": "Tab B's screens are pushed directly on top of Tab A's single shared stack"
          },
          {
            "id": "D",
            "text": "Switching to Tab B automatically pops Tab A all the way back to its root screen"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "В мобильной навигации (Week 9, слайд 5) вкладки (Tabs) — это несколько независимых стеков рядом друг с другом: переключение на другую вкладку ничего не снимает (не делает pop) со стека первой вкладки."
      },
      {
        "num": 22,
        "part": "B",
        "prompt": "Which React Native core component must wrap every visible string of text (replacing HTML's `<p>`, `<span>`, and `<h1>`)? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Paragraph"
          },
          {
            "id": "B",
            "text": "Span"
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
        "correct": ["D"],
        "choose": 1,
        "explanation": "В React Native любой отображаемый текст обязан находиться внутри компонента `<Text>` (Week 8, слайд 10). На экзамене (Term): `Text`."
      },
      {
        "num": 23,
        "part": "B",
        "prompt": "Which of the following statements accurately compare **`ScrollView`** and **`FlatList`** in React Native? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`ScrollView` renders every child immediately at once, making it suitable only for short content like a form or details screen"
          },
          {
            "id": "B",
            "text": "`FlatList` requires you to manually call `.map()` inside its JSX children"
          },
          {
            "id": "C",
            "text": "`ScrollView` is always more memory-efficient than `FlatList` for 2,000 items"
          },
          {
            "id": "D",
            "text": "`FlatList` renders only the items near the visible viewport and accepts `data`, `renderItem`, and `keyExtractor` props"
          },
          {
            "id": "E",
            "text": "`FlatList` does not support empty states or pull-to-refresh"
          }
        ],
        "correct": ["A", "D"],
        "choose": 2,
        "explanation": "`ScrollView` рендерит всех потомков сразу (подходит для коротких экранов), а `FlatList` виртуализирует длинные списки и имеет встроенные `ListEmptyComponent`, `refreshing`/`onRefresh` и `numColumns` (Week 9, слайд 14)."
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
        "correct": ["C"],
        "choose": 1,
        "explanation": "По умолчанию `onLongPress` у `<Pressable>` срабатывает примерно через **`500`** мс удержания (Week 9, слайд 10). На экзамене (Number): `500`."
      },
      {
        "num": 25,
        "part": "B",
        "prompt": "Which component (from `react-native-safe-area-context`) adds padding so your mobile UI is not covered by the status bar, camera notch, or bottom home indicator? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "NotchView"
          },
          {
            "id": "B",
            "text": "SafeAreaView"
          },
          {
            "id": "C",
            "text": "InsetBox"
          },
          {
            "id": "D",
            "text": "ScreenGuard"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "`SafeAreaView` (из `react-native-safe-area-context`) защищает интерфейс от перекрытия вырезом экрана (notch), статус-баром и нижней полоской home indicator (Week 9, слайд 15). На экзамене (Term): `SafeAreaView`."
      },
      {
        "num": 26,
        "part": "B",
        "prompt": "How does `<TextInput>`'s `onChangeText` callback in React Native differ from HTML `<input>`'s `onChange`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`onChangeText` passes a browser `FormData` object instead of a string"
          },
          {
            "id": "B",
            "text": "`onChangeText` makes the input uncontrolled so React never re-renders"
          },
          {
            "id": "C",
            "text": "`onChangeText` only fires when the user presses the keyboard's Return key"
          },
          {
            "id": "D",
            "text": "`onChangeText` passes the new text string directly, so you can write `onChangeText={setQuery}` without `e.target.value`"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "В React Native `onChangeText` сразу передаёт новую строку текста, а не объект события (Week 9, слайд 12), поэтому достаточно написать `onChangeText={setQuery}`."
      },
      {
        "num": 27,
        "part": "C",
        "prompt": "Why does the URL `http://localhost:8081/api/events.json` work in your laptop browser but **fail** when your Expo Go app runs on a physical phone? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Expo Go blocks all requests that return JSON files"
          },
          {
            "id": "B",
            "text": "On the physical phone, `localhost` refers to the phone itself, not your laptop"
          },
          {
            "id": "C",
            "text": "`fetch()` is disabled on physical Android and iOS devices"
          },
          {
            "id": "D",
            "text": "Phones cannot parse port numbers like `:8081`"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Самый частый баг Week 10 (слайд 16)! `localhost` на телефоне указывает на сам телефон, а не на компьютер разработчика. Поэтому для реального устройства нужен публичный URL (например GitHub Pages) или LAN IP машины."
      },
      {
        "num": 28,
        "part": "C",
        "prompt": "In TanStack Query, which numeric option (in milliseconds) defines how long fetched data is considered **fresh** before a screen mount triggers a background refetch? *(Term · 3 pts)*",
        "code": "useQuery({\n  queryKey: ['events'],\n  queryFn: fetchEvents,\n  ________: 60_000,\n});",
        "options": [
          {
            "id": "A",
            "text": "cacheTime"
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
        "correct": ["C"],
        "choose": 1,
        "explanation": "`staleTime` задаёт время свежести данных в миллисекундах (по умолчанию `0` — данные сразу считаются устаревшими; `60_000` = 1 минута). Ловушка — `gcTime` (время хранения неактивного кэша в памяти) (Week 10, слайд 15). На экзамене (Term): `staleTime`."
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
        "correct": ["C"],
        "choose": 1,
        "explanation": "`max-age` в HTTP всегда указывается в секундах: `600 ÷ 60 = 10` минут (Week 10, слайды 5 и 15). На экзамене (Number): `10`."
      },
      {
        "num": 30,
        "part": "C",
        "prompt": "Why does `useEffect` in the snippet below trigger an **infinite loop** of network requests? *(Single choice · 2 pts)*",
        "code": "useEffect(() => {\n  fetchEvents().then(setEvents);\n});",
        "options": [
          {
            "id": "A",
            "text": "There is no dependency array `[]`, so the effect runs after every render, calls `setEvents`, triggers a re-render, and repeats forever"
          },
          {
            "id": "B",
            "text": "`useEffect` always runs every 100ms unless `clearInterval` is returned"
          },
          {
            "id": "C",
            "text": "`fetchEvents()` cannot use `.then()` inside `useEffect`"
          },
          {
            "id": "D",
            "text": "`setEvents` automatically invokes `fetchEvents` again"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Баг №3 из Week 10 (слайд 16): без массива зависимостей `[]` эффект выполняется после **каждого** рендера. `setEvents` вызывает ре-рендер → снова запускается `useEffect` → бесконечный цикл запросов!"
      },
      {
        "num": 31,
        "part": "C",
        "prompt": "Which of the following statements about **`AsyncStorage`** in React Native are true? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Data in `AsyncStorage` automatically syncs across all of a user's devices"
          },
          {
            "id": "B",
            "text": "Values written to `AsyncStorage` are automatically encrypted with hardware Keychain/Keystore"
          },
          {
            "id": "C",
            "text": "Every operation (`getItem`, `setItem`, `removeItem`) is asynchronous and returns a Promise"
          },
          {
            "id": "D",
            "text": "Calling `getItem` for a key that has never been saved returns `null` rather than throwing an error"
          },
          {
            "id": "E",
            "text": "It stores string values only, so arrays and objects must be serialized with `JSON.stringify`"
          }
        ],
        "correct": ["C", "D", "E"],
        "choose": 3,
        "explanation": "`AsyncStorage` (Week 11, слайд 7): хранит только строки, все методы асинхронные (возвращают промисы), а при первом запуске `getItem` возвращает `null` (его нужно обработать как `[]`). Он **не** шифрует данные и локален для одного устройства."
      },
      {
        "num": 32,
        "part": "C",
        "prompt": "When querying a public holidays API with `queryKey: ['holidays', year]`, what happens when a user opens two different events that both take place in `2026`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "The second event overwrites the `['events']` cache entry"
          },
          {
            "id": "B",
            "text": "TanStack Query sends only one network request and serves the second event from the `['holidays', 2026]` cache entry"
          },
          {
            "id": "C",
            "text": "TanStack Query sends two requests because each event screen has a different event ID"
          },
          {
            "id": "D",
            "text": "TanStack Query throws an error because `queryKey` can only contain strings, not numbers"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Ключ `['holidays', year]` кэширует данные по году (Week 11, слайд 13): два события за `2026` используют один и тот же ключ `['holidays', 2026]` → один сетевой запрос и мгновенный ответ из кэша."
      },
      {
        "num": 33,
        "part": "C",
        "prompt": "Which network protocol establishes a persistent, bidirectional (full-duplex) connection so a server can push chat messages to clients immediately without repeated polling? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "SMTP"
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
            "text": "REST"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "`WebSocket` держит постоянное двунаправленное соединение между клиентом и сервером, позволяя серверу мгновенно отправлять новые сообщения в чат без постоянного опроса (Week 12). На экзамене (Term): `WebSocket`."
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
            "text": "React `useState`"
          },
          {
            "id": "D",
            "text": "`expo-sqlite`"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "Правило Week 11 (слайд 10): для простых настроек/ID хватает `AsyncStorage`, для токенов — `expo-secure-store`, а если нужны тысячи записей, таблицы и SQL-запросы с `WHERE` и сортировкой — выбирают `expo-sqlite`."
      },
      {
        "num": 35,
        "part": "D",
        "prompt": "How should a backend server store user passwords in its database? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "As a salted cryptographic hash produced by a slow password-hashing algorithm (e.g. bcrypt or Argon2)"
          },
          {
            "id": "B",
            "text": "In plain text inside an HTTPS-protected database"
          },
          {
            "id": "C",
            "text": "Encrypted inside the client's `localStorage` before registration"
          },
          {
            "id": "D",
            "text": "As Base64-encoded strings so the server can email users their original password if forgotten"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Пароли никогда не хранят в открытом виде и не кодируют обратимым Base64. Их хешируют односторонним алгоритмом с солью (bcrypt / Argon2) — при утечке БД восстановить исходные пароли невозможно (Week 13)."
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
            "text": "Max-Age"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Флаг `HttpOnly` запрещает JavaScript доступ к cookie через `document.cookie`, защищая сессию от кражи при XSS. Ловушки: `Secure` (передача только по HTTPS) и `SameSite` (защита от CSRF) (Week 13). На экзамене (Term): `HttpOnly`."
      },
      {
        "num": 37,
        "part": "D",
        "prompt": "Why does rendering user input with `{comment}` in JSX protect against most **XSS (Cross-Site Scripting)** attacks, whereas `dangerouslySetInnerHTML` is risky? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`dangerouslySetInnerHTML` disables HTTPS for the current page"
          },
          {
            "id": "B",
            "text": "React runs a server-side antivirus scan on `{comment}`"
          },
          {
            "id": "C",
            "text": "React automatically escapes text in `{comment}` so HTML/script tags render as harmless text, whereas `dangerouslySetInnerHTML` injects raw HTML directly into the DOM"
          },
          {
            "id": "D",
            "text": "`{comment}` strips all punctuation characters before rendering"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "Обычная интерполяция `{comment}` в JSX экранирует спецсимволы (`<script>` выводится как текст), а `dangerouslySetInnerHTML` вставляет «сырой» HTML напрямую в DOM — без санитизации это прямой путь к XSS (Week 13)."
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
        "correct": ["D"],
        "choose": 1,
        "explanation": "`1000 мс ÷ 60 кадров = 16.66... мс` → округляем вниз до **`16`** мс на кадр. Если JS-поток занят дольше, кадр пропускается и анимация «дёргается» (`33` — это 30 fps, `8` — 120 fps) (Week 14). На экзамене (Number): `16`."
      },
      {
        "num": 39,
        "part": "D",
        "prompt": "Which of the following practices genuinely improve web or mobile application **performance**? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Code splitting and lazy loading routes with `React.lazy`"
          },
          {
            "id": "B",
            "text": "Debouncing search input requests so an API is not called on every single keystroke"
          },
          {
            "id": "C",
            "text": "Using `FlatList` instead of `ScrollView` for long lists of hundreds of items in React Native"
          },
          {
            "id": "D",
            "text": "Disabling all HTTP caching headers so every browser re-downloads static JS and CSS from scratch on every visit"
          },
          {
            "id": "E",
            "text": "Using `npm install` instead of `npm ci` during production CI builds"
          }
        ],
        "correct": ["A", "B", "C"],
        "choose": 3,
        "explanation": "Реально ускоряют приложение: code splitting (меньше стартовый бандл), debounce поиска (меньше лишних запросов) и виртуализация `FlatList`. Отключение HTTP-кэширования замедляет повторные загрузки, а `npm ci` быстрее и надёжнее `npm install` в CI (Week 14)."
      },
      {
        "num": 40,
        "part": "D",
        "prompt": "In a GitHub Actions CI workflow, what is the exact purpose of the step `tsc --noEmit`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Deletes unused `node_modules` packages before building"
          },
          {
            "id": "B",
            "text": "Deploys the production bundle to GitHub Pages without running Vite"
          },
          {
            "id": "C",
            "text": "Type-checks the entire TypeScript project and fails the pipeline on type errors without writing compiled `.js` output files"
          },
          {
            "id": "D",
            "text": "Runs all Vitest unit and component tests in headless mode"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "`tsc --noEmit` запускает компилятор TypeScript только для проверки типов (без генерации JS-файлов — сборкой занимается Vite). Если есть ошибка типов, шаг завершается с ошибкой и останавливает CI-пайплайн (Zero Ticket & Week 14)."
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
            "text": "Tailwind automatically enforces WCAG contrast ratios on every hex colour"
          },
          {
            "id": "B",
            "text": "You apply small single-purpose utility classes (like `p-4 rounded-lg`) directly in your markup instead of inventing custom class names in a separate stylesheet"
          },
          {
            "id": "C",
            "text": "Tailwind compiles CSS into WebAssembly so Flexbox runs on the GPU"
          },
          {
            "id": "D",
            "text": "Tailwind replaces HTML tags with custom JavaScript components like `<View>`"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Tailwind CSS — это utility-first подход (Week 2, слайд 14): вместо придумывания классов вроде `.card` и переключения между HTML и CSS-файлом вы применяете готовые утилитарные классы прямо в разметке."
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
        "correct": ["C"],
        "choose": 1,
        "explanation": "Проверяем минимальную ширину для разного числа колонок (паттерн из Week 7, слайд 13): 3 колонки требуют `3×200 + 2×16 = 632px ≤ 650px` (помещаются!), а 4 колонки требуют `4×200 + 3×16 = 848px > 650px` (не помещаются). Итого **`3`** колонки. На экзамене (Number): `3`."
      },
      {
        "num": 3,
        "part": "A",
        "prompt": "In React JSX, what happens if you name a custom component `function profileCard()` (lowercase `p`) and render `<profileCard />`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "React treats `<profileCard />` as a built-in/unknown HTML tag instead of calling your JavaScript function component"
          },
          {
            "id": "B",
            "text": "React automatically capitalizes the first letter during compilation"
          },
          {
            "id": "C",
            "text": "Vite renames the function to `ProfileCard` when bundling"
          },
          {
            "id": "D",
            "text": "It works identically to `<ProfileCard />` as long as TypeScript is enabled"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Имена React-компонентов обязаны начинаться с **заглавной** буквы, иначе JSX воспринимает тег в нижнем регистре как обычный HTML-элемент (Week 3, слайд 7)."
      },
      {
        "num": 4,
        "part": "A",
        "prompt": "What bug exists in the JSX button below? *(Single choice · 2 pts)*",
        "code": "<button onClick={handleLike()}>Like</button>",
        "options": [
          {
            "id": "A",
            "text": "`onClick` must be written in lowercase as `onclick` in JSX"
          },
          {
            "id": "B",
            "text": "Arrow functions are mandatory for every `onClick` handler in React"
          },
          {
            "id": "C",
            "text": "Putting `()` calls `handleLike` immediately during render instead of passing the function to run on click"
          },
          {
            "id": "D",
            "text": "React ignores buttons that do not have a `type=\"button\"` attribute"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "В `onClick={handleLike}` передаётся ссылка на функцию, а `onClick={handleLike()}` вызывает её прямо во время рендера (Week 3, слайд 8). Если функция меняет state, это вызовет бесконечный цикл ре-рендеров!"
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
        "correct": ["C"],
        "choose": 1,
        "explanation": "При `border-box` ширина каждой кнопки уже `120px` (padding и border внутри неё — не прибавляем!). Внешние горизонтальные поля: `10 + 10 = 20px` на кнопку → `140px` на кнопку. Во Flexbox маржины не схлопываются, значит для двух кнопок: `140 × 2 = 280`. Ловушки: `240` (забыли margin), `260` (схлопнули margin), `336` (прибавили padding и border при `border-box`). На экзамене (Number): `280`."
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
            "text": "`react-navigation`"
          },
          {
            "id": "D",
            "text": "`expo-router-web`"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "В React Router v8 всё объединено в один пакет `react-router`. В слайде 7 и методичке Week 4 особо подчёркнуто: туториалы с `react-router-dom` описывают старые версии (v7 и ниже)."
      },
      {
        "num": 7,
        "part": "A",
        "prompt": "Which React Router component navigates in-app without a full page reload AND automatically applies an `.active` CSS class when its destination matches the current URL? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Anchor"
          },
          {
            "id": "B",
            "text": "RouteLink"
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
        "correct": ["D"],
        "choose": 1,
        "explanation": "`<NavLink to=\"/skills\">` работает как `<Link>`, но дополнительно автоматически вешает класс `.active` на ссылку текущей страницы — удобно для принципа UX «Where am I?» (Weeks 4 & 5). На экзамене (Term): `NavLink`."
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
            "text": "useShared"
          },
          {
            "id": "C",
            "text": "createContext"
          },
          {
            "id": "D",
            "text": "useProvider"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "`useContext(LikesContext)` считывает значение из ближайшего провайдера выше по дереву (обычно оборачивается в кастомный хук вроде `useLikes()`) (Week 4). На экзамене (Term): `useContext`."
      },
      {
        "num": 9,
        "part": "A",
        "prompt": "In React Testing Library's recommended query priority, which query method should you reach for **first** to find elements the same way a user and screen reader do? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "querySelector"
          },
          {
            "id": "B",
            "text": "getByTestId"
          },
          {
            "id": "C",
            "text": "getByClassName"
          },
          {
            "id": "D",
            "text": "getByRole"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "Приоритет запросов в React Testing Library (Week 4, слайд 20): 1) `getByRole`, 2) `getByLabelText`, 3) `getByText`, 4) `getByTestId` (крайний случай). По CSS-классам элементы в тестах искать нельзя. На экзамене (Term): `getByRole`."
      },
      {
        "num": 10,
        "part": "A",
        "prompt": "In the testing pyramid from Week 4, which tier has the **fewest** tests because they are the **slowest** and run in a real browser? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "TypeScript compile checks"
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
        "correct": ["B"],
        "choose": 1,
        "explanation": "Пирамида тестирования (Week 4, слайд 19): внизу много быстрых **Unit**-тестов (одна функция), посередине **Component**-тесты (render/click/check в jsdom), а наверху немного медленных **End-to-end** тестов в реальном браузере."
      },
      {
        "num": 11,
        "part": "A",
        "prompt": "During a 5-minute **usability test**, the participant hesitates and asks where to click to open a blog post. What should you do? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Stay quiet, observe what they try next, and write down their actions and surprises — helping ends the test"
          },
          {
            "id": "B",
            "text": "Give them a guided tour of every screen before restarting the timer"
          },
          {
            "id": "C",
            "text": "Ask them whether they like the colour palette and record \"They liked it\""
          },
          {
            "id": "D",
            "text": "Point directly to the button so they can finish the task quickly"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Три правила usability-тестирования (Week 5, слайд 12): дай задачу (не тур), наблюдай и **не подсказывай** («the moment you explain, the test is over»), записывай факты действий, а не субъективные оценки вроде «дизайн чистый»."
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
        "correct": ["A"],
        "choose": 1,
        "explanation": "Классическое правило юзабилити-тестирования (Якоб Нильсен, Week 5, слайд 12): **5 человек** выявляют большинство крупных проблем интерфейса. На экзамене (Number): `5`."
      },
      {
        "num": 13,
        "part": "A",
        "prompt": "How do **UX (User Experience)** and **UI (User Interface)** differ? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "UX applies only to mobile apps while UI applies only to web browsers"
          },
          {
            "id": "B",
            "text": "UX is written in JavaScript while UI is written only in HTML"
          },
          {
            "id": "C",
            "text": "UI comes before UX because visual polish fixes broken user flows"
          },
          {
            "id": "D",
            "text": "UX focuses on whether users can accomplish their goals smoothly (success, time, errors), while UI focuses on what users see and touch (layout, typography, colours, control states)"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "UX отвечает на вопрос «может ли пользователь сделать то, зачем пришёл?» (измеряется успехом, временем, ошибками), а UI — «что он видит и нажимает» (вёрстка, цвета, состояния). Красивый UI может провалить UX (Week 5, слайд 6)."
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
        "correct": ["B"],
        "choose": 1,
        "explanation": "Контролируемый инпут вызывает `setName` и перерисовывает компонент на **каждое** нажатие клавиши (Week 6, слайд 10). 5 букв = **5** дополнительных ре-рендеров (ловушки: `0` — это для uncontrolled, `6` — если прибавить исходный mount-рендер). На экзамене (Number): `5`."
      },
      {
        "num": 15,
        "part": "A",
        "prompt": "Which React input event fires when a user **leaves** (unfocuses) a form field, making it the ideal moment to mark `touched[field] = true` and reveal a validation error? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "onLeave"
          },
          {
            "id": "B",
            "text": "onFocus"
          },
          {
            "id": "C",
            "text": "onBlur"
          },
          {
            "id": "D",
            "text": "onChange"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "`onBlur` срабатывает в момент потери фокуса полем ввода — пользователь считает, что закончил ввод, и теперь подсказка об ошибке уместна (Week 6, слайд 15). На экзамене (Term): `onBlur`."
      },
      {
        "num": 16,
        "part": "A",
        "prompt": "Which of the following are good practices for **accessible form error handling**? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Keep what the user typed and keep the Submit button enabled so clicking it can reveal missing fields"
          },
          {
            "id": "B",
            "text": "Replace visible `<label>` elements with `placeholder` text to keep the form minimal"
          },
          {
            "id": "C",
            "text": "Indicate invalid fields solely with a red border and the generic message \"Invalid input\""
          },
          {
            "id": "D",
            "text": "Reset every input back to an empty string whenever any validation rule fails"
          },
          {
            "id": "E",
            "text": "Link the error message to the input with `aria-describedby` and mark the field with `aria-invalid=\"true\"`"
          }
        ],
        "correct": ["A", "E"],
        "choose": 2,
        "explanation": "Доступные ошибки форм (Week 6, слайд 16): видимый `<label htmlFor>` (placeholder не заменяет label!), `aria-invalid=\"true\"`, `aria-describedby`, понятное сообщение «как исправить», сохранение введённого текста и активная кнопка Submit."
      },
      {
        "num": 17,
        "part": "A",
        "prompt": "Why does Week 6 recommend computing validation `errors` by calling a pure `validate(values)` function during render instead of storing `errors` in `useState({})`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Storing objects in `useState` causes a compile error in TypeScript"
          },
          {
            "id": "B",
            "text": "React forbids calling `useState` more than twice in the same form component"
          },
          {
            "id": "C",
            "text": "Pure functions automatically submit the form over HTTPS"
          },
          {
            "id": "D",
            "text": "Derived errors are always synchronized with the latest `values` and can never go stale, and the pure function is trivially unit-testable without a DOM"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "«Store the minimum, derive the rest» (Weeks 6 & 7): хранение `errors` в отдельном `useState` — частый источник рассинхронизации (устаревшие ошибки). Чистая функция `validate(values)` вычисляет актуальные ошибки на каждом рендере и тестируется за миллисекунды без браузера."
      },
      {
        "num": 18,
        "part": "A",
        "prompt": "What is a major benefit of pairing **Zod** with TypeScript (`type Values = z.infer<typeof schema>`)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Zod removes the need for `<label>` tags and `aria-describedby`"
          },
          {
            "id": "B",
            "text": "Validation rules and TypeScript types come from one schema so they cannot disagree, and the same schema can run on the server too"
          },
          {
            "id": "C",
            "text": "Zod automatically encrypts form fields before sending them over HTTP"
          },
          {
            "id": "D",
            "text": "Zod compiles TypeScript directly to native Android Kotlin code"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Zod-схема описывает правила валидации в одном месте, выводит TypeScript-тип через `z.infer<typeof schema>` (правила и типы никогда не расходятся) и может переиспользоваться на сервере (Week 6, слайд 21)."
      },
      {
        "num": 19,
        "part": "A",
        "prompt": "In the Week 7 project architecture, which folder is meant for **pure helper/validation functions** along with their `*.test.ts` files (such as `validateRegistration.ts`)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`src/styles/`"
          },
          {
            "id": "B",
            "text": "`src/components/ui/`"
          },
          {
            "id": "C",
            "text": "`src/pages/`"
          },
          {
            "id": "D",
            "text": "`src/lib/`"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "Структура папок из Week 7 (слайд 7): `src/lib/` — чистые функции и их unit-тесты; `src/pages/` — компоненты маршрутов; `src/components/ui/` — компоненты дизайн-системы на токенах; `src/data/` — типизированные массивы; `src/context/` — провайдеры."
      },
      {
        "num": 20,
        "part": "A",
        "prompt": "In vanilla JavaScript (Week 2), which pair of DOM methods was used to locate a button on the page and react when the user clicks it? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`StyleSheet.create` and `onPress`"
          },
          {
            "id": "B",
            "text": "`React.createElement` and `useState`"
          },
          {
            "id": "C",
            "text": "`document.querySelector` and `addEventListener`"
          },
          {
            "id": "D",
            "text": "`window.fetch` and `JSON.parse`"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "На 2-й неделе интерактивность в чистом JS строилась через `document.querySelector(...)` (найти элемент) и `addEventListener('click', ...)` (реагировать на клик без перезагрузки страницы)."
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
            "text": "InputField"
          },
          {
            "id": "D",
            "text": "FormInput"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "В React Native аналогом HTML `<input>` является `<TextInput value={...} onChangeText={...} />` (Weeks 8–9). На экзамене (Term): `TextInput`."
      },
      {
        "num": 22,
        "part": "B",
        "prompt": "Which of the following statements accurately describe **Expo Router** file-based navigation? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`app/_layout.tsx` wraps screens in that directory and commonly renders `<Stack />` for headers and Back navigation"
          },
          {
            "id": "B",
            "text": "`app/+not-found.tsx` automatically renders for `/events/banana` even when `app/events/[id].tsx` exists"
          },
          {
            "id": "C",
            "text": "Expo Router's `<Link>` uses the `to` prop just like React Router instead of `href`"
          },
          {
            "id": "D",
            "text": "Pushing a new screen onto a Stack keeps the underlying screens mounted, preserving their scroll position and state on Back"
          },
          {
            "id": "E",
            "text": "Creating `app/events/[id].tsx` defines a dynamic route matching paths like `/events/3`"
          }
        ],
        "correct": ["A", "D", "E"],
        "choose": 3,
        "explanation": "Expo Router (Week 9, слайды 5–8): `_layout.tsx` возвращает `<Stack />`, `[id].tsx` создаёт динамический маршрут, а push в стек оставляет нижние экраны смонтированными. Ложные: `/events/banana` попадает в `[id].tsx`, а `<Link>` в Expo Router принимает `href`, а не `to`."
      },
      {
        "num": 23,
        "part": "B",
        "prompt": "In **Expo Router**, which hook replaces React Router's `useParams()` to read dynamic route parameters like `id` inside `app/events/[id].tsx`? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "useRouteParams"
          },
          {
            "id": "B",
            "text": "useLocalSearchParams"
          },
          {
            "id": "C",
            "text": "usePathArgs"
          },
          {
            "id": "D",
            "text": "useParams"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "В Expo Router вместо `useParams()` из React Router используется хук `useLocalSearchParams()` (Week 9, слайд 7). Параметр по-прежнему приходит строкой! На экзамене (Term): `useLocalSearchParams`."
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
        "correct": ["A"],
        "choose": 1,
        "explanation": "При `width = 768 ≥ 600` получаем `cols = 2` колонки (Week 9, слайд 15). 8 карточек по 2 в ряд дают `8 ÷ 2 = 4` строки! Ловушка: ответить `2` (число колонок вместо числа строк) или `8` (забыв условие `>= 600`). На экзамене (Number): `4`."
      },
      {
        "num": 25,
        "part": "B",
        "prompt": "A chat input sits at the bottom of a React Native screen and gets hidden behind the on-screen keyboard when the user taps it. Which React Native component solves this? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`StatusBar`"
          },
          {
            "id": "B",
            "text": "`Pressable`"
          },
          {
            "id": "C",
            "text": "`ScrollView`"
          },
          {
            "id": "D",
            "text": "`KeyboardAvoidingView`"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "На телефоне экранная клавиатура закрывает половину экрана; чтобы нижние поля ввода поднимались над клавиатурой, их оборачивают в `KeyboardAvoidingView` (Week 9, слайд 12)."
      },
      {
        "num": 26,
        "part": "B",
        "prompt": "How does Expo allow the **same** React Native project (`iwamad-mobile`) to be published as a web page on GitHub Pages? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "By asking every website visitor to install Expo Go as a browser plugin"
          },
          {
            "id": "B",
            "text": "By converting TypeScript into Swift and running Xcode in the browser"
          },
          {
            "id": "C",
            "text": "Via `react-native-web`, which translates React Native components like `<View>` and `<Text>` into browser DOM elements during web export"
          },
          {
            "id": "D",
            "text": "By running an Android emulator inside the user's web browser"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "`react-native-web` транслирует примитивы React Native (`<View>`, `<Text>`) в браузерные `<div>` и DOM-элементы, позволяя экспортировать тот же проект в статический сайт для GitHub Pages (Week 8, слайды 13–14)."
      },
      {
        "num": 27,
        "part": "C",
        "prompt": "How does **Axios** differ from the built-in browser `fetch()` API? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Axios automatically rejects on HTTP 404/500 responses and automatically parses JSON response bodies"
          },
          {
            "id": "B",
            "text": "Axios replaces TanStack Query by managing shared cross-screen React caches and `isPending` hooks"
          },
          {
            "id": "C",
            "text": "Axios is built into the browser so nothing needs to be installed via npm"
          },
          {
            "id": "D",
            "text": "Axios bypasses browser CORS restrictions automatically"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Сравнение из Week 10 (слайд 11): Axios — это HTTP-клиент (как и `fetch`), но в отличие от `fetch`, Axios сам кидает ошибку при статусах 404/500 и сам парсит JSON. При этом кэш и состояния загрузки он не ведёт — это задача TanStack Query."
      },
      {
        "num": 28,
        "part": "C",
        "prompt": "After `const response = await fetch(url)`, which boolean property on `response` is `true` only when the HTTP status code is in the `200–299` range? *(Term · 3 pts)*",
        "code": "if (!response.________) {\n  throw new Error(`HTTP ${response.status}`);\n}",
        "options": [
          {
            "id": "A",
            "text": "success"
          },
          {
            "id": "B",
            "text": "valid"
          },
          {
            "id": "C",
            "text": "statusOk"
          },
          {
            "id": "D",
            "text": "ok"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "`response.ok` возвращает `true` для успешных статусов `2xx` (200–299) и `false` для 404/500. Проверка `if (!response.ok)` обязательна при работе с `fetch` (Week 10, слайд 12). На экзамене (Term): `ok`."
      },
      {
        "num": 29,
        "part": "C",
        "prompt": "Which of the following are strict rules of valid **JSON** syntax? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`JSON.parse` automatically converts `\"2\"` into the number `2`"
          },
          {
            "id": "B",
            "text": "Single quotes (`'title'`) are valid for keys and strings"
          },
          {
            "id": "C",
            "text": "Object keys and string values must use double quotes (`\"`)"
          },
          {
            "id": "D",
            "text": "Comments (`//`, `/* */`) and trailing commas after the last item are forbidden"
          },
          {
            "id": "E",
            "text": "JavaScript `Date` objects are a native JSON value type"
          }
        ],
        "correct": ["C", "D"],
        "choose": 2,
        "explanation": "JSON — строгий текстовый формат (Week 10, слайд 7): только двойные кавычки, без комментариев и без висячей запятой (trailing comma) после последнего элемента. Даты остаются строками, а `\"2\"` при парсинге остаётся строкой `\"2\"`."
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
        "correct": ["B"],
        "choose": 1,
        "explanation": "По умолчанию в TanStack Query `gcTime` равен **`5`** минутам (`300_000` мс) после размонтирования последнего экрана (Week 10, слайд 15). Ловушки: `0` (default `staleTime`), `1` (`staleTime` с практики), `10` (кэш GitHub Pages). На экзамене (Number): `5`."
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
            "text": "toString"
          },
          {
            "id": "C",
            "text": "serialize"
          },
          {
            "id": "D",
            "text": "encode"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "`AsyncStorage` принимает только строки, поэтому массив `ids` сериализуют через `JSON.stringify(ids)`, а обратно читают через `JSON.parse(text)` (Week 11, слайд 7). На экзамене (Term): `stringify`."
      },
      {
        "num": 32,
        "part": "C",
        "prompt": "Why does the code below crash on a user's **very first launch** of the app? *(Single choice · 2 pts)*",
        "code": "const ids = JSON.parse(await AsyncStorage.getItem(KEY));\nconst isSaved = ids.includes(eventId);",
        "options": [
          {
            "id": "A",
            "text": "On first launch `getItem` returns `null`, `JSON.parse(null)` returns `null`, and calling `null.includes(...)` throws a TypeError"
          },
          {
            "id": "B",
            "text": "`includes()` does not exist on arrays returned by `JSON.parse`"
          },
          {
            "id": "C",
            "text": "`JSON.parse` cannot parse arrays of numbers"
          },
          {
            "id": "D",
            "text": "`AsyncStorage.getItem` throws a 404 error if the key does not exist yet"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Баг №3 из Week 11 (слайд 9): при первом запуске ключа нет → `getItem` возвращает `null` → `JSON.parse(null)` даёт `null` → `ids.includes(...)` падает с ошибкой. Нужен фоллбэк: `text ? JSON.parse(text) : []`."
      },
      {
        "num": 33,
        "part": "C",
        "prompt": "Your event details screen fetches optional public holidays from a third-party API (`date.nager.at`). What does **\"fail soft\"** mean if that third-party API goes down? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Replace the entire event details screen with a fatal crash screen"
          },
          {
            "id": "B",
            "text": "Retry the third-party API infinitely in a tight `while` loop until it recovers"
          },
          {
            "id": "C",
            "text": "Display a small fallback note (e.g. \"Holidays unavailable\") while keeping the main event details visible and usable"
          },
          {
            "id": "D",
            "text": "Delete the user's locally saved events from `AsyncStorage`"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "Принцип «fail soft» (Week 11, слайд 14): сбой второстепенного внешнего API (праздники) не должен ломать главный контент экрана (информацию о событии)."
      },
      {
        "num": 34,
        "part": "C",
        "prompt": "What two prerequisites must a mobile app obtain before a backend server can send it remote **push notifications** while the app is closed? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "The user's notification permission and a device push token (e.g. Expo / FCM / APNs token) registered with the backend"
          },
          {
            "id": "B",
            "text": "The user's plain-text password and a GitHub Pages URL"
          },
          {
            "id": "C",
            "text": "A `FlatList` component and `staleTime: 0`"
          },
          {
            "id": "D",
            "text": "An open WebSocket connection and `AsyncStorage` encryption"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Для удалённых push-уведомлений (Week 12) приложение обязано запросить разрешение у пользователя и получить уникальный push-токен устройства (Expo Push Token / FCM / APNs), который передаётся на сервер."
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
            "text": "500"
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
        "correct": ["D"],
        "choose": 1,
        "explanation": "Пользователь аутентифицирован (токен валидный), но не имеет прав (авторизации) на это действие → **`403 Forbidden`**. `401` возвращается, когда клиент вообще не вошёл или токен недействителен (Weeks 10 & 13). На экзамене (Number): `403`."
      },
      {
        "num": 36,
        "part": "D",
        "prompt": "Which of the following statements about **client-side vs. server-side security** are true? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Client-side Zod validation eliminates the need for backend authorization checks"
          },
          {
            "id": "B",
            "text": "Environment variables prefixed with `VITE_` or `EXPO_PUBLIC_` are bundled into the client app and are visible to anyone"
          },
          {
            "id": "C",
            "text": "Client-side validation can be bypassed via DevTools or `curl`, so the server must always revalidate incoming requests"
          },
          {
            "id": "D",
            "text": "Using HTTPS protects a backend from SQL injection vulnerabilities"
          },
          {
            "id": "E",
            "text": "Hiding an admin button in React guarantees nobody can call the admin API endpoint"
          }
        ],
        "correct": ["B", "C"],
        "choose": 2,
        "explanation": "Клиентский код полностью под контролем пользователя: его можно обойти через DevTools/`curl`, а переменные `VITE_*` / `EXPO_PUBLIC_*` вшиваются в открытый бандл (Weeks 6, 11, 13). HTTPS шифрует трафик, но не защищает от SQL-инъекций и отсутствия проверок на сервере."
      },
      {
        "num": 37,
        "part": "D",
        "prompt": "What is the primary defense against **SQL Injection** when a backend queries a relational database using user-supplied input? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Encoding the SQL query in Base64 inside a JWT"
          },
          {
            "id": "B",
            "text": "Enabling `box-sizing: border-box` and `HttpOnly` cookies"
          },
          {
            "id": "C",
            "text": "Using parameterized queries (prepared statements) so user input is always treated as data, never executable SQL"
          },
          {
            "id": "D",
            "text": "Calling `.trim()` on the input string in the browser before submitting the form"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "SQL-инъекция возникает при склейке пользовательского ввода напрямую в SQL-строку. Главная защита — параметризованные запросы (prepared statements), где данные отделены от структуры SQL-команды (Week 13)."
      },
      {
        "num": 38,
        "part": "D",
        "prompt": "What is the name of the special Git configuration file (without the leading dot, or with it — e.g. `.________`) that tells Git not to track files like `.env`, `node_modules/`, or private keys? *(Term · 3 pts)*",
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
            "text": ".gitconfig"
          },
          {
            "id": "D",
            "text": ".envignore"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Файл `.gitignore` перечисляет шаблоны файлов и папок (`.env`, `node_modules/`, ключи), которые Git должен игнорировать, чтобы они случайно не попали в публичный репозиторий (Weeks 1 & 13). На экзамене (Term): `.gitignore` (или `gitignore`)."
      },
      {
        "num": 39,
        "part": "D",
        "prompt": "In web performance auditing (Core Web Vitals / Lighthouse), what does **CLS (Cumulative Layout Shift)** measure? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "The total time spent downloading JavaScript from the CDN"
          },
          {
            "id": "B",
            "text": "The contrast ratio between foreground text and background colour"
          },
          {
            "id": "C",
            "text": "How many kilobytes of CSS are unused on initial load"
          },
          {
            "id": "D",
            "text": "How much visible page content unexpectedly jumps around while the page loads (e.g. images loading without reserved dimensions)"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "CLS (Cumulative Layout Shift) измеряет визуальную стабильность страницы — насколько сильно «прыгает» макет при догрузке картинок, шрифтов или баннеров без заранее заданных размеров (Week 14)."
      },
      {
        "num": 40,
        "part": "D",
        "prompt": "When is React's `useMemo` hook actually helpful for performance? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "When replacing `useState` so the component never triggers any re-renders"
          },
          {
            "id": "B",
            "text": "When fetching remote API data instead of TanStack Query"
          },
          {
            "id": "C",
            "text": "When caching the result of an genuinely expensive computation (such as filtering/sorting thousands of records) so it does not rerun on unrelated re-renders"
          },
          {
            "id": "D",
            "text": "When persisting state across browser refreshes in `localStorage`"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "`useMemo` кэширует результат дорогостоящих вычислений между рендерами, пока не изменились его зависимости. Использовать его везде без замеров бессмысленно — он не хранит данные на диске и не заменяет `useState` или TanStack Query (Week 14)."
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
            "text": "Static content cannot contain hyperlinks or images"
          },
          {
            "id": "B",
            "text": "In an interactive app, the user acts, the system visibly responds, and application state changes — rather than one-way reading"
          },
          {
            "id": "C",
            "text": "Interactive apps never use CSS stylesheets"
          },
          {
            "id": "D",
            "text": "Interactive apps must be written in Kotlin or Swift, whereas static content uses HTML"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Определение из Week 1 (слайд 11): статический контент передаёт информацию в одну сторону (пользователь только читает), а в интерактивном приложении пользователь действует → система отвечает → состояние меняется."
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
        "correct": ["C"],
        "choose": 1,
        "explanation": "`box-sizing: border-box` включает `padding` и `border` внутрь заданных `width`/`height`, что избавляет от неожиданных переполнений макета (в отличие от дефолтного `content-box`) (Week 2). На экзамене (Term): `border-box`."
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
        "correct": ["A"],
        "choose": 1,
        "explanation": "Ширина контента внутри padding: `500 − 20×2 = 460px`. Между 3 детьми 2 промежутка `gap`: `460 − 10×2 = 440px`. Сумма долей `2 + 1 + 1 = 4` → 1 доля = `110px`. Первый ребёнок (`flex: 2`) = **`220`**. Ловушки: `110` (это `flex: 1`), `230` (забыли gap), `250` (просто `500 ÷ 2`). На экзамене (Number): `220`."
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
        "correct": ["D"],
        "choose": 1,
        "explanation": "4 колонки × 3 строки = **`12`** ячеек сетки (Week 2, слайд 9). Частая ошибка по невнимательности — сложить `4 + 3 = 7`. На экзамене (Number): `12`."
      },
      {
        "num": 5,
        "part": "A",
        "prompt": "How do data and user events flow between parent and child components in React? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Components share data only by reading global DOM `id` attributes"
          },
          {
            "id": "B",
            "text": "Data flows down from parent to child through read-only props; events flow back up via callback functions passed as props"
          },
          {
            "id": "C",
            "text": "Data flows upward from child to parent through JSX attributes"
          },
          {
            "id": "D",
            "text": "Children freely mutate their received props object so the parent updates automatically"
          }
        ],
        "correct": ["B"],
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
        "correct": ["B"],
        "choose": 1,
        "explanation": "В отличие от `setCount(count + 2)`, функциональный апдейтер `(c) => c + 2` получает актуальное значение из очереди обновлений на каждом шаге: `5 → 7 → 9 → 11`! Ловушка — `7` (спутать с обычным `setCount(count + 2)`). На экзамене (Number): `11`."
      },
      {
        "num": 7,
        "part": "A",
        "prompt": "Which React function is called in Step 1 of the Context API to define a typed shared-state channel (e.g. `________<LikesValue | null>(null)`)? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "provideContext"
          },
          {
            "id": "B",
            "text": "makeContext"
          },
          {
            "id": "C",
            "text": "createContext"
          },
          {
            "id": "D",
            "text": "useContext"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "Три шага Context API (Week 4, слайд 14): 1) Create — `createContext(...)`, 2) Provide — обернуть дерево провайдером, 3) Consume — прочитать через `useContext(...)`. На экзамене (Term): `createContext`."
      },
      {
        "num": 8,
        "part": "A",
        "prompt": "When writing a Vitest + React Testing Library test for a protected route (`/drafts`), why do you wrap the app in `<MemoryRouter initialEntries={['/drafts']}>` instead of `<BrowserRouter>`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`BrowserRouter` only works with class components, not function components"
          },
          {
            "id": "B",
            "text": "`MemoryRouter` automatically signs the user in so tests always pass"
          },
          {
            "id": "C",
            "text": "`MemoryRouter` stores navigation history in memory and lets the test start directly at `/drafts` without touching the real browser address bar"
          },
          {
            "id": "D",
            "text": "`BrowserRouter` cannot render `<Navigate />` redirects"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "`<MemoryRouter initialEntries={['/drafts']}>` (Week 7, слайд 17) держит историю маршрутов в памяти и позволяет тесту в `jsdom` сразу открыть защищённый URL `/drafts` и проверить редирект на `/signin`."
      },
      {
        "num": 9,
        "part": "A",
        "prompt": "Why does Week 4 warn that *\"a test with no Act and no real Assert proves nothing\"*? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Tests without `expect()` automatically delete the component from `src/`"
          },
          {
            "id": "B",
            "text": "Vitest refuses to execute any test file that does not import `userEvent`"
          },
          {
            "id": "C",
            "text": "`render()` never mounts JSX unless `userEvent.click()` is called first"
          },
          {
            "id": "D",
            "text": "Merely calling `render(<LikeButton />)` without simulating user interaction (`userEvent.click`) and asserting visible output (`expect(...)`) can still pass even when clicking the button is completely broken"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "Анатомия компонентного теста — **Arrange / Act / Assert** (Weeks 4 & 7). Тест, который невозможно заставить упасть (например, без действия пользователя и проверки видимого результата), ничего не доказывает."
      },
      {
        "num": 10,
        "part": "A",
        "prompt": "Which CSS function reads a design-system custom property defined in `tokens.css` (e.g. `background: ________(--color-primary);`)? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "get"
          },
          {
            "id": "B",
            "text": "var"
          },
          {
            "id": "C",
            "text": "token"
          },
          {
            "id": "D",
            "text": "css"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "CSS custom properties (дизайн-токены из `tokens.css`) считываются функцией `var(--color-primary)` (Week 5, слайд 16). На экзамене (Term): `var`."
      },
      {
        "num": 11,
        "part": "A",
        "prompt": "In a layered **design system** (`Tokens → Components → Patterns → Pages`), why should components never contain raw hex values like `#1d4ed8`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "CSS custom properties execute faster than hex values on the GPU"
          },
          {
            "id": "B",
            "text": "Browsers deprecate 6-digit hex codes inside React `.tsx` files"
          },
          {
            "id": "C",
            "text": "TypeScript throws a compile error if a `#` character appears in CSS"
          },
          {
            "id": "D",
            "text": "Using tokens exclusively means editing one token updates every component automatically and enables a dark theme simply by swapping token values"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "Дизайн-система строится снизу вверх от токенов (Week 5, слайды 15–16). Когда компоненты используют только `var(--...)`, смена одного токена обновляет всё приложение, а тёмная тема сводится к переопределению значений тех же имён токенов."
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
        "correct": ["C"],
        "choose": 1,
        "explanation": "Для обычного текста 16px порог строго `≥ 4.5 : 1` (Week 5, слайды 17–18). `2.5` (fail), `3.1` (хватает только для крупного текста `3:1`), `4.4` (не дотягивает 0.1!), `6.7` (pass). Проходит ровно **`1`** пара! На экзамене (Number): `1`."
      },
      {
        "num": 13,
        "part": "A",
        "prompt": "When choosing between **controlled** and **uncontrolled** inputs in React (Week 6), what is the key deciding question? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Whether the app is deployed to GitHub Pages or Vercel"
          },
          {
            "id": "B",
            "text": "Whether the project uses TypeScript or plain JavaScript"
          },
          {
            "id": "C",
            "text": "Whether you need the input's value on every keystroke before the user submits (e.g. live counters, instant formatting, live validation)"
          },
          {
            "id": "D",
            "text": "Whether the form has a `<button>` inside `<form>`"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "Оба подхода являются правильным React (Week 6, слайд 10). Если значение нужно до отправки (живой поиск, счётчик символов, форматирование) — берём controlled; если достаточно прочитать один раз при submit через `FormData` или `ref` (без ре-рендеров на каждый символ) — uncontrolled."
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
            "text": "cancelSubmit"
          },
          {
            "id": "C",
            "text": "blockReload"
          },
          {
            "id": "D",
            "text": "preventDefault"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "`event.preventDefault()` отменяет стандартное поведение браузера при отправке формы (перезагрузку страницы) (Week 6, слайды 7 и 9). `stopPropagation()` лишь останавливает всплытие события. На экзамене (Term): `preventDefault`."
      },
      {
        "num": 15,
        "part": "A",
        "prompt": "A requirement says **\"password must be at least 8 characters\"**. What bug is in the check below? *(Single choice · 2 pts)*",
        "code": "if (values.password.length <= 8) {\n  errors.password = 'Use at least 8 characters';\n}",
        "options": [
          {
            "id": "A",
            "text": "It uses `<= 8` instead of `< 8`, so an exact 8-character password like `\"almaty26\"` is falsely rejected"
          },
          {
            "id": "B",
            "text": "It checks `.length` instead of `.size`"
          },
          {
            "id": "C",
            "text": "It allows empty strings to pass validation"
          },
          {
            "id": "D",
            "text": "It fails to reject 7-character passwords"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Граничный баг из Week 6 (слайды 13 и 17): «at least 8» обязано принимать ровно 8 символов. Оператор `<= 8` ошибочно бракует пароль длины 8 — правильно `< 8`."
      },
      {
        "num": 16,
        "part": "A",
        "prompt": "In a React form, how do you control a **checkbox** (`<input type=\"checkbox\" />`)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Checkboxes cannot be controlled in React and must always use `FormData`"
          },
          {
            "id": "B",
            "text": "With `value={accepted}` and `e.target.value`"
          },
          {
            "id": "C",
            "text": "With the boolean `checked` prop (not `value`) and `onChange={(e) => setAccepted(e.target.checked)}`"
          },
          {
            "id": "D",
            "text": "With `selected={accepted}` and `onClick`"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "Тонкая деталь из Week 6 (слайд 8): текстовые поля используют `value`, а чекбокс (`type=\"checkbox\"`) контролируется через булев проп `checked` и `e.target.checked`."
      },
      {
        "num": 17,
        "part": "A",
        "prompt": "According to the course's **state-placement guide** (Weeks 4 & 7), which of the following classifications are correct? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Data owned by a remote API (such as events or weather) belongs in TanStack Query"
          },
          {
            "id": "B",
            "text": "Whether a single dropdown menu is open belongs in local `useState` inside that component"
          },
          {
            "id": "C",
            "text": "Form validation error messages should be stored in a separate `useState` object alongside form values"
          },
          {
            "id": "D",
            "text": "Shared state like theme or signed-in user should be prop-drilled manually through every intermediate component"
          },
          {
            "id": "E",
            "text": "Which item detail screen is currently open (e.g. `/events/2`) belongs in the URL"
          }
        ],
        "correct": ["A", "B", "E"],
        "choose": 3,
        "explanation": "Лестница выбора места состояния (Week 7, слайд 12): локальное UI-состояние → `useState`; данные сервера → TanStack Query; что сейчас открыто на экране → URL. Ошибки формы не хранят в `useState` (их вычисляют на лету), а для далёких компонентов используют Context вместо prop drilling."
      },
      {
        "num": 18,
        "part": "A",
        "prompt": "Two sibling components — a seat counter and a ticket booking form — both need the same `seatsLeft` number. What is the simplest, most idiomatic React solution? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Lift the `useState` up to their closest common parent and pass the value and updater down as props"
          },
          {
            "id": "B",
            "text": "Duplicate `useState` in both siblings and sync them with `localStorage`"
          },
          {
            "id": "C",
            "text": "Install Redux Toolkit immediately for that single integer"
          },
          {
            "id": "D",
            "text": "Store `seatsLeft` inside `tokens.css` as a CSS variable"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Вторая ступень лестницы из Week 7 (слайд 12): если одно состояние нужно двум соседним компонентам (siblings), его поднимают в ближайшего общего родителя (lifting state up), не усложняя код лишними библиотеками."
      },
      {
        "num": 19,
        "part": "A",
        "prompt": "What makes a **Progressive Web App (PWA)** special among web-based applications (Week 1)? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "It requires writing two completely separate codebases in Kotlin and Swift"
          },
          {
            "id": "B",
            "text": "It compiles HTML directly into an iOS `.ipa` binary reviewed by Apple"
          },
          {
            "id": "C",
            "text": "It automatically grants unrestricted Bluetooth and low-level hardware access on every phone"
          },
          {
            "id": "D",
            "text": "It runs via a URL in the browser, yet can be installed to a device's home screen and add offline capabilities without going through an app store"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "PWA (Week 1, слайды 16–18) остаётся веб-приложением по URL, но может устанавливаться из браузера как нативное приложение и поддерживать офлайн-работу (с дополнительной настройкой)."
      },
      {
        "num": 20,
        "part": "A",
        "prompt": "In CSS layout, what happens when you add `padding` to a box versus adding `margin`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`padding` and `margin` produce identical visual results when a `border` is present"
          },
          {
            "id": "B",
            "text": "`padding` adds space **inside** the border (showing the element's background), whereas `margin` adds transparent space **outside** the border between neighboring elements"
          },
          {
            "id": "C",
            "text": "`margin` adds space inside the border while `padding` adds space outside the border"
          },
          {
            "id": "D",
            "text": "`margin` is included inside `box-sizing: border-box` while `padding` is excluded"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "CSS Box Model (Week 2, слайд 7): `content → padding (внутри границы) → border → margin (снаружи границы)`. `margin` никогда не входит в `border-box`."
      },
      {
        "num": 21,
        "part": "B",
        "prompt": "Which fundamental React Native layout container component replaces HTML's `<div>`? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Container"
          },
          {
            "id": "B",
            "text": "Div"
          },
          {
            "id": "C",
            "text": "Box"
          },
          {
            "id": "D",
            "text": "View"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "`<View>` — базовый контейнер разметки в React Native, заменяющий HTML-тег `<div>` (Week 8, слайд 10). На экзамене (Term): `View`."
      },
      {
        "num": 22,
        "part": "B",
        "prompt": "Which of the following statements accurately compare the **Android** and **iOS** native ecosystems? *(Multiple choice · 3 pts · Choose 2)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Android's modern native stack is Kotlin + Jetpack Compose, while iOS's is Swift + SwiftUI"
          },
          {
            "id": "B",
            "text": "Xcode and the iOS Simulator run on macOS only, whereas Android Studio and the Android Emulator run on Windows, macOS, and Linux"
          },
          {
            "id": "C",
            "text": "iOS allows direct `.apk` sideloading from any website without Apple review"
          },
          {
            "id": "D",
            "text": "React Native forces teams to maintain two completely separate Kotlin and Swift UI codebases"
          },
          {
            "id": "E",
            "text": "Android Studio is exclusive to Linux and macOS and does not run on Windows"
          }
        ],
        "correct": ["A", "B"],
        "choose": 2,
        "explanation": "Таблица из Week 8 (слайд 5): Android — Kotlin/Jetpack Compose, Android Studio и Emulator работают на любой ОС, возможна прямая установка APK; iOS — Swift/SwiftUI, Xcode и Simulator только на macOS, App Store с проверкой человеком."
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
        "correct": ["A"],
        "choose": 1,
        "explanation": "Сначала вычитаем фиксированный хедер: `800 − 80 = 720`. Оставшееся место делится в отношении `3 : 1` (всего 4 доли): `720 ÷ 4 = 180` на долю. Высота body (`flex: 3`) = `3 × 180 = 540`! Ловушки: `600` (забыли вычесть хедер `800×3/4`), `180` (высота bottom bar). На экзамене (Number): `540`."
      },
      {
        "num": 24,
        "part": "B",
        "prompt": "Which `<Pressable>` prop expands the tappable touch area around a small icon button (e.g. a 24×24 close `×` icon) without enlarging its visible layout box? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "tapMargin"
          },
          {
            "id": "B",
            "text": "hitSlop"
          },
          {
            "id": "C",
            "text": "touchPadding"
          },
          {
            "id": "D",
            "text": "safeArea"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Проп `hitSlop` у `<Pressable>` (Week 9, слайд 10) невидимо расширяет зону касания вокруг маленькой иконки до комфортных 44pt, не ломая визуальную вёрстку. На экзамене (Term): `hitSlop`."
      },
      {
        "num": 25,
        "part": "B",
        "prompt": "Why do smooth swipe-to-delete and drag gestures in React Native rely on **Gesture Handler** and **Reanimated** instead of running every touch frame in plain React state? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "React Native's `<Pressable>` does not support `onPress` without Reanimated installed"
          },
          {
            "id": "B",
            "text": "Reanimated is required to make `AsyncStorage` work offline"
          },
          {
            "id": "C",
            "text": "Plain JavaScript cannot add or subtract coordinates in TypeScript"
          },
          {
            "id": "D",
            "text": "They process touch tracking and animations on the native UI thread at 60–120 fps, so the row follows the finger smoothly even while JavaScript is busy"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "Палец движется 60–120 раз в секунду: если гнать каждый кадр через JS-поток и `useState`, жест будет тормозить. Gesture Handler и Reanimated работают на нативном **UI-потоке** (Week 11, слайд 16)."
      },
      {
        "num": 26,
        "part": "B",
        "prompt": "In React Native's **New Architecture** (Week 8), what are the roles of **Fabric** and **TurboModules**? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Fabric caches HTTP responses, and TurboModules encrypt `AsyncStorage`"
          },
          {
            "id": "B",
            "text": "Fabric is the synchronous UI renderer, and TurboModules lazily load native device modules only when the app actually uses them"
          },
          {
            "id": "C",
            "text": "Fabric replaces TypeScript with Dart, and TurboModules compile iOS apps on Windows"
          },
          {
            "id": "D",
            "text": "Fabric is a cloud build server, and TurboModules are CSS utility classes"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "В New Architecture React Native (Week 8, слайд 9): **JSI** обеспечивает прямые вызовы, **Fabric** — новый рендерер с синхронными обновлениями UI, а **TurboModules** подгружают нативные модули лениво (только при обращении), ускоряя старт приложения."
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
        "correct": ["C"],
        "choose": 1,
        "explanation": "Статус **`304 Not Modified`** (семейство `3xx`, Week 10, слайд 6) сообщает браузеру: файл не изменился, используй локальную копию из кэша. `204` — No Content (успех без тела, например после DELETE), `301` — постоянный редирект. На экзамене (Number): `304`."
      },
      {
        "num": 28,
        "part": "C",
        "prompt": "Which TanStack Query wrapper component must wrap your app root (e.g. in `app/_layout.tsx`) to supply a `QueryClient` instance to every `useQuery` hook below it? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "CacheProvider"
          },
          {
            "id": "B",
            "text": "QueryProvider"
          },
          {
            "id": "C",
            "text": "TanStackProvider"
          },
          {
            "id": "D",
            "text": "QueryClientProvider"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "`<QueryClientProvider client={queryClient}>` предоставляет общий экземпляр `QueryClient` всему дереву экранов (Week 10, слайд 12). На экзамене (Term): `QueryClientProvider`."
      },
      {
        "num": 29,
        "part": "C",
        "prompt": "An API changes its `200 OK` JSON response from `[ { \"id\": 1 } ]` to `{ \"events\": [ { \"id\": 1 } ] }`, while your TypeScript function still declares `Promise<CampusEvent[]>`. What happens when the screen calls `data.filter(...)`? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "TanStack Query silently converts the object into an empty array `[]`"
          },
          {
            "id": "B",
            "text": "TypeScript compiles cleanly with no warning, and the app crashes at runtime because `data` is an object rather than an array (`data.filter is not a function`)"
          },
          {
            "id": "C",
            "text": "TypeScript automatically inspects the live HTTP response during `npm run build` and refuses to compile"
          },
          {
            "id": "D",
            "text": "`response.json()` automatically unwraps the `events` array to match `CampusEvent[]`"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "«A type is a promise, not a check» (Week 10, слайды 7–8)! Типы TypeScript стираются на этапе компиляции и не проверяют реальный JSON с сервера в рантайме — при изменении структуры ответа код упадёт на `data.filter(...)`."
      },
      {
        "num": 30,
        "part": "C",
        "prompt": "Which two `FlatList` props wire up **pull-to-refresh** with TanStack Query's `useEvents()` hook? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "`loading={isPending}` and `onScroll={() => fetchEvents()}`"
          },
          {
            "id": "B",
            "text": "`stale={isError}` and `onPull={queryClient.clear}`"
          },
          {
            "id": "C",
            "text": "`reload={true}` and `onDragEnd={setEvents}`"
          },
          {
            "id": "D",
            "text": "`refreshing={isRefetching}` and `onRefresh={() => refetch()}`"
          }
        ],
        "correct": ["D"],
        "choose": 1,
        "explanation": "Прямой паттерн из Week 10 (слайд 15): для pull-to-refresh у `FlatList` задаются ровно два пропа — `refreshing={isRefetching}` и `onRefresh={() => refetch()}`."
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
            "text": "TLS"
          },
          {
            "id": "C",
            "text": "DNS"
          },
          {
            "id": "D",
            "text": "CSRF"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "**CORS** (Cross-Origin Resource Sharing) проверяется именно браузером (веб-сборка на Pages упадёт в ошибку без CORS-заголовков, хотя на телефоне запрос пройдёт) (Week 11, слайд 14). На экзамене (Term): `CORS`."
      },
      {
        "num": 32,
        "part": "C",
        "prompt": "When implementing swipe-to-save with `ReanimatedSwipeable` (Week 11), why must you ALSO keep a visible button or long-press alternative? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Because `GestureHandlerRootView` removes all swipe events after the first tap"
          },
          {
            "id": "B",
            "text": "Swipe gestures only work on Android and are disabled on iOS"
          },
          {
            "id": "C",
            "text": "Swipe gestures are invisible — users (and keyboard/screen-reader users) may never discover them unless a visible alternative exists"
          },
          {
            "id": "D",
            "text": "Reanimated throws a runtime crash if a row does not contain at least two `<Pressable>` buttons"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "Принцип UX/доступности из Weeks 9 и 11 (слайд 16): жест свайпа невидим на экране («Nobody can see a gesture»), поэтому всегда нужна видимая альтернатива (кнопка, меню или подсказка + long-press)."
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
            "text": "`FormData`"
          },
          {
            "id": "C",
            "text": "`expo-secure-store`"
          },
          {
            "id": "D",
            "text": "`sessionStorage`"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Таблица выбора локального хранилища (Week 11, слайд 10): в веб-приложениях для больших объёмов данных и офлайн-кэша используется встроенное объектное хранилище браузера **`IndexedDB`** (`expo-secure-store` в вебе вообще недоступен)."
      },
      {
        "num": 34,
        "part": "C",
        "prompt": "Which of the following statements about **cloud backends (Firebase / Supabase)** and **realtime features** are true? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Realtime listeners or WebSockets deliver updates from other users immediately without manually refreshing"
          },
          {
            "id": "B",
            "text": "A static `events.json` hosted on GitHub Pages accepts `POST` and `DELETE` writes directly from users' phones"
          },
          {
            "id": "C",
            "text": "Server-side security rules must define who is allowed to read or write each record rather than trusting the client app"
          },
          {
            "id": "D",
            "text": "Unlike a static JSON file on GitHub Pages, a cloud backend provides a writable database that accepts `POST`, `PUT`/`PATCH`, and `DELETE`"
          },
          {
            "id": "E",
            "text": "Remote push notifications can be delivered to iOS and Android devices without ever requesting user permission"
          }
        ],
        "correct": ["A", "C", "D"],
        "choose": 3,
        "explanation": "Облачные BaaS-бэкенды (Firebase / Supabase, Weeks 11–12) дают базу с записью, realtime-синхронизацию и серверные правила доступа (security rules). Статический GitHub Pages работает только на чтение (`GET`), а push-уведомления требуют разрешения пользователя."
      },
      {
        "num": 35,
        "part": "D",
        "prompt": "What is the exact difference between **authentication** and **authorization**? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Authentication checks user permissions, while authorization checks if an email format is valid"
          },
          {
            "id": "B",
            "text": "Authentication verifies **who** the user is (identity), while authorization determines **what** that verified user is permitted to do"
          },
          {
            "id": "C",
            "text": "Authentication runs only on mobile apps, while authorization runs only in web browsers"
          },
          {
            "id": "D",
            "text": "Authentication encrypts HTTP traffic with TLS, while authorization hashes passwords"
          }
        ],
        "correct": ["B"],
        "choose": 1,
        "explanation": "Фундаментальное различие (Week 13): **Authentication** (аутентификация — «кто ты?», ошибка `401`) vs **Authorization** (авторизация — «что тебе можно?», ошибка `403`)."
      },
      {
        "num": 36,
        "part": "D",
        "prompt": "Why do modern token-based sign-in systems pair a **short-lived access token** (e.g. 15 minutes) with a **longer-lived refresh token**? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "To limit the damage if an access token is leaked, while still letting users stay signed in seamlessly by exchanging the refresh token for a new access token"
          },
          {
            "id": "B",
            "text": "Because access tokens work only on `GET` requests while refresh tokens work only on `POST` requests"
          },
          {
            "id": "C",
            "text": "Because HTTP headers can only hold tokens shorter than 15 bytes"
          },
          {
            "id": "D",
            "text": "To avoid storing any token on the server or client"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Короткий срок жизни access-токена ограничивает окно атаки при его утечке, а refresh-токен (который хранится строже и может быть отозван на сервере) позволяет обновлять сессию без повторного ввода пароля (Week 13)."
      },
      {
        "num": 37,
        "part": "D",
        "prompt": "Which three-letter security vulnerability occurs when an attacker injects malicious JavaScript into a web page (for example via unsanitized `innerHTML`) so it runs in another user's browser? *(Term · 3 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "TLS"
          },
          {
            "id": "B",
            "text": "CDN"
          },
          {
            "id": "C",
            "text": "XSS"
          },
          {
            "id": "D",
            "text": "SQL"
          }
        ],
        "correct": ["C"],
        "choose": 1,
        "explanation": "**XSS** (Cross-Site Scripting) — внедрение вредоносного JavaScript в страницу, выполняющегося в браузере жертвы (Week 13). React защищает от него по умолчанию через экранирование `{text}`, но вставка сырого HTML (`innerHTML` / `dangerouslySetInnerHTML`) открывает эту уязвимость. На экзамене (Term): `XSS`."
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
        "correct": ["A"],
        "choose": 1,
        "explanation": "Считаем шаги по каждой джобе (Week 14): `lint` выполняется параллельно и проходит целиком (**2** шага); в `test` выполняется `npm ci` (1) и падает `tsc --noEmit` (2) → `npm test` пропускается (**2** шага); `deploy` зависит от `[lint, test]` и целиком пропускается (**0** шагов). Итого: `2 + 2 + 0 = 4`. На экзамене (Number): `4`."
      },
      {
        "num": 39,
        "part": "D",
        "prompt": "Which of the following practices belong in a reliable **CI/CD pipeline** (e.g. GitHub Actions) for a React + TypeScript app? *(Multiple choice · 3 pts · Choose 3)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Committing `node_modules/` and `.env` directly to the repository so CI runners finish faster"
          },
          {
            "id": "B",
            "text": "Deploying straight to production first and running unit tests only after users report bugs"
          },
          {
            "id": "C",
            "text": "Running type-checking (`tsc --noEmit`) and automated tests (`npm test`) before building or deploying"
          },
          {
            "id": "D",
            "text": "Running `npm ci` so builds use the exact dependency versions locked in `package-lock.json`"
          },
          {
            "id": "E",
            "text": "Storing deployment credentials in encrypted GitHub Actions Secrets rather than hardcoding them in workflow YAML files"
          }
        ],
        "correct": ["C", "D", "E"],
        "choose": 3,
        "explanation": "Надёжный CI/CD (Week 14): воспроизводимая установка через `npm ci`, автоматические проверки (`tsc --noEmit`, `npm test`) до деплоя и хранение секретов в GitHub Actions Secrets. `node_modules/` и `.env` коммитить нельзя, а тесты всегда запускаются **до** выката в прод."
      },
      {
        "num": 40,
        "part": "D",
        "prompt": "Why does Vite append content hashes to built asset filenames (such as `index-D4x9kL.js`), while keeping `index.html` unhashed? *(Single choice · 2 pts)*",
        "code": "",
        "options": [
          {
            "id": "A",
            "text": "Hashed JS/CSS files can be cached aggressively for a long time because any code change produces a new filename, while `index.html` stays unhashed so browsers fetch the latest entry point"
          },
          {
            "id": "B",
            "text": "Hashes are required for React Router's `<Outlet />` to match URLs"
          },
          {
            "id": "C",
            "text": "GitHub Pages refuses to serve `.js` files whose names are shorter than 12 characters"
          },
          {
            "id": "D",
            "text": "Content hashes encrypt JavaScript source code so DevTools cannot read it"
          }
        ],
        "correct": ["A"],
        "choose": 1,
        "explanation": "Cache busting в production-сборках Vite (Week 14): хэш в имени файла позволяет кэшировать JS/CSS на месяцы (при любом изменении кода меняется URL файла), а `index.html` остаётся с прежним именем и указывает на свежие хэшированные бандлы."
      }
    ]
  }
]).map(function(q){ q.builtin = true; return q; }));