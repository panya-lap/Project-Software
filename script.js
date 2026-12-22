/* ==========================================================================
   Purrsonality Quiz — Pure JavaScript Application Logic
   Works across index.html, quiz.html, result.html, and teacher.html
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Data: Cat Profiles, 15 Balanced Questions, Starter Demo Results
     ------------------------------------------------------------------------ */
  var CAT_PROFILES = {
    orange: {
      id: 'orange',
      name: 'Orange Cat',
      headline: 'You are an Orange Cat — sociable and affectionate, with a playful, mischievous side',
      description: 'You bring warm energy to every classroom activity, love learning through hands-on games and teamwork, and spark curiosity in everyone around you.',
      image: 'assets/orange-cat.png',
      alt: 'Cheerful flat-illustrated Orange Cat mascot waving playfully',
      pillClass: 'pill-orange',
      themeClass: 'theme-orange',
      approachTags: ['Hands-on Group Games', 'Peer Pair Discussions', 'Active Team Challenges'],
    },
    black: {
      id: 'black',
      name: 'Black Cat',
      headline: 'You are a Black Cat — curious and focused, with a thoughtful, detective-like mind',
      description: 'You love noticing clues others miss, thrive when you have time to think through steps quietly, and shine when solving tricky puzzles and big questions.',
      image: 'assets/black-cat.png',
      alt: 'Curious flat-illustrated Black Cat mascot wearing round gold glasses',
      pillClass: 'pill-black',
      themeClass: 'theme-black',
      approachTags: ['Independent Deep-Dives', 'Step-by-Step Checklists', 'Logic Puzzle Stations'],
    },
    calico: {
      id: 'calico',
      name: 'Calico Cat',
      headline: 'You are a Calico Cat — imaginative and observant, with a creative, storytelling spark',
      description: 'You see ideas in colors, patterns, and stories. Sketching diagrams, connecting themes, and making creative projects help new lessons click fast.',
      image: 'assets/calico-cat.png',
      alt: 'Friendly flat-illustrated Calico Cat mascot holding a notebook and pencil',
      pillClass: 'pill-calico',
      themeClass: 'theme-calico',
      approachTags: ['Visual Story Mapping', 'Sketch & Doodle Notes', 'Creative Mini-Projects'],
    },
  };

  // 8 personality questions (balanced max=8, weight=11 per cat) + 7 knowledge warmups
  var QUESTIONS = [
    {
      id: 'q1',
      type: 'personality',
      text: 'When a new group project begins, which role do you jump into first?',
      options: [
        { label: 'Rally the team and share big ideas out loud', traits: { orange: 1 } },
        { label: 'Read the instructions carefully and make a clear plan', traits: { black: 1 } },
        { label: 'Design the layout, drawings, or visual storyboard', traits: { calico: 1 } },
        { label: 'Test out a little bit of everything with the team', traits: { orange: 0.5, black: 0.5, calico: 0.5 } },
      ],
    },
    {
      id: 'q2',
      type: 'knowledge',
      text: 'Which fraction is equal to 50%?',
      options: [{ label: '1 / 4' }, { label: '1 / 2' }, { label: '2 / 3' }, { label: '3 / 5' }],
      correctIndex: 1,
    },
    {
      id: 'q3',
      type: 'personality',
      text: 'When a tricky science puzzle comes up in class, what helps you crack it first?',
      options: [
        { label: 'Talk it out with a partner or small group', traits: { orange: 1 } },
        { label: 'Try a hands-on experiment right away', traits: { orange: 0.5, black: 0.5 } },
        { label: 'Read the clues quietly and take notes', traits: { black: 1 } },
        { label: 'Sketch a quick doodle or story map', traits: { calico: 1 } },
      ],
    },
    {
      id: 'q4',
      type: 'knowledge',
      text: 'Which gas do plants take in from the air to make food during photosynthesis?',
      options: [{ label: 'Oxygen' }, { label: 'Carbon dioxide' }, { label: 'Helium' }, { label: 'Nitrogen' }],
      correctIndex: 1,
    },
    {
      id: 'q5',
      type: 'personality',
      text: 'If you finish a class activity early, what sounds most fun?',
      options: [
        { label: 'Explore a quiet book in the reading corner', traits: { black: 1 } },
        { label: 'Help a classmate with their project', traits: { orange: 1 } },
        { label: 'Draw a comic about what we just learned', traits: { calico: 1 } },
        { label: 'Build a clever bonus riddle for the class', traits: { black: 0.5, calico: 0.5 } },
      ],
    },
    {
      id: 'q6',
      type: 'knowledge',
      text: 'Which planet in our solar system is known as the "Red Planet"?',
      options: [{ label: 'Venus' }, { label: 'Jupiter' }, { label: 'Mars' }, { label: 'Saturn' }],
      correctIndex: 2,
    },
    {
      id: 'q7',
      type: 'personality',
      text: 'How do you remember a brand-new vocabulary word best?',
      options: [
        { label: 'Picture it or draw a funny doodle next to it', traits: { calico: 1 } },
        { label: 'Use it in a game or say it aloud with friends', traits: { orange: 1 } },
        { label: 'Look up its root meaning and write an example sentence', traits: { black: 1 } },
        { label: 'Turn it into a silly rhyme and act it out', traits: { orange: 0.5, calico: 0.5 } },
      ],
    },
    {
      id: 'q8',
      type: 'knowledge',
      text: 'What is 3 / 4 written as a percentage?',
      options: [{ label: '25%' }, { label: '50%' }, { label: '75%' }, { label: '80%' }],
      correctIndex: 2,
    },
    {
      id: 'q9',
      type: 'personality',
      text: 'Your teacher says you can show what you learned any way you like. You pick:',
      options: [
        { label: 'A mini skit, quiz show, or live demo', traits: { orange: 1 } },
        { label: 'A step-by-step fact sheet or neat timeline', traits: { black: 1 } },
        { label: 'A colorful poster, comic strip, or short story', traits: { calico: 1 } },
        { label: 'An illustrated guide with fun trivia questions', traits: { black: 0.5, calico: 0.5 } },
      ],
    },
    {
      id: 'q10',
      type: 'knowledge',
      text: 'Which of these is a complete sentence?',
      options: [
        { label: 'Running down the sunny hallway.' },
        { label: 'The sleepy kitten curled up on the chair.' },
        { label: 'Because we finished our homework early.' },
        { label: 'Blue backpacks near the big window.' },
      ],
      correctIndex: 1,
    },
    {
      id: 'q11',
      type: 'personality',
      text: 'When you start a craft or maker challenge, how do you begin?',
      options: [
        { label: 'Compare materials and test which fits best', traits: { black: 1 } },
        { label: 'Pick your favorite colors and imagine a theme', traits: { calico: 1 } },
        { label: 'Dive right in and swap ideas with neighbors', traits: { orange: 1 } },
        { label: 'Try a bold experiment to see what happens first', traits: { orange: 0.5, black: 0.5 } },
      ],
    },
    {
      id: 'q12',
      type: 'knowledge',
      text: 'How many degrees are in a right angle?',
      options: [{ label: '45°' }, { label: '60°' }, { label: '90°' }, { label: '180°' }],
      correctIndex: 2,
    },
    {
      id: 'q13',
      type: 'personality',
      text: 'If a classmate looks stuck on a problem, what do you usually do?',
      options: [
        { label: 'Draw a quick picture to show the idea visually', traits: { calico: 1 } },
        { label: 'Cheer them on and talk through it together', traits: { orange: 1 } },
        { label: 'Walk through the clues one neat step at a time', traits: { black: 1 } },
        { label: 'Sketch a hands-on example you can try side by side', traits: { orange: 0.5, calico: 0.5 } },
      ],
    },
    {
      id: 'q14',
      type: 'knowledge',
      text: 'What causes day and night on Earth?',
      options: [
        { label: 'The Moon moving in front of the Sun' },
        { label: 'Earth spinning on its axis' },
        { label: 'Clouds blocking the sunlight' },
        { label: 'Earth orbiting the Moon' },
      ],
      correctIndex: 1,
    },
    {
      id: 'q15',
      type: 'personality',
      text: 'Pick your dream Friday classroom bonus activity!',
      options: [
        { label: 'Mystery escape-box challenge with clever clues', traits: { black: 1 } },
        { label: 'Team trivia tournament with goofy sound effects', traits: { orange: 1 } },
        { label: 'Create-your-own-mascot art and story jam', traits: { calico: 1 } },
        { label: 'A surprise mix of games, clues, and doodles!', traits: { orange: 0.5, black: 0.5, calico: 0.5 } },
      ],
    },
  ];

  var SEED_RESULTS = [
    { id: 'seed-1', name: 'Maya Lin', className: 'Grade 5A', catId: 'orange', scorePercent: 57, correctCount: 4, totalKnowledge: 7, approach: 'Hands-on Group Games', completedAt: '2026-12-18T09:15:00Z' },
    { id: 'seed-2', name: 'Liam Patel', className: 'Grade 5A', catId: 'black', scorePercent: 86, correctCount: 6, totalKnowledge: 7, approach: 'Independent Deep-Dives', completedAt: '2026-12-18T09:22:00Z' },
    { id: 'seed-3', name: 'Sofia Alvarez', className: 'Grade 5B', catId: 'calico', scorePercent: 71, correctCount: 5, totalKnowledge: 7, approach: 'Visual Story Mapping', completedAt: '2026-12-18T10:05:00Z' },
    { id: 'seed-4', name: 'Noah Kim', className: 'Grade 5B', catId: 'orange', scorePercent: 71, correctCount: 5, totalKnowledge: 7, approach: 'Peer Pair Discussions', completedAt: '2026-12-18T10:12:00Z' },
    { id: 'seed-5', name: 'Chloe Brooks', className: 'Grade 5A', catId: 'black', scorePercent: 100, correctCount: 7, totalKnowledge: 7, approach: 'Step-by-Step Checklists', completedAt: '2026-12-18T10:30:00Z' },
    { id: 'seed-6', name: 'Ethan Nguyen', className: 'Grade 5B', catId: 'orange', scorePercent: 57, correctCount: 4, totalKnowledge: 7, approach: 'Active Team Challenges', completedAt: '2026-12-18T11:02:00Z' },
    { id: 'seed-7', name: 'Hannah Okafor', className: 'Grade 5A', catId: 'calico', scorePercent: 86, correctCount: 6, totalKnowledge: 7, approach: 'Sketch & Doodle Notes', completedAt: '2026-12-18T11:18:00Z' },
  ];

  /* ------------------------------------------------------------------------
     2. Storage & Scoring Helpers
     ------------------------------------------------------------------------ */
  var KEYS = {
    STUDENT_NAME: 'purr_student_name',
    STUDENT_CLASS: 'purr_student_class',
    ANSWERS: 'purr_quiz_answers',
    LATEST_RESULT: 'purr_latest_result',
    ALL_RESULTS: 'purr_all_results_v1',
  };

  function safeGet(storage, key) {
    try { return storage.getItem(key); } catch (e) { return null; }
  }

  function safeSet(storage, key, val) {
    try { storage.setItem(key, val); } catch (e) {}
  }

  function safeRemove(storage, key) {
    try { storage.removeItem(key); } catch (e) {}
  }

  function getKnowledgeTier(percent) {
    if (percent >= 80) {
      return {
        label: 'Curious Mastermind',
        tip: 'Encouraging tip: You already have a super strong foundation! Try tackling open-ended mini-challenges or helping teammates talk through tricky steps.',
      };
    }
    if (percent >= 50) {
      return {
        label: 'Growing Explorer',
        tip: 'Encouraging tip: You already have a solid starting base! Pairing quick visual examples with interactive group practice will help new concepts stick right away.',
      };
    }
    return {
      label: 'Bright Beginner',
      tip: 'Encouraging tip: Every great explorer starts right here! Short hands-on warmups and colorful step-by-step clues will help you build confidence fast.',
    };
  }

  function getAllResults() {
    var raw = safeGet(localStorage, KEYS.ALL_RESULTS);
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {}
    }
    var copy = SEED_RESULTS.slice();
    safeSet(localStorage, KEYS.ALL_RESULTS, JSON.stringify(copy));
    return copy;
  }

  function saveResult(result) {
    safeSet(sessionStorage, KEYS.LATEST_RESULT, JSON.stringify(result));
    var list = getAllResults();
    list.unshift(result);
    safeSet(localStorage, KEYS.ALL_RESULTS, JSON.stringify(list));
  }

  function getLatestResult() {
    var raw = safeGet(sessionStorage, KEYS.LATEST_RESULT);
    if (raw) {
      try { return JSON.parse(raw); } catch (e) {}
    }
    var list = getAllResults();
    return list.length > 0 ? list[0] : null;
  }

  function computeResult(answers) {
    var traits = { orange: 0, black: 0, calico: 0 };
    var correctCount = 0;
    var totalKnowledge = 0;

    QUESTIONS.forEach(function (q, idx) {
      var picked = answers[idx];
      if (q.type === 'knowledge') {
        totalKnowledge += 1;
        if (picked === q.correctIndex) correctCount += 1;
      } else if (typeof picked === 'number' && q.options[picked] && q.options[picked].traits) {
        Object.keys(q.options[picked].traits).forEach(function (cat) {
          traits[cat] += q.options[picked].traits[cat];
        });
      }
    });

    var winningCat = 'orange';
    var best = -1;
    ['orange', 'black', 'calico'].forEach(function (cat) {
      if (traits[cat] > best) {
        best = traits[cat];
        winningCat = cat;
      }
    });

    var scorePercent = totalKnowledge > 0 ? Math.round((correctCount / totalKnowledge) * 100) : 0;
    var profile = CAT_PROFILES[winningCat];
    var tier = getKnowledgeTier(scorePercent);

    return {
      id: 'res-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      name: (safeGet(sessionStorage, KEYS.STUDENT_NAME) || '').trim() || 'Guest Student',
      className: (safeGet(sessionStorage, KEYS.STUDENT_CLASS) || '').trim() || 'Unassigned',
      catId: winningCat,
      scorePercent: scorePercent,
      correctCount: correctCount,
      totalKnowledge: totalKnowledge,
      tierLabel: tier.label,
      tip: tier.tip,
      approach: profile.approachTags[correctCount % profile.approachTags.length],
      completedAt: new Date().toISOString(),
    };
  }

  function resultsToCsv(results) {
    var header = ['Student Name', 'Class', 'Cat Personality', 'Knowledge Score (%)', 'Correct / Total', 'Suggested Teaching Approach', 'Completed At'];
    function esc(v) {
      return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    }
    var lines = results.map(function (r) {
      var catName = CAT_PROFILES[r.catId] ? CAT_PROFILES[r.catId].name : r.catId;
      return [
        esc(r.name),
        esc(r.className),
        esc(catName),
        esc(r.scorePercent),
        esc((r.correctCount != null ? r.correctCount : '') + ' / ' + (r.totalKnowledge != null ? r.totalKnowledge : 7)),
        esc(r.approach),
        esc(r.completedAt),
      ].join(',');
    });
    return [header.map(esc).join(',')].concat(lines).join('\n');
  }

  /* ------------------------------------------------------------------------
     3. Page Initializers
     ------------------------------------------------------------------------ */
  function initWelcomePage() {
    var form = document.getElementById('start-quiz-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = document.getElementById('student-name');
      var classInput = document.getElementById('student-class');
      safeSet(sessionStorage, KEYS.STUDENT_NAME, nameInput ? nameInput.value.trim() : '');
      safeSet(sessionStorage, KEYS.STUDENT_CLASS, classInput ? classInput.value.trim() : '');
      safeRemove(sessionStorage, KEYS.ANSWERS);
      window.location.href = 'quiz.html';
    });
  }

  function initQuizPage() {
    var cardEl = document.getElementById('question-card');
    var optionsList = document.getElementById('options-list');
    var questionText = document.getElementById('question-text');
    var typeBadge = document.getElementById('question-type-badge');
    var counterEl = document.getElementById('question-counter');
    var progressBar = document.getElementById('progress-bar');
    var progressFill = document.getElementById('progress-fill');
    var validationMsg = document.getElementById('validation-msg');
    var prevBtn = document.getElementById('prev-btn');
    var nextBtn = document.getElementById('next-btn');
    var nextLabel = document.getElementById('next-label');

    var TOTAL = QUESTIONS.length;
    var LETTERS = ['A', 'B', 'C', 'D'];
    var currentIdx = 0;

    var saved = [];
    try {
      var raw = safeGet(sessionStorage, KEYS.ANSWERS);
      if (raw) saved = JSON.parse(raw);
    } catch (e) {}

    var answers = Array.isArray(saved) && saved.length === TOTAL
      ? saved
      : new Array(TOTAL).fill(null);

    function updateOptionStates(selectedIdx) {
      var btns = optionsList.querySelectorAll('.option-card');
      btns.forEach(function (btn, i) {
        var isSelected = i === selectedIdx;
        btn.classList.toggle('is-selected', isSelected);
        btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
        btn.setAttribute('tabindex', isSelected || (selectedIdx === null && i === 0) ? '0' : '-1');
      });
    }

    function selectOption(idx, moveFocus) {
      answers[currentIdx] = idx;
      safeSet(sessionStorage, KEYS.ANSWERS, JSON.stringify(answers));
      validationMsg.hidden = true;
      updateOptionStates(idx);
      if (moveFocus) {
        var btns = optionsList.querySelectorAll('.option-card');
        if (btns[idx]) btns[idx].focus();
      }
    }

    function renderQuestion() {
      var q = QUESTIONS[currentIdx];
      var num = currentIdx + 1;
      var pct = ((num / TOTAL) * 100).toFixed(2) + '%';

      counterEl.textContent = 'Question ' + num + ' / ' + TOTAL;
      progressBar.setAttribute('aria-valuenow', String(num));
      progressBar.setAttribute('aria-valuemax', String(TOTAL));
      progressFill.style.width = pct;

      if (q.type === 'knowledge') {
        typeBadge.textContent = 'Quick Brain Warmup';
        typeBadge.className = 'pill pill-primary';
      } else {
        typeBadge.textContent = 'Personality Clue';
        typeBadge.className = 'pill pill-orange';
      }

      questionText.textContent = q.text;
      validationMsg.hidden = true;
      optionsList.innerHTML = '';

      q.options.forEach(function (opt, i) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-card';
        btn.setAttribute('role', 'radio');
        btn.setAttribute('data-option-index', String(i));

        var letter = document.createElement('span');
        letter.className = 'option-letter';
        letter.textContent = LETTERS[i] || String(i + 1);

        var label = document.createElement('span');
        label.className = 'option-label';
        label.textContent = opt.label;

        btn.appendChild(letter);
        btn.appendChild(label);

        btn.addEventListener('click', function () {
          selectOption(i, false);
        });

        btn.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            selectOption((i + 1) % q.options.length, true);
          } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            selectOption((i - 1 + q.options.length) % q.options.length, true);
          }
        });

        optionsList.appendChild(btn);
      });

      updateOptionStates(answers[currentIdx]);
      prevBtn.disabled = currentIdx === 0;
      nextLabel.textContent = currentIdx === TOTAL - 1 ? 'See My Cat Result' : 'Next';

      cardEl.classList.remove('animate-enter');
      void cardEl.offsetWidth;
      cardEl.classList.add('animate-enter');
    }

    prevBtn.addEventListener('click', function () {
      if (currentIdx > 0) {
        currentIdx -= 1;
        renderQuestion();
      }
    });

    nextBtn.addEventListener('click', function () {
      if (answers[currentIdx] === null || answers[currentIdx] === undefined) {
        validationMsg.hidden = false;
        var first = optionsList.querySelector('.option-card');
        if (first) first.focus();
        return;
      }
      if (currentIdx >= TOTAL - 1) {
        saveResult(computeResult(answers));
        window.location.href = 'result.html';
        return;
      }
      currentIdx += 1;
      renderQuestion();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && document.activeElement && document.activeElement.classList.contains('option-card')) {
        e.preventDefault();
        nextBtn.click();
      }
    });

    renderQuestion();
  }

  function initResultPage() {
    var result = getLatestResult();
    if (!result) {
      window.location.href = 'index.html';
      return;
    }

    var profile = CAT_PROFILES[result.catId] || CAT_PROFILES.orange;
    var tier = result.tierLabel
      ? { label: result.tierLabel, tip: result.tip }
      : getKnowledgeTier(result.scorePercent);

    document.getElementById('mascot-frame').className = 'mascot-frame ' + profile.themeClass;
    var img = document.getElementById('mascot-img');
    img.src = profile.image;
    img.alt = profile.alt;

    document.getElementById('personality-badge').className = 'pill pill-md ' + profile.pillClass;

    var meta = [];
    if (result.name) meta.push(result.name);
    if (result.className && result.className !== 'Unassigned') meta.push(result.className);
    document.getElementById('student-meta').textContent = meta.join(' · ');

    document.getElementById('result-headline').textContent = profile.headline;
    document.getElementById('result-description').textContent = profile.description;
    document.getElementById('score-percent').textContent = result.scorePercent + '%';
    document.getElementById('tier-badge').textContent = tier.label;

    var bar = document.getElementById('score-bar');
    bar.setAttribute('aria-valuenow', String(result.scorePercent));
    bar.setAttribute('aria-label', 'Basic Knowledge Level ' + result.scorePercent + ' percent');
    requestAnimationFrame(function () {
      document.getElementById('score-fill').style.width = result.scorePercent + '%';
    });

    if (typeof result.correctCount === 'number' && typeof result.totalKnowledge === 'number') {
      document.getElementById('score-detail').textContent =
        result.correctCount + ' out of ' + result.totalKnowledge + ' warmup questions answered accurately';
    }
    document.getElementById('score-tip').textContent = tier.tip;
    document.getElementById('approach-tag').textContent = result.approach || profile.approachTags[0];

    var shareBtn = document.getElementById('share-btn');
    var shareLabel = document.getElementById('share-label');
    var shareText =
      (result.name || 'I') + ' got ' + profile.name +
      ' on Purrsonality with a ' + result.scorePercent + '% Basic Knowledge Level (' +
      tier.label + ')! Suggested learning style: ' + (result.approach || profile.approachTags[0]) + '.';

    function flashLabel(msg) {
      shareLabel.textContent = msg;
      setTimeout(function () {
        shareLabel.textContent = 'Copy / Share Result';
      }, 2200);
    }

    shareBtn.addEventListener('click', function () {
      if (navigator.share) {
        navigator.share({ title: 'My Purrsonality Cat Result', text: shareText })
          .then(function () { flashLabel('Shared!'); })
          .catch(function () {});
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText)
          .then(function () { flashLabel('Copied to Clipboard!'); })
          .catch(function () { flashLabel('Saved in Dashboard!'); });
      } else {
        flashLabel('Saved in Dashboard!');
      }
    });

    document.getElementById('print-btn').addEventListener('click', function () {
      window.print();
    });
  }

  function initTeacherPage() {
    var allResults = getAllResults();
    var searchInput = document.getElementById('student-search');
    var rowsBody = document.getElementById('student-rows');
    var emptyState = document.getElementById('empty-state');

    function renderMetrics(results) {
      var total = results.length;
      document.getElementById('stat-total').textContent = String(total);

      var classes = {};
      var scoreSum = 0;
      var counts = { orange: 0, black: 0, calico: 0 };

      results.forEach(function (r) {
        if (r.className && r.className !== 'Unassigned') classes[r.className] = true;
        scoreSum += Number(r.scorePercent) || 0;
        if (Object.prototype.hasOwnProperty.call(counts, r.catId)) counts[r.catId] += 1;
      });

      var classList = Object.keys(classes).sort();
      document.getElementById('stat-classes').textContent = classList.length > 0 ? classList.join(' · ') : 'No classes yet';

      var avg = total > 0 ? Math.round(scoreSum / total) : 0;
      document.getElementById('stat-avg').textContent = avg + '%';
      document.getElementById('stat-avg-bar').style.width = avg + '%';

      var ariaParts = [];
      ['orange', 'black', 'calico'].forEach(function (catId) {
        var count = counts[catId];
        var pct = total > 0 ? Math.round((count / total) * 100) : 0;
        var barHeight = count > 0 ? Math.max(Math.round(pct * 0.68), 6) : 0;
        document.getElementById('bar-' + catId).style.height = barHeight + '%';
        document.getElementById('pct-' + catId).textContent = pct + '%';
        var label = CAT_PROFILES[catId].name + ': ' + count + ' student' + (count === 1 ? '' : 's') + ' (' + pct + '%)';
        document.getElementById('bar-wrap-' + catId).setAttribute('title', label);
        ariaParts.push(label);
      });
      document.getElementById('chart-container').setAttribute('aria-label', 'Cat Personality Breakdown: ' + ariaParts.join(', '));
    }

    function renderTable(results) {
      var q = (searchInput.value || '').toLowerCase().trim();
      var filtered = results.filter(function (r) {
        if (!q) return true;
        var catName = CAT_PROFILES[r.catId] ? CAT_PROFILES[r.catId].name : r.catId;
        var hay = [r.name, r.className, catName, r.approach, r.scorePercent + '%'].join(' ').toLowerCase();
        return hay.indexOf(q) !== -1;
      });

      rowsBody.innerHTML = '';
      emptyState.hidden = filtered.length > 0;

      filtered.forEach(function (r) {
        var profile = CAT_PROFILES[r.catId] || CAT_PROFILES.orange;
        var tr = document.createElement('tr');

        var tdName = document.createElement('td');
        tdName.textContent = r.name || 'Guest Student';

        var tdClass = document.createElement('td');
        tdClass.className = 'text-muted';
        tdClass.textContent = r.className || 'Unassigned';

        var tdCat = document.createElement('td');
        var catPill = document.createElement('span');
        catPill.className = 'pill ' + profile.pillClass;
        var img = document.createElement('img');
        img.src = profile.image;
        img.alt = '';
        img.className = 'table-avatar';
        var catText = document.createElement('span');
        catText.textContent = profile.name;
        catPill.appendChild(img);
        catPill.appendChild(catText);
        tdCat.appendChild(catPill);

        var tdScore = document.createElement('td');
        tdScore.className = 'mono-text tabular-nums';
        tdScore.textContent = (r.scorePercent != null ? r.scorePercent : 0) + '%';

        var tdApproach = document.createElement('td');
        var approachPill = document.createElement('span');
        approachPill.className = 'pill pill-primary';
        approachPill.textContent = r.approach || profile.approachTags[0];
        tdApproach.appendChild(approachPill);

        tr.appendChild(tdName);
        tr.appendChild(tdClass);
        tr.appendChild(tdCat);
        tr.appendChild(tdScore);
        tr.appendChild(tdApproach);
        rowsBody.appendChild(tr);
      });
    }

    function renderAll() {
      renderMetrics(allResults);
      renderTable(allResults);
    }

    searchInput.addEventListener('input', function () {
      renderTable(allResults);
    });

    document.getElementById('export-csv-btn').addEventListener('click', function () {
      var csv = resultsToCsv(allResults);
      var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'purrsonality-student-results.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });

    document.getElementById('reset-demo-btn').addEventListener('click', function () {
      allResults = SEED_RESULTS.slice();
      safeSet(localStorage, KEYS.ALL_RESULTS, JSON.stringify(allResults));
      renderAll();
    });

    document.getElementById('clear-data-btn').addEventListener('click', function () {
      if (window.confirm('Clear all saved student quiz results from this browser?')) {
        allResults = [];
        safeSet(localStorage, KEYS.ALL_RESULTS, JSON.stringify([]));
        safeRemove(sessionStorage, KEYS.LATEST_RESULT);
        renderAll();
      }
    });

    renderAll();
  }

  /* ------------------------------------------------------------------------
     4. Auto-boot based on <body data-page="...">
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.getAttribute('data-page');
    if (page === 'welcome') initWelcomePage();
    else if (page === 'quiz') initQuizPage();
    else if (page === 'result') initResultPage();
    else if (page === 'teacher') initTeacherPage();
  });

  // Expose core helpers for automated checks / reuse
  window.PURR_APP = {
    CAT_PROFILES: CAT_PROFILES,
    QUESTIONS: QUESTIONS,
    SEED_RESULTS: SEED_RESULTS,
    getKnowledgeTier: getKnowledgeTier,
    computeResult: computeResult,
    resultsToCsv: resultsToCsv,
  };
})();
