# Quiz Arena — Kahoot-Style Exam Trainer

Статический веб-тренажёр для подготовки к экзаменам (без бэкенда и сборки — работает и локально по двойному клику на `index.html`, и на **GitHub Pages**).

## Деплой на GitHub Pages (за 2 минуты)
1. Создай новый репозиторий на GitHub (например, `quiz-arena`).
2. Залей туда всё содержимое этой папки (`index.html`, `style.css`, `app.js`, `.nojekyll`, `data/`).
3. В репозитории открой **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` / `/ (root)` → **Save**
4. Через ~1 минуту сайт откроется по адресу `https://<твой-username>.github.io/quiz-arena/`.

## Как добавлять новые предметы
Есть 2 способа:
1. **Быстро прямо на сайте:** нажми **«+ Добавить тест»** и вставь JSON или загрузи `.json` файл (сохранится в `localStorage` браузера).
2. **Постоянно в GitHub Pages (доступно с телефона и для друзей):**
   - Создай файл `data/<предмет>.js` в формате:
     ```js
     (window.BUILTIN_QUIZZES = window.BUILTIN_QUIZZES || []).push(...[
       { /* объект теста */ }
     ]);
     ```
   - Подключи его одной строкой в `index.html` перед `<script src="app.js"></script>`:
     ```html
     <script src="data/<предмет>.js"></script>
     ```
   - Сделай `git push` — тесты появятся на GitHub Pages автоматически.
