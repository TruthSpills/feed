const CONTENT = {
  categories: {
    "basics": ["Basics", ["hello", "thanks", "goodbye", "excuse-me", "dont-understand", "speak-slowly", "help"]],
    "food": ["Food & drink", ["water", "order-this", "menu", "no-spice", "bill"]],
    "market": ["Shopping", ["how-much", "too-expensive", "card"]],
    "getting-around": ["Getting around", ["go-here", "toilet", "far", "turn-left", "turn-right"]]
  },
  phrases: {
    "hello": {"english": "Hello", "ka": "สวัสดีค่ะ", "krub": "สวัสดีครับ", "reading": "sa-wat-dee"},
    "thanks": {"english": "Thank you", "ka": "ขอบคุณค่ะ", "krub": "ขอบคุณครับ", "reading": "khop-khun"},
    "goodbye": {"english": "I’m off now. Bye!", "ka": "ไปก่อนนะคะ", "krub": "ไปก่อนนะครับ", "reading": "pai kon na"},
    "excuse-me": {"english": "Excuse me", "ka": "ขอโทษค่ะ", "krub": "ขอโทษครับ", "reading": "kho-thot"},
    "dont-understand": {"english": "I don’t understand", "ka": "ไม่เข้าใจค่ะ", "krub": "ไม่เข้าใจครับ", "reading": "mai khao-jai"},
    "speak-slowly": {"english": "Could you speak slowly?", "ka": "พูดช้า ๆ ได้ไหมคะ", "krub": "พูดช้า ๆ ได้ไหมครับ", "reading": "phuut chaa chaa dai mai"},
    "water": {"english": "One bottle of plain water, please", "ka": "ขอน้ำเปล่าหนึ่งขวดค่ะ", "krub": "ขอน้ำเปล่าหนึ่งขวดครับ", "reading": "kho nam plao nueng khuat"},
    "order-this": {"english": "I’ll have this, please", "ka": "เอาอันนี้ค่ะ", "krub": "เอาอันนี้ครับ", "reading": "ao an nee"},
    "bill": {"english": "The bill, please", "ka": "เช็กบิลด้วยค่ะ", "krub": "เช็กบิลด้วยครับ", "reading": "chek bin duai"},
    "how-much": {"english": "How much is this?", "ka": "อันนี้เท่าไหร่คะ", "krub": "อันนี้เท่าไหร่ครับ", "reading": "an nee thao-rai"},
    "too-expensive": {"english": "It’s too expensive", "ka": "แพงไปค่ะ", "krub": "แพงไปครับ", "reading": "phaeng pai"},
    "card": {"english": "Can I pay by card?", "ka": "จ่ายด้วยบัตรได้ไหมคะ", "krub": "จ่ายด้วยบัตรได้ไหมครับ", "reading": "jai duai bat dai mai"},
    "toilet": {"english": "Where’s the toilet?", "ka": "ห้องน้ำอยู่ที่ไหนคะ", "krub": "ห้องน้ำอยู่ที่ไหนครับ", "reading": "hong-nam yoo thee nai"},
    "far": {"english": "Is it far?", "ka": "ไกลไหมคะ", "krub": "ไกลไหมครับ", "reading": "klai mai"},
    "go-here": {"english": "Can you take me here?", "ka": "ไปที่นี่ได้ไหมคะ", "krub": "ไปที่นี่ได้ไหมครับ", "reading": "pai thee nee dai mai"},
    "no-spice": {"english": "No chilli, please", "ka": "ไม่ใส่พริกค่ะ", "krub": "ไม่ใส่พริกครับ", "reading": "mai sai phrik"},
    "menu": {"english": "Could I have a menu?", "ka": "ขอเมนูหน่อยได้ไหมคะ", "krub": "ขอเมนูหน่อยได้ไหมครับ", "reading": "kho may-noo noi dai mai"},
    "turn-left": {"english": "Turn left, please", "ka": "เลี้ยวซ้ายค่ะ", "krub": "เลี้ยวซ้ายครับ", "reading": "liao sai"},
    "turn-right": {"english": "Turn right, please", "ka": "เลี้ยวขวาค่ะ", "krub": "เลี้ยวขวาครับ", "reading": "liao khwaa"},
    "help": {"english": "Could you help me?", "ka": "ช่วยหน่อยได้ไหมคะ", "krub": "ช่วยหน่อยได้ไหมครับ", "reading": "chuai noi dai mai"}
  },
  prices: [
    [20, "ยี่สิบบาท", [12, 200]],
    [45, "สี่สิบห้าบาท", [54, 450]],
    [90, "เก้าสิบบาท", [19, 900]],
    [150, "หนึ่งร้อยห้าสิบบาท", [105, 510]],
    [375, "สามร้อยเจ็ดสิบห้าบาท", [357, 735]],
    [500, "ห้าร้อยบาท", [50, 1500]],
    [650, "หกร้อยห้าสิบบาท", [560, 615]],
    [1200, "หนึ่งพันสองร้อยบาท", [1020, 2100]]
  ]
};

