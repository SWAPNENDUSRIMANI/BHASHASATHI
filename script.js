const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    navLinks.classList.toggle('is-open', !isOpen);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
      navLinks.classList.remove('is-open');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Product preview: an illustrative field, not a real form submission.
const demo = document.querySelector('#demo');

if (demo) {
  const content = {
    bn: {
      explain: 'এই ঘরে আপনার বাবার নাম চাই। স্কুলের নিবন্ধনে যেমন আছে, তেমনি লিখুন।',
      answer: 'আব্দুল করিম',
      announce: [
        'ফাইলটি পড়া হচ্ছে',
        'আপনার উত্তর শোনা হচ্ছে',
        'ফাইলে দেওয়ার আগে উত্তরটি দেখুন',
        'উত্তরটি ফাইলে বসানো হয়েছে'
      ]
    },
    hi: {
      explain: 'इस खेत में आपके पिताजी का नाम पूछा गया है। स्कूल के रिकॉर्ड में जो नाम है, वही लिखें।',
      answer: 'अब्दुल करीम',
      announce: [
        'फ़ील्ड पढ़ा जा रहा है',
        'आपका उत्तर सुना जा रहा है',
        'भरने से पहले उत्तर जाँचें',
        'उत्तर फ़ील्ड में डाल दिया गया'
      ]
    },
    en: {
      explain: 'This field asks for your father’s name. Use the name on your school record.',
      answer: 'Abdul Karim',
      announce: [
        'Reading the field',
        'Listening to your answer',
        'Check the answer before filling',
        'Answer placed in the field'
      ]
    }
  };

  const labels = ['Reading the field', 'Listening to your answer', 'Check the answer', 'Placed in field'];
  const timings = [2800, 3000, 2800, 2400];

  const explainEl = demo.querySelector('[data-explain]');
  const transcriptEl = demo.querySelector('[data-transcript]');
  const answerEl = demo.querySelector('[data-answer]');
  const liveEl = demo.querySelector('[data-live]');
  const field = demo.querySelector('#demo-field');
  const fieldValue = demo.querySelector('[data-field-value]');
  const stepLabel = demo.querySelector('[data-step-label]');
  const fillLabel = demo.querySelector('[data-fill-label]');
  const fillButton = demo.querySelector('[data-fill]');
  const pauseButton = demo.querySelector('[data-pause]');
  const langButtons = demo.querySelectorAll('[data-lang]');
  const stepButtons = demo.querySelectorAll('[data-step]');

  let language = 'bn';
  let state = 0;
  let paused = false;
  let timer = null;
  let typer = null;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function stopTyper() {
    if (typer) {
      clearInterval(typer);
      typer = null;
    }
  }

  function typeAnswer(answer) {
    stopTyper();
    transcriptEl.textContent = '';
    if (reduceMotion.matches) {
      transcriptEl.textContent = answer;
      return;
    }
    let index = 0;
    typer = setInterval(() => {
      index += 1;
      transcriptEl.textContent = answer.slice(0, index);
      if (index >= answer.length) stopTyper();
    }, 55);
  }

  function schedule() {
    clearTimeout(timer);
    if (paused || reduceMotion.matches) return;
    timer = setTimeout(() => {
      state = (state + 1) % 4;
      render();
      schedule();
    }, timings[state]);
  }

  function render() {
    const item = content[language];

    demo.dataset.state = String(state);
    explainEl.textContent = item.explain;
    explainEl.lang = language;
    answerEl.textContent = item.answer;
    answerEl.lang = language;
    transcriptEl.lang = language;
    stepLabel.textContent = labels[state];
    liveEl.textContent = item.announce[state];
    fillLabel.textContent = state === 3 ? 'Placed in field' : 'Fill field';

    const filled = state === 3;
    field.classList.toggle('is-filled', filled);
    fieldValue.textContent = filled ? item.answer : '';

    langButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === language));
    });
    stepButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.step) === state));
    });

    stopTyper();
    transcriptEl.textContent = '';
    if (state === 1) typeAnswer(item.answer);
    if (state === 2 || state === 3) transcriptEl.textContent = item.answer;
  }

  langButtons.forEach((button) => {
    button.addEventListener('click', () => {
      language = button.dataset.lang;
      render();
      schedule();
    });
  });

  stepButtons.forEach((button) => {
    button.addEventListener('click', () => {
      state = Number(button.dataset.step);
      render();
      schedule();
    });
  });

  fillButton.addEventListener('click', () => {
    state = 3;
    render();
    schedule();
  });

  pauseButton.addEventListener('click', () => {
    paused = !paused;
    demo.classList.toggle('is-paused', paused);
    pauseButton.setAttribute('aria-pressed', String(paused));
    pauseButton.setAttribute('aria-label', paused ? 'Play preview' : 'Pause preview');
    if (paused) {
      clearTimeout(timer);
      if (typer) {
        clearInterval(typer);
        typer = null;
      }
    } else {
      if (state === 1) typeAnswer(content[language].answer);
      schedule();
    }
  });

  document.querySelectorAll('[data-jump-lang]').forEach((button) => {
    button.addEventListener('click', () => {
      language = button.dataset.jumpLang;
      state = 2;
      render();
      demo.scrollIntoView({
        behavior: reduceMotion.matches ? 'auto' : 'smooth',
        block: 'center'
      });
      schedule();
    });
  });

  reduceMotion.addEventListener('change', () => {
    pauseButton.hidden = reduceMotion.matches;
    demo.classList.toggle('is-animated', !reduceMotion.matches);
    if (reduceMotion.matches) {
      clearTimeout(timer);
      stopTyper();
      state = 3;
      render();
    } else {
      render();
      schedule();
    }
  });

  pauseButton.hidden = reduceMotion.matches;
  demo.classList.toggle('is-animated', !reduceMotion.matches);
  state = reduceMotion.matches ? 3 : 0;
  render();
  schedule();
}
