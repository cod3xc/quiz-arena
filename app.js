(() => {
  const STORAGE_CUSTOM = 'quizArena_customQuizzes_v1';
  const STORAGE_BEST = 'quizArena_bestScores_v1';
  const SHAPES = { A: '◆', B: '●', C: '▲', D: '■', E: '★' };
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  const state = {
    mode: 'practice', // 'practice' | 'exam'
    partFilter: 'ALL',
    subjectFilter: 'ALL',
    theorySubjectId: '',
    theoryQuery: '',
    sound: true,
    allQuizzes: [],
    activeQuiz: null,
    runQuestions: [],
    idx: 0,
    selections: {}, // key: runIndex -> Set<string>
    checked: {},    // key: runIndex -> boolean (for practice mode)
    streak: 0,
    maxStreak: 0,
    startedAt: 0,
    elapsedSec: 0,
    timerId: null,
    reviewFilter: 'wrong', // 'wrong' | 'all'
    lastWrongOriginals: [],
    lastResultText: ''
  };

  // ---------- Helpers ----------
  const $ = (id) => document.getElementById(id);
  const toArr = (v) => (Array.isArray(v) ? v : v == null ? [] : [v]);

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatInline(str) {
    let s = escHtml(str);
    s = s.replace(/`([^`]+)`/g, '<code class="inline">$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return s;
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function showToast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.add('hidden'), 2400);
  }

  function playTone(ok) {
    if (!state.sound) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = ok ? 'triangle' : 'sawtooth';
      if (ok) {
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
      } else {
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.setValueAtTime(165, now + 0.12);
      }
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    } catch (_) {}
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  // ---------- Normalization ----------
  function normalizeQuiz(raw, isBuiltin = false) {
    const questions = toArr(raw.questions).map((q, idx) => {
      const rawOpts = toArr(q.options);
      const options = rawOpts.map((o, oi) => {
        if (typeof o === 'string') return { id: LETTERS[oi] || String(oi + 1), text: o };
        return { id: String(o.id || LETTERS[oi]).toUpperCase(), text: String(o.text ?? '') };
      });
      const correct = toArr(q.correct).map((c) => {
        if (typeof c === 'number') return LETTERS[c] || String(c);
        return String(c).trim().toUpperCase();
      });
      return {
        num: q.num ?? idx + 1,
        part: q.part ? String(q.part).toUpperCase() : '',
        prompt: String(q.prompt ?? q.question ?? ''),
        code: String(q.code ?? ''),
        options,
        correct,
        choose: Number(q.choose) || correct.length || 1,
        explanation: String(q.explanation ?? '')
      };
    });

    const caseInfo = raw.caseInfo
      ? {
          title: String(raw.caseInfo.title ?? ''),
          intro: String(raw.caseInfo.intro ?? ''),
          rows: toArr(raw.caseInfo.rows)
        }
      : null;

    return {
      id: raw.id || `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      tag: String(raw.tag || (isBuiltin ? 'RHEL 10 · INFS 1402' : 'Мой тест')),
      title: String(raw.title || 'Untitled Quiz'),
      subtitle: String(raw.subtitle || `${questions.length} questions`),
      durationMinutes: Number(raw.durationMinutes) || 0,
      builtin: Boolean(isBuiltin),
      caseInfo,
      questions
    };
  }

  function loadCustomQuizzes() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_CUSTOM) || '[]');
      return toArr(data).map((q) => normalizeQuiz(q, false));
    } catch (_) {
      return [];
    }
  }

  function saveCustomQuizzes(list) {
    localStorage.setItem(STORAGE_CUSTOM, JSON.stringify(list));
  }

  function loadBestScores() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_BEST) || '{}');
    } catch (_) {
      return {};
    }
  }

  function saveBestScore(quizId, score, total) {
    const map = loadBestScores();
    const pct = total ? Math.round((score / total) * 100) : 0;
    const prev = map[quizId];
    if (!prev || pct >= prev.pct) {
      map[quizId] = { score, total, pct };
      localStorage.setItem(STORAGE_BEST, JSON.stringify(map));
    }
  }

  function refreshQuizzes() {
    const builtins = toArr(window.BUILTIN_QUIZZES).map((q) => normalizeQuiz(q, true));
    const builtinKeys = new Set(
      builtins.map((q) => `${q.title.trim().toLowerCase()}::${q.questions.length}`)
    );
    const rawCustoms = loadCustomQuizzes();
    const customs = rawCustoms.filter(
      (q) => !builtinKeys.has(`${q.title.trim().toLowerCase()}::${q.questions.length}`)
    );
    if (customs.length !== rawCustoms.length) {
      saveCustomQuizzes(customs);
    }
    state.allQuizzes = [...builtins, ...customs];
  }

  // ---------- Views ----------
  function showView(id) {
    ['viewLobby', 'viewTheory', 'viewQuiz', 'viewResults'].forEach((v) => {
      $(v).classList.toggle('active', v === id);
    });
    if ($('btnNavTheory')) {
      $('btnNavTheory').classList.toggle('active', id === 'viewTheory');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------- Theory View ----------
  function renderTheory() {
    const packs = toArr(window.BUILTIN_THEORY);
    if (!packs.length) {
      $('theoryHead').innerHTML = '<h2>Теория пока не добавлена</h2>';
      $('theoryList').innerHTML = '';
      return;
    }
    if (!state.theorySubjectId || !packs.some((p) => p.id === state.theorySubjectId)) {
      state.theorySubjectId = packs[0].id;
    }
    const bar = $('theorySubjectBar');
    bar.innerHTML = '';
    packs.forEach((p) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `subject-pill${p.id === state.theorySubjectId ? ' active' : ''}`;
      b.textContent = `${p.tag} (${toArr(p.sections).length})`;
      b.addEventListener('click', () => {
        state.theorySubjectId = p.id;
        renderTheory();
      });
      bar.appendChild(b);
    });

    const activePack = packs.find((p) => p.id === state.theorySubjectId) || packs[0];
    $('theoryHead').innerHTML = `
      <h2>${escHtml(activePack.title)}</h2>
      <p>${escHtml(activePack.subtitle || '')}</p>
    `;

    const q = state.theoryQuery.trim().toLowerCase();
    const sections = toArr(activePack.sections)
      .map((sec) => {
        const bullets = toArr(sec.bullets);
        if (!q) return { ...sec, bullets };
        const titleHit = (sec.title || '').toLowerCase().includes(q) || (sec.badge || '').toLowerCase().includes(q);
        const matchedBullets = titleHit
          ? bullets
          : bullets.filter((b) => b.toLowerCase().includes(q));
        return { ...sec, bullets: matchedBullets };
      })
      .filter((sec) => sec.bullets.length > 0);

    const listEl = $('theoryList');
    if (!sections.length) {
      listEl.innerHTML = `<div class="theory-empty">По запросу «${escHtml(state.theoryQuery)}» в этом предмете ничего не найдено.</div>`;
      return;
    }

    listEl.innerHTML = sections
      .map(
        (sec) => `
        <details class="theory-card" open>
          <summary>
            <span>${escHtml(sec.title)}</span>
            ${sec.badge ? `<span class="theory-badge">${escHtml(sec.badge)}</span>` : ''}
          </summary>
          <ul class="theory-bullets">
            ${sec.bullets.map((b) => `<li>${formatInline(b)}</li>`).join('')}
          </ul>
        </details>
      `
      )
      .join('');
  }

  // ---------- Lobby ----------
  function renderLobby() {
    refreshQuizzes();
    const bests = loadBestScores();

    // Subject filter pills
    const tags = Array.from(new Set(state.allQuizzes.map((q) => q.tag)));
    if (state.subjectFilter !== 'ALL' && !tags.includes(state.subjectFilter)) {
      state.subjectFilter = 'ALL';
    }
    const bar = $('subjectBar');
    if (bar) {
      bar.innerHTML = '';
      if (tags.length > 1) {
        const makePill = (label, value, count) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = `subject-pill${state.subjectFilter === value ? ' active' : ''}`;
          b.textContent = `${label} (${count})`;
          b.addEventListener('click', () => {
            state.subjectFilter = value;
            renderLobby();
          });
          bar.appendChild(b);
        };
        makePill('Все предметы', 'ALL', state.allQuizzes.length);
        tags.forEach((t) => {
          const cnt = state.allQuizzes.filter((q) => q.tag === t).length;
          makePill(t, t, cnt);
        });
      }
    }

    const visibleQuizzes =
      state.subjectFilter === 'ALL'
        ? state.allQuizzes
        : state.allQuizzes.filter((q) => q.tag === state.subjectFilter);

    const grid = $('quizGrid');
    grid.innerHTML = '';
    $('quizCountLabel').textContent = `Показано: ${visibleQuizzes.length} из ${state.allQuizzes.length}`;

    visibleQuizzes.forEach((quiz) => {
      const card = document.createElement('div');
      card.className = 'quiz-card';
      const best = bests[quiz.id];
      const multiCount = quiz.questions.filter((q) => q.choose > 1).length;

      card.innerHTML = `
        <div class="quiz-card-top">
          <span class="quiz-tag ${quiz.builtin ? '' : 'custom'}">${escHtml(quiz.tag)}</span>
          ${!quiz.builtin ? `<button class="btn btn-ghost btn-sm btn-del" data-id="${escHtml(quiz.id)}" title="Удалить тест">🗑</button>` : ''}
        </div>
        <h3>${escHtml(quiz.title)}</h3>
        <p class="quiz-sub">${escHtml(quiz.subtitle)}</p>
        <div class="quiz-stats">
          <span>📋 ${quiz.questions.length} вопр.</span>
          ${multiCount ? `<span>☑️ Multi: ${multiCount}</span>` : ''}
          ${quiz.durationMinutes ? `<span>⏱ ${quiz.durationMinutes} мин</span>` : ''}
          ${best ? `<span class="quiz-best">🏆 Лучший: ${best.score}/${best.total} (${best.pct}%)</span>` : ''}
        </div>
        <div class="quiz-card-foot">
          <button class="btn btn-primary btn-start" data-id="${escHtml(quiz.id)}">▶ Начать</button>
          <button class="btn btn-ghost btn-sm btn-export" data-id="${escHtml(quiz.id)}" title="Скачать JSON">⬇ JSON</button>
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('.btn-start').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qz = state.allQuizzes.find((x) => x.id === btn.dataset.id);
        if (qz) startQuiz(qz);
      });
    });

    grid.querySelectorAll('.btn-del').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!confirm('Удалить этот пользовательский тест?')) return;
        const customs = loadCustomQuizzes().filter((x) => x.id !== btn.dataset.id);
        saveCustomQuizzes(customs);
        renderLobby();
        showToast('Тест удалён');
      });
    });

    grid.querySelectorAll('.btn-export').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qz = state.allQuizzes.find((x) => x.id === btn.dataset.id);
        if (!qz) return;
        const blob = new Blob([JSON.stringify(qz, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${qz.id}.json`;
        a.click();
        URL.revokeObjectURL(url);
      });
    });
  }

  // ---------- Quiz Session ----------
  function prepareQuestion(q, shuffleOpts) {
    const cloned = {
      ...q,
      options: q.options.map((o) => ({ ...o })),
      correct: q.correct.slice()
    };
    if (shuffleOpts) {
      const oldCorrectSet = new Set(cloned.correct);
      const shuffled = shuffleArray(cloned.options);
      const newCorrect = [];
      cloned.options = shuffled.map((opt, idx) => {
        const newId = LETTERS[idx] || opt.id;
        if (oldCorrectSet.has(opt.id)) newCorrect.push(newId);
        return { id: newId, text: opt.text };
      });
      cloned.correct = newCorrect;
    }
    return cloned;
  }

  function startQuiz(quiz, customSubset = null) {
    let qs = customSubset ? customSubset.slice() : quiz.questions.slice();
    if (!customSubset && state.partFilter !== 'ALL') {
      const filtered = qs.filter((q) => q.part === state.partFilter);
      if (filtered.length > 0) qs = filtered;
      else showToast(`В этом тесте нет Part ${state.partFilter}, открываю все вопросы`);
    }

    const doShuffleQ = $('chkShuffleQ').checked;
    const doShuffleOpt = $('chkShuffleOpt').checked;
    if (doShuffleQ) qs = shuffleArray(qs);

    state.activeQuiz = quiz;
    state.runQuestions = qs.map((q) => prepareQuestion(q, doShuffleOpt));
    state.idx = 0;
    state.selections = {};
    state.checked = {};
    state.streak = 0;
    state.maxStreak = 0;
    state.startedAt = Date.now();
    state.elapsedSec = 0;

    $('hudTitle').textContent = customSubset
      ? `${quiz.title} · Работа над ошибками`
      : quiz.title;
    $('hudStreak').classList.toggle('hidden', state.mode !== 'practice');
    $('btnFinishEarly').classList.toggle('hidden', state.mode !== 'exam');
    $('qMap').classList.add('hidden');

    startTimer();
    showView('viewQuiz');
    renderQuestion();
  }

  function startTimer() {
    clearInterval(state.timerId);
    const limitSec =
      state.mode === 'exam' && state.activeQuiz.durationMinutes && state.runQuestions.length >= 30
        ? state.activeQuiz.durationMinutes * 60
        : 0;

    const tick = () => {
      state.elapsedSec = Math.floor((Date.now() - state.startedAt) / 1000);
      if (limitSec > 0) {
        const left = Math.max(0, limitSec - state.elapsedSec);
        $('hudTimer').textContent = `⏱ ${formatTime(left)}`;
        if (left === 0) {
          clearInterval(state.timerId);
          finishQuiz();
        }
      } else {
        $('hudTimer').textContent = `⏱ ${formatTime(state.elapsedSec)}`;
      }
    };
    tick();
    state.timerId = setInterval(tick, 1000);
  }

  function isCorrectSelection(q, selSet) {
    if (!selSet || selSet.size !== q.correct.length) return false;
    return q.correct.every((c) => selSet.has(c));
  }

  function renderMap() {
    const mapEl = $('qMap');
    mapEl.innerHTML = '';
    state.runQuestions.forEach((q, i) => {
      const btn = document.createElement('button');
      btn.className = 'q-dot';
      btn.textContent = q.num;
      if (i === state.idx) btn.classList.add('current');
      const sel = state.selections[i];
      if (state.mode === 'practice' && state.checked[i]) {
        btn.classList.add(isCorrectSelection(q, sel) ? 'right' : 'wrong');
      } else if (sel && sel.size > 0) {
        btn.classList.add('answered');
      }
      btn.addEventListener('click', () => {
        state.idx = i;
        renderQuestion();
      });
      mapEl.appendChild(btn);
    });
  }

  function renderQuestion() {
    const q = state.runQuestions[state.idx];
    const total = state.runQuestions.length;
    const sel = state.selections[state.idx] || new Set();
    const isChecked = Boolean(state.checked[state.idx]);

    $('hudProgress').textContent = `${state.idx + 1} / ${total}`;
    $('hudPart').textContent = q.part ? `Part ${q.part}` : 'Quiz';
    $('hudStreak').textContent = `🔥 ${state.streak}`;
    $('progressFill').style.width = `${((state.idx + 1) / total) * 100}%`;

    // Case box for Part C
    const ci = state.activeQuiz.caseInfo;
    if (q.part === 'C' && ci && ci.rows.length) {
      $('caseBox').classList.remove('hidden');
      $('caseSummary').textContent = `📌 ${ci.title || 'Case Study'} (нажми, чтобы свернуть/развернуть)`;
      $('caseIntro').innerHTML = formatInline(ci.intro);
      $('caseTable').innerHTML = ci.rows
        .map((r) => `<tr><td>${escHtml(r.label)}</td><td>${formatInline(r.value)}</td></tr>`)
        .join('');
    } else {
      $('caseBox').classList.add('hidden');
    }

    $('qNumber').textContent = `Question #${q.num}${q.part ? ` · Part ${q.part}` : ''}`;
    const ruleEl = $('qRule');
    if (q.choose > 1) {
      ruleEl.textContent = `Выбери ровно ${q.choose} (${sel.size}/${q.choose}) · All-or-nothing`;
      ruleEl.classList.add('multi');
    } else {
      ruleEl.textContent = 'Выбери 1 ответ';
      ruleEl.classList.remove('multi');
    }

    $('qPrompt').innerHTML = formatInline(q.prompt);
    if (q.code) {
      $('qCode').textContent = q.code;
      $('qCode').classList.remove('hidden');
    } else {
      $('qCode').classList.add('hidden');
    }

    // Options
    const grid = $('optionsGrid');
    grid.innerHTML = '';
    const correctSet = new Set(q.correct);

    q.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `option-tile color-${opt.id}`;
      const isSel = sel.has(opt.id);
      if (isSel) btn.classList.add('selected');

      let checkMark = isSel ? '✓' : '';
      if (state.mode === 'practice' && isChecked) {
        btn.disabled = true;
        if (correctSet.has(opt.id)) {
          btn.classList.add('is-correct');
          checkMark = '✓';
        } else if (isSel) {
          btn.classList.add('is-wrong');
          checkMark = '✕';
        } else {
          btn.classList.add('dimmed');
        }
      }

      btn.innerHTML = `
        <span class="tile-badge">
          <span class="tile-shape">${SHAPES[opt.id] || '●'}</span>
          <span>${opt.id}</span>
        </span>
        <span class="tile-text">${formatInline(opt.text)}</span>
        <span class="tile-check">${checkMark}</span>
      `;
      btn.addEventListener('click', () => toggleOption(opt.id));
      grid.appendChild(btn);
    });

    // Feedback banner
    const fb = $('feedbackBanner');
    if (state.mode === 'practice' && isChecked) {
      const ok = isCorrectSelection(q, sel);
      fb.className = `feedback-banner ${ok ? 'ok' : 'bad'}`;
      $('fbHead').textContent = ok
        ? '✅ Верно! +1 балл'
        : `❌ Неверно — правильный ответ: ${q.correct.join(', ')}`;
      $('fbBody').innerHTML = q.explanation
        ? formatInline(q.explanation)
        : 'Посмотри правильные варианты, подсвеченные зелёным.';
    } else {
      fb.className = 'feedback-banner hidden';
    }

    // Footer buttons
    $('btnPrev').disabled = state.idx === 0;
    const isLast = state.idx === total - 1;

    if (state.mode === 'practice') {
      if (!isChecked) {
        $('btnSubmit').classList.remove('hidden');
        $('btnSubmit').disabled = sel.size !== q.choose;
        $('btnSubmit').textContent = 'Ответить';
        $('btnNext').classList.add('hidden');
      } else {
        $('btnSubmit').classList.add('hidden');
        $('btnNext').classList.remove('hidden');
        $('btnNext').textContent = isLast ? 'К результатам 🏁' : 'Дальше →';
      }
    } else {
      // Exam mode
      $('btnSubmit').classList.add('hidden');
      $('btnNext').classList.remove('hidden');
      $('btnNext').textContent = isLast ? 'Завершить экзамен 🏁' : 'Дальше →';
    }

    if (!$('qMap').classList.contains('hidden')) renderMap();
  }

  function toggleOption(optId) {
    const q = state.runQuestions[state.idx];
    if (state.mode === 'practice' && state.checked[state.idx]) return;

    if (!state.selections[state.idx]) state.selections[state.idx] = new Set();
    const sel = state.selections[state.idx];

    if (q.choose === 1) {
      sel.clear();
      sel.add(optId);
    } else {
      if (sel.has(optId)) {
        sel.delete(optId);
      } else {
        if (sel.size >= q.choose) {
          // Drop oldest selection for smooth UX
          const first = sel.values().next().value;
          sel.delete(first);
        }
        sel.add(optId);
      }
    }
    renderQuestion();
  }

  function submitCurrent() {
    const q = state.runQuestions[state.idx];
    const sel = state.selections[state.idx] || new Set();
    if (sel.size !== q.choose) return;
    state.checked[state.idx] = true;
    const ok = isCorrectSelection(q, sel);
    if (ok) {
      state.streak += 1;
      state.maxStreak = Math.max(state.maxStreak, state.streak);
    } else {
      state.streak = 0;
    }
    playTone(ok);
    renderQuestion();
  }

  function goNext() {
    if (state.idx < state.runQuestions.length - 1) {
      state.idx += 1;
      renderQuestion();
    } else {
      finishQuiz();
    }
  }

  // ---------- Results ----------
  function finishQuiz() {
    clearInterval(state.timerId);
    const total = state.runQuestions.length;
    let score = 0;
    const partStats = {};
    const wrongOriginals = [];

    const rows = state.runQuestions.map((q, i) => {
      const sel = state.selections[i] || new Set();
      const chosenArr = Array.from(sel).sort();
      const ok = isCorrectSelection(q, sel);
      if (ok) score += 1;
      else wrongOriginals.push(q);

      const pKey = q.part ? `Part ${q.part}` : 'Общий';
      if (!partStats[pKey]) partStats[pKey] = { right: 0, total: 0 };
      partStats[pKey].total += 1;
      if (ok) partStats[pKey].right += 1;

      return { q, chosenArr, ok };
    });

    state.lastWrongOriginals = wrongOriginals;

    // Save best if full run
    if (total === state.activeQuiz.questions.length) {
      saveBestScore(state.activeQuiz.id, score, total);
    }

    const pct = total ? Math.round((score / total) * 100) : 0;
    $('resQuizTitle').textContent = `${state.activeQuiz.title} · ${state.mode === 'exam' ? 'Экзамен' : 'Kahoot'}`;
    $('resHeadline').textContent =
      pct >= 90 ? '🔥 Мощно! Готов к файналу' : pct >= 75 ? '💪 Хорошо, но добьём ошибки' : '🎯 Есть пробелы — разбираем ошибки';
    $('resMeta').textContent = `Время: ${formatTime(state.elapsedSec)} · Ошибок: ${wrongOriginals.length}${state.mode === 'practice' ? ` · Макс. серия: 🔥 ${state.maxStreak}` : ''}`;
    $('resScoreBig').textContent = `${score}/${total}`;
    $('resScorePct').textContent = `${pct}%`;

    const ring = $('scoreRing');
    ring.className = `score-ring ${pct >= 85 ? 'great' : pct >= 65 ? 'mid' : 'low'}`;

    $('partBreakdown').innerHTML = Object.entries(partStats)
      .map(([name, st]) => {
        const p = Math.round((st.right / st.total) * 100);
        return `<div class="part-box"><strong>${escHtml(name)}</strong><span class="part-score">${st.right}/${st.total} (${p}%)</span></div>`;
      })
      .join('');

    $('btnRetryWrong').classList.toggle('hidden', wrongOriginals.length === 0);

    // Build copyable text summary for AI
    const lines = [
      `${state.activeQuiz.title} — Результат: ${score}/${total} (${pct}%), время ${formatTime(state.elapsedSec)}`,
      ...Object.entries(partStats).map(([k, v]) => `- ${k}: ${v.right}/${v.total}`),
      '',
      wrongOriginals.length ? `Ошибки (${wrongOriginals.length}):` : 'Ошибок нет!'
    ];
    rows.filter((r) => !r.ok).forEach(({ q, chosenArr }) => {
      const yours = chosenArr.length ? chosenArr.join(', ') : '—';
      lines.push(`#${q.num} (Part ${q.part || '-'}): мой ответ [${yours}] | верно [${q.correct.join(', ')}] — ${q.prompt.slice(0, 120)}`);
    });
    state.lastResultText = lines.join('\n');

    state._lastRows = rows;
    state.reviewFilter = 'wrong';
    $('btnShowWrong').classList.add('active');
    $('btnShowAll').classList.remove('active');
    renderReviewList();

    showView('viewResults');
  }

  function renderReviewList() {
    const listEl = $('reviewList');
    const rows = state._lastRows || [];
    const filtered = state.reviewFilter === 'wrong' ? rows.filter((r) => !r.ok) : rows;
    const wrongCount = rows.filter((r) => !r.ok).length;

    $('mistakesTitle').textContent =
      state.reviewFilter === 'wrong'
        ? `Неправильные ответы (${wrongCount})`
        : `Все вопросы (${rows.length})`;

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="perfect-banner">🏆 100%! Ни одной ошибки в этом прогоне!</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map(({ q, chosenArr, ok }) => {
        const yours = chosenArr.length ? chosenArr.join(', ') : 'нет ответа';
        const correctTexts = q.options
          .filter((o) => q.correct.includes(o.id))
          .map((o) => `<strong>${o.id}.</strong> ${formatInline(o.text)}`)
          .join(' &nbsp;|&nbsp; ');

        return `
          <div class="review-item ${ok ? 'ok' : ''}">
            <div class="rev-top">
              <span class="rev-num">#${q.num}${q.part ? ` · Part ${q.part}` : ''}${q.choose > 1 ? ` (выбор ${q.choose})` : ''}</span>
              <div class="rev-answers">
                <span class="ans-pill ${ok ? 'yours-ok' : 'yours-bad'}">Твой: ${escHtml(yours)}</span>
                ${!ok ? `<span class="ans-pill right">Верно: ${escHtml(q.correct.join(', '))}</span>` : ''}
              </div>
            </div>
            <div class="rev-prompt">${formatInline(q.prompt)}</div>
            ${!ok ? `<div class="rev-opt-preview">→ ${correctTexts}</div>` : ''}
            ${q.explanation ? `<div class="rev-exp">💡 ${formatInline(q.explanation)}</div>` : ''}
          </div>
        `;
      })
      .join('');
  }

  // ---------- Importer ----------
  const SAMPLE_JSON = {
    title: 'Мой новый тест — Тема 1',
    subtitle: 'Пример шаблона для любого предмета',
    durationMinutes: 30,
    questions: [
      {
        num: 1,
        part: 'A',
        prompt: 'Какой протокол работает на 22 порту по умолчанию?',
        options: [
          { id: 'A', text: 'HTTP' },
          { id: 'B', text: 'SSH' },
          { id: 'C', text: 'FTP' },
          { id: 'D', text: 'DNS' }
        ],
        correct: ['B'],
        choose: 1,
        explanation: 'SSH использует TCP порт 22.'
      },
      {
        num: 2,
        part: 'B',
        prompt: 'Выбери два верных утверждения о TCP:',
        options: [
          { id: 'A', text: 'Гарантирует доставку пакетов' },
          { id: 'B', text: 'Не устанавливает соединение' },
          { id: 'C', text: 'Использует 3-way handshake' },
          { id: 'D', text: 'Работает на физическом уровне' }
        ],
        correct: ['A', 'C'],
        choose: 2,
        explanation: 'TCP — протокол транспортного уровня с установкой соединения (SYN, SYN-ACK, ACK) и гарантией доставки.'
      }
    ]
  };

  const AI_PROMPT_TEMPLATE = `Сделай тест по моей теме строго в валидном JSON формате для загрузки в «ИИ Слоп для ИТМщиков» (без лишнего текста вне JSON):
{
  "title": "Название теста",
  "subtitle": "Предмет / описание",
  "durationMinutes": 45,
  "questions": [
    {
      "num": 1,
      "part": "A",
      "prompt": "Текст вопроса (можно использовать \`код\`)",
      "code": "",
      "options": [
        {"id": "A", "text": "Вариант A"},
        {"id": "B", "text": "Вариант B"},
        {"id": "C", "text": "Вариант C"},
        {"id": "D", "text": "Вариант D"}
      ],
      "correct": ["B"],
      "choose": 1,
      "explanation": "Краткое объяснение правильного ответа"
    }
  ]
}
Правила: для вопросов с несколькими ответами указывай "choose": 2 (или 3) и все правильные буквы в "correct": ["A", "D"]. Перемешай позиции правильных ответов.`;

  function openImportModal() {
    $('importError').classList.add('hidden');
    $('importModal').classList.remove('hidden');
  }

  function closeImportModal() {
    $('importModal').classList.add('hidden');
  }

  function handleImportSubmit() {
    const raw = $('importTextarea').value.trim();
    const errEl = $('importError');
    errEl.classList.add('hidden');
    if (!raw) {
      errEl.textContent = 'Вставь JSON или загрузи файл.';
      errEl.classList.remove('hidden');
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      const list = Array.isArray(parsed) ? parsed : [parsed];
      const customs = loadCustomQuizzes();
      let added = 0;

      list.forEach((item) => {
        if (!item || !Array.isArray(item.questions) || item.questions.length === 0) {
          throw new Error('В JSON должен быть непустой массив "questions".');
        }
        const norm = normalizeQuiz(item, false);
        norm.id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        customs.push(norm);
        added += 1;
      });

      saveCustomQuizzes(customs);
      closeImportModal();
      $('importTextarea').value = '';
      renderLobby();
      showToast(`Добавлено тестов: ${added}`);
    } catch (e) {
      errEl.textContent = `Ошибка JSON: ${e.message}`;
      errEl.classList.remove('hidden');
    }
  }

  // ---------- Events ----------
  function bindEvents() {
    $('brandHome').addEventListener('click', () => {
      clearInterval(state.timerId);
      renderLobby();
      showView('viewLobby');
    });

    $('btnNavTheory').addEventListener('click', () => {
      if ($('viewTheory').classList.contains('active')) {
        renderLobby();
        showView('viewLobby');
      } else {
        clearInterval(state.timerId);
        renderTheory();
        showView('viewTheory');
      }
    });

    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        if (tab.dataset.tab === 'theory') {
          renderTheory();
          showView('viewTheory');
        } else {
          renderLobby();
          showView('viewLobby');
        }
      });
    });

    $('theorySearch').addEventListener('input', (e) => {
      state.theoryQuery = e.target.value;
      renderTheory();
    });

    $('btnTheoryToTests').addEventListener('click', () => {
      const packs = toArr(window.BUILTIN_THEORY);
      const activePack = packs.find((p) => p.id === state.theorySubjectId);
      if (activePack && activePack.tag) {
        state.subjectFilter = activePack.tag;
      }
      renderLobby();
      showView('viewLobby');
    });

    $('btnSound').addEventListener('click', () => {
      state.sound = !state.sound;
      $('btnSound').innerHTML = state.sound
        ? '<span class="sound-icon">🔊</span><span class="hide-xs"> Звук</span>'
        : '<span class="sound-icon">🔇</span><span class="hide-xs"> Без звука</span>';
    });

    $('modeToggle').querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $('modeToggle').querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.mode = btn.dataset.mode;
      });
    });

    $('partFilter').querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $('partFilter').querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.partFilter = btn.dataset.part;
      });
    });

    $('btnExitQuiz').addEventListener('click', () => {
      if (confirm('Выйти в меню? Текущий прогресс будет сброшен.')) {
        clearInterval(state.timerId);
        renderLobby();
        showView('viewLobby');
      }
    });

    $('btnToggleMap').addEventListener('click', () => {
      const m = $('qMap');
      m.classList.toggle('hidden');
      if (!m.classList.contains('hidden')) renderMap();
    });

    $('btnFinishEarly').addEventListener('click', () => {
      const answered = Object.values(state.selections).filter((s) => s && s.size > 0).length;
      if (confirm(`Завершить экзамен сейчас? Отвечено: ${answered} из ${state.runQuestions.length}.`)) {
        finishQuiz();
      }
    });

    $('btnPrev').addEventListener('click', () => {
      if (state.idx > 0) {
        state.idx -= 1;
        renderQuestion();
      }
    });
    $('btnSubmit').addEventListener('click', submitCurrent);
    $('btnNext').addEventListener('click', goNext);

    // Results buttons
    $('btnBackLobby').addEventListener('click', () => {
      renderLobby();
      showView('viewLobby');
    });
    $('btnRetryAll').addEventListener('click', () => {
      if (state.activeQuiz) startQuiz(state.activeQuiz);
    });
    $('btnRetryWrong').addEventListener('click', () => {
      if (state.activeQuiz && state.lastWrongOriginals.length) {
        startQuiz(state.activeQuiz, state.lastWrongOriginals);
      }
    });
    $('btnCopyMistakes').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(state.lastResultText);
        showToast('Список ошибок скопирован!');
      } catch (_) {
        prompt('Скопируй результат (Ctrl+C):', state.lastResultText);
      }
    });

    $('btnShowWrong').addEventListener('click', () => {
      state.reviewFilter = 'wrong';
      $('btnShowWrong').classList.add('active');
      $('btnShowAll').classList.remove('active');
      renderReviewList();
    });
    $('btnShowAll').addEventListener('click', () => {
      state.reviewFilter = 'all';
      $('btnShowAll').classList.add('active');
      $('btnShowWrong').classList.remove('active');
      renderReviewList();
    });
    $('chkCompactShot').addEventListener('change', (e) => {
      $('reviewList').classList.toggle('compact', e.target.checked);
    });

    // Import modal
    $('btnOpenImport').addEventListener('click', openImportModal);
    $('btnCloseImport').addEventListener('click', closeImportModal);
    $('btnCancelImport').addEventListener('click', closeImportModal);
    $('btnConfirmImport').addEventListener('click', handleImportSubmit);
    $('importModal').addEventListener('click', (e) => {
      if (e.target === $('importModal')) closeImportModal();
    });
    $('fileImport').addEventListener('change', (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        $('importTextarea').value = String(reader.result || '');
      };
      reader.readAsText(f, 'utf-8');
      e.target.value = '';
    });
    $('btnLoadSample').addEventListener('click', () => {
      $('importTextarea').value = JSON.stringify(SAMPLE_JSON, null, 2);
    });
    $('btnCopyAiPrompt').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(AI_PROMPT_TEMPLATE);
        showToast('Промпт для ИИ скопирован!');
      } catch (_) {
        prompt('Скопируй промпт:', AI_PROMPT_TEMPLATE);
      }
    });

    // Keyboard shortcuts in Quiz View
    document.addEventListener('keydown', (e) => {
      if (!$('viewQuiz').classList.contains('active')) return;
      if (!$('importModal').classList.contains('hidden')) return;

      const key = e.key.toUpperCase();
      const q = state.runQuestions[state.idx];
      if (!q) return;

      const numIdx = ['1', '2', '3', '4', '5'].indexOf(key);
      if (numIdx >= 0 && q.options[numIdx]) {
        e.preventDefault();
        toggleOption(q.options[numIdx].id);
        return;
      }
      if (LETTERS.includes(key) && q.options.some((o) => o.id === key)) {
        e.preventDefault();
        toggleOption(key);
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        if (state.mode === 'practice' && !state.checked[state.idx]) {
          submitCurrent();
        } else {
          goNext();
        }
      } else if (e.key === 'ArrowLeft' && state.idx > 0) {
        state.idx -= 1;
        renderQuestion();
      } else if (e.key === 'ArrowRight' && (state.mode === 'exam' || state.checked[state.idx])) {
        goNext();
      }
    });
  }

  // ---------- Init ----------
  bindEvents();
  renderLobby();
})();