(() => {
  const { categories, phrases, prices } = CONTENT;
  const element = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const phraseSelect = element('phrase-select');
  const categoryButtons = element('categories');
  const answerButtons = element('price-answers');
  const priceFeedback = element('price-feedback');
  const nextPrice = element('next-price');
  const skipPrice = element('skip-price');
  const soundHelp = element('sound-help');
  const status = element('status');
  const player = document.querySelector('audio');
  const dialog = document.querySelector('dialog');
  const endingButtons = [...document.querySelectorAll('[data-ending]')];
  const priceAudioButtons = [...element('price-audio').querySelectorAll('button')];

  const back = new URL('/', location.origin);
  const ref = params.get('ref');
  const source = params.get('from');
  if (ref && /^[A-Z0-9]{2,32}$/.test(ref)) back.searchParams.set('ref', ref);
  back.hash = ['guide', 'naka-market'].includes(source) ? source : 'home';
  element('back').href = back.href;

  let ending = 'ka';
  try {
    if (localStorage.getItem('ht_thai_ending') === 'krub') ending = 'krub';
  } catch { /* The switch still works for this visit. */ }

  let mode;
  let game;
  let audioAttempt = 0;
  let phoneFallback;

  function makeButton(label) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    return button;
  }

  for (const [id, [label]] of Object.entries(categories)) {
    const button = makeButton(label);
    button.dataset.category = id;
    button.addEventListener('click', () => openCategory(id));
    categoryButtons.append(button);
  }

  function renderPhrase() {
    const phrase = phrases[phraseSelect.value];
    element('phrase-heading').textContent = phrase.english;
    element('phrase-thai').textContent = phrase[ending];
    element('phrase-reading').textContent = phrase.reading + (ending === 'ka' ? ' kha' : ' khrap');
    for (const button of endingButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.ending === ending));
    }
  }

  function openCategory(id) {
    clearSound();
    for (const button of categoryButtons.children) {
      button.setAttribute('aria-pressed', String(button.dataset.category === id));
    }
    phraseSelect.replaceChildren(...categories[id][1].map(key => new Option(phrases[key].english, key)));
    renderPhrase();
  }

  function openMode(next) {
    clearSound();
    mode = next;
    const showPhrases = mode === 'phrasebook';
    element('open-phrases').setAttribute('aria-pressed', String(showPhrases));
    element('open-prices').setAttribute('aria-pressed', String(!showPhrases));
    element('phrasebook').hidden = !showPhrases;
    element('prices').hidden = showPhrases;
    if (!showPhrases && !game) startGame();
  }

  function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function startGame() {
    game = { rounds: shuffle(prices).slice(0, 6), round: 0, points: 0, finished: false };
    drawPrice();
  }

  function drawPrice() {
    const [amount, , choices] = game.rounds[game.round];
    game.answered = false;
    element('price-score').textContent = `Round ${game.round + 1} of ${game.rounds.length} · ${game.points} correct`;
    element('price-prompt').hidden = false;
    element('price-audio').hidden = false;
    answerButtons.hidden = false;
    priceFeedback.textContent = '';
    element('price-thai').hidden = true;
    skipPrice.hidden = true;
    nextPrice.hidden = true;
    answerButtons.replaceChildren(...shuffle([amount, ...choices]).map(value => {
      const button = makeButton(formatBaht(value));
      button.dataset.amount = value;
      button.disabled = true;
      button.addEventListener('click', () => answerPrice(value));
      return button;
    }));
  }

  function formatBaht(value) {
    return '฿' + value.toLocaleString('en-GB');
  }

  function enableChoices() {
    if (mode !== 'prices' || game.answered) return;
    for (const button of answerButtons.children) button.disabled = false;
  }

  function answerPrice(value) {
    if (game.answered) return;
    clearSound();
    game.answered = true;
    const [amount, thai] = game.rounds[game.round];
    if (value === amount) game.points += 1;
    for (const button of answerButtons.children) {
      button.disabled = true;
      const choice = Number(button.dataset.amount);
      if (choice === amount) button.classList.add('correct');
      else if (choice === value) button.classList.add('incorrect');
    }
    element('price-score').textContent = `Round ${game.round + 1} of ${game.rounds.length} · ${game.points} correct`;
    priceFeedback.textContent = value === amount ? `Correct! ${formatBaht(amount)}.` : `The price was ${formatBaht(amount)}.`;
    element('price-thai').textContent = thai;
    element('price-thai').hidden = false;
    skipPrice.hidden = true;
    nextPrice.textContent = game.round + 1 < game.rounds.length ? 'Next price' : 'See your score';
    nextPrice.hidden = false;
    nextPrice.focus();
  }

  function advancePrice() {
    clearSound();
    if (game.finished) {
      startGame();
      priceAudioButtons[0].focus();
    } else if (game.round + 1 < game.rounds.length) {
      game.round += 1;
      drawPrice();
      priceAudioButtons[0].focus();
    } else {
      game.finished = true;
      element('price-score').textContent = 'Game complete';
      element('price-prompt').hidden = true;
      element('price-audio').hidden = true;
      answerButtons.hidden = true;
      element('price-thai').hidden = true;
      priceFeedback.textContent = `You heard ${game.points} out of ${game.rounds.length} prices correctly.`;
      nextPrice.textContent = 'Play again';
      nextPrice.focus();
    }
  }

  function clearSound() {
    audioAttempt += 1;
    player.pause();
    if (window.speechSynthesis?.speaking || window.speechSynthesis?.pending) window.speechSynthesis.cancel();
    phoneFallback = null;
    soundHelp.hidden = true;
    status.textContent = '';
  }

  function thaiVoice() {
    const thai = (window.speechSynthesis?.getVoices() || []).filter(voice => /^th(?:[-_]|$)/i.test(voice.lang));
    return thai.find(voice => voice.localService) || thai[0];
  }

  function showSoundFallback(text, rate, inGame) {
    if (thaiVoice() && typeof SpeechSynthesisUtterance !== 'undefined') {
      phoneFallback = { text, rate, inGame };
      soundHelp.hidden = false;
      status.textContent = 'The clip could not play. You can try your phone’s Thai voice.';
    } else {
      status.textContent = inGame ? 'The clip could not play. Try again or skip this price.' : 'The clip could not play. You can still use the reading hint or show the Thai text.';
    }
    if (inGame && !game.answered) skipPrice.hidden = false;
  }

  async function listen(rate) {
    clearSound();
    const attempt = audioAttempt;
    const inGame = mode === 'prices';
    const key = phraseSelect.value;
    const [amount, priceThai] = inGame ? game.rounds[game.round] : [];
    const clip = inGame ? `price-${amount}` : `${key}-${ending}`;
    const text = inGame ? priceThai : phrases[key][ending];
    try {
      if (player.dataset.clip !== clip) {
        player.src = clip + '.mp3';
        player.dataset.clip = clip;
      } else if (player.error) {
        player.load();
      }
      player.currentTime = 0;
      player.preservesPitch = true;
      player.playbackRate = rate;
      await player.play();
      if (attempt === audioAttempt && inGame) enableChoices();
    } catch {
      if (attempt === audioAttempt) showSoundFallback(text, rate, inGame);
    }
  }

  soundHelp.addEventListener('click', () => {
    const fallback = phoneFallback;
    const voice = thaiVoice();
    if (!fallback || !voice) return;
    const { text, rate, inGame } = fallback;
    clearSound();
    const attempt = audioAttempt;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = rate;
    utterance.onstart = () => { if (attempt === audioAttempt && inGame) enableChoices(); };
    utterance.onerror = () => {
      if (attempt !== audioAttempt) return;
      status.textContent = 'The phone voice could not play.';
      if (inGame && !game.answered) skipPrice.hidden = false;
    };
    window.speechSynthesis.speak(utterance);
  });

  for (const button of document.querySelectorAll('[data-listen]')) {
    button.addEventListener('click', () => listen(Number(button.dataset.listen)));
  }
  for (const button of endingButtons) {
    button.addEventListener('click', () => {
      clearSound();
      ending = button.dataset.ending;
      try { localStorage.setItem('ht_thai_ending', ending); } catch { /* Optional preference. */ }
      renderPhrase();
    });
  }
  phraseSelect.addEventListener('change', () => {
    clearSound();
    renderPhrase();
  });
  element('show-thai').addEventListener('click', () => {
    element('large-thai').textContent = phrases[phraseSelect.value][ending];
    dialog.showModal();
  });
  element('open-phrases').addEventListener('click', () => openMode('phrasebook'));
  element('open-prices').addEventListener('click', () => openMode('prices'));
  nextPrice.addEventListener('click', advancePrice);
  skipPrice.addEventListener('click', () => answerPrice(null));
  addEventListener('pagehide', clearSound);

  const requestedCategory = params.get('section');
  openCategory(Object.hasOwn(categories, requestedCategory) ? requestedCategory : 'basics');
  openMode(params.get('game') === 'price' ? 'prices' : 'phrasebook');
})();
