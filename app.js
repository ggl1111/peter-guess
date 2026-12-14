/*
 * Петербург в точку — одиночная игра по панорамам Яндекс Карт.
 * Координаты ниже — стартовые точки поиска панорам, а не адреса объектов.
 */

const SPB_BOUNDS = { minLat: 59.55, maxLat: 60.27, minLon: 29.45, maxLon: 30.85 };
const DISTRICTS = {
  'Адмиралтейский': [
    [59.9275, 30.2975], [59.9231, 30.3102], [59.9165, 30.3164], [59.9098, 30.2961],
    [59.9300, 30.3065], [59.9183, 30.3304], [59.9251, 30.3240], [59.9340, 30.3020]
  ],
  'Василеостровский': [
    [59.9443, 30.2788], [59.9322, 30.2631], [59.9479, 30.2872], [59.9250, 30.2465],
    [59.9589, 30.3006], [59.9305, 30.2560], [59.9415, 30.2650], [59.9510, 30.2710]
  ],
  'Выборгский': [
    [59.9727, 30.3469], [59.9868, 30.3478], [60.0000, 30.3305], [59.9871, 30.3135],
    [59.9797, 30.3695], [60.0148, 30.3100], [59.9635, 30.3312], [59.9970, 30.3650]
  ],
  'Калининский': [
    [59.9875, 30.4086], [60.0060, 30.4104], [59.9787, 30.3976], [59.9652, 30.3918],
    [60.0120, 30.3750], [59.9946, 30.3652], [60.0203, 30.4034], [59.9730, 30.4250]
  ],
  'Кировский': [
    [59.8743, 30.2606], [59.8692, 30.2810], [59.8541, 30.2686], [59.8858, 30.2636],
    [59.8664, 30.3109], [59.8871, 30.2458], [59.8760, 30.2970], [59.8590, 30.2910]
  ],
  'Колпинский': [
    [59.7500, 30.5880], [59.7387, 30.6023], [59.7700, 30.5705], [59.7477, 30.6190],
    [59.7510, 30.5505], [59.7244, 30.6135], [59.7588, 30.5900], [59.7360, 30.5780]
  ],
  'Красногвардейский': [
    [59.9496, 30.4301], [59.9555, 30.4209], [59.9307, 30.4474], [59.9673, 30.4184],
    [59.9399, 30.4092], [59.9476, 30.4675], [59.9735, 30.4398], [59.9600, 30.4550]
  ],
  'Красносельский': [
    [59.8226, 30.1478], [59.8523, 30.1588], [59.8119, 30.0869], [59.8614, 30.2120],
    [59.8341, 30.1996], [59.7965, 30.1385], [59.8455, 30.1200], [59.8290, 30.1740]
  ],
  'Кронштадтский': [
    [59.9915, 29.7668], [59.9972, 29.7719], [59.9847, 29.7750], [59.9867, 29.7592],
    [59.9995, 29.7645], [59.9816, 29.7670], [59.9890, 29.7840], [59.9940, 29.7550]
  ],
  'Курортный': [
    [60.0930, 29.9600], [60.0992, 29.9580], [60.1985, 29.7003], [60.1655, 29.8716],
    [60.1865, 29.8020], [60.1515, 29.9485], [60.1530, 30.0050], [60.1205, 30.1723],
    [60.1760, 29.7420], [60.1060, 30.0100]
  ],
  'Московский': [
    [59.8792, 30.3185], [59.8665, 30.3215], [59.8507, 30.3192], [59.8418, 30.3503],
    [59.8765, 30.2875], [59.8577, 30.3630], [59.8930, 30.3173], [59.8460, 30.2960]
  ],
  'Невский': [
    [59.8990, 30.4765], [59.9120, 30.4645], [59.8946, 30.4308], [59.8795, 30.4440],
    [59.9155, 30.4215], [59.8855, 30.4650], [59.9040, 30.4930], [59.9230, 30.4510]
  ],
  'Петроградский': [
    [59.9571, 30.3073], [59.9668, 30.3129], [59.9518, 30.2926], [59.9687, 30.2580],
    [59.9651, 30.3234], [59.9490, 30.3150], [59.9723, 30.2959], [59.9580, 30.3300]
  ],
  'Петродворцовый': [
    [59.8825, 29.9060], [59.8790, 29.9080], [59.9145, 29.7710], [59.9170, 29.7725],
    [59.8640, 29.9200], [59.8880, 29.8410], [59.8700, 29.9780], [59.8950, 29.8750]
  ],
  'Приморский': [
    [59.9883, 30.2025], [59.9800, 30.2550], [60.0070, 30.2750], [59.9996, 30.3054],
    [60.0145, 30.2514], [60.0300, 30.2430], [59.9700, 30.2100], [59.9550, 30.2100]
  ],
  'Пушкинский': [
    [59.7203, 30.4168], [59.7220, 30.4060], [59.7045, 30.4125], [59.6855, 30.4599],
    [59.6875, 30.4400], [59.7365, 30.3880], [59.7080, 30.3650], [59.7290, 30.4300]
  ],
  'Фрунзенский': [
    [59.8721, 30.3790], [59.8580, 30.3814], [59.8670, 30.4050], [59.8790, 30.3970],
    [59.8510, 30.4100], [59.8895, 30.3750], [59.8605, 30.3600], [59.8760, 30.4200]
  ],
  'Центральный': [
    [59.9346, 30.3353], [59.9295, 30.3483], [59.9377, 30.3474], [59.9308, 30.3600],
    [59.9251, 30.3492], [59.9360, 30.3260], [59.9290, 30.3355], [59.9394, 30.3182],
    [59.9320, 30.3650]
  ]
};

const state = {
  apiReady: false,
  map: null,
  player: null,
  selectedRounds: 5,
  district: 'all',
  queue: [],
  currentTarget: null,
  currentRound: 0,
  totalScore: 0,
  results: [],
  guess: null,
  phase: 'idle',
  toastTimer: null
};

const $ = (id) => document.getElementById(id);
const startScreen = $('startScreen');
const gameScreen = $('gameScreen');
const finalScreen = $('finalScreen');
const startButton = $('startButton');
const apiKeyInput = $('apiKeyInput');

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getCandidatePool(district) {
  const entries = [];
  Object.entries(DISTRICTS).forEach(([name, coordsList]) => {
    if (district !== 'all' && district !== name) return;
    coordsList.forEach((coords, index) => entries.push({ district: name, coords, index }));
  });
  return shuffle(entries);
}

function showToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function setApiStatus(message, type = '') {
  $('apiStatus').textContent = message;
  $('apiStatus').className = `api-status ${type}`;
}

function setApiReady(ready) {
  state.apiReady = ready;
  $('apiLed').classList.toggle('ready', ready);
  $('apiTitle').textContent = ready ? 'Яндекс Карты подключены' : 'Подключение панорам';
  $('api-required').textContent = ready ? 'ГОТОВО' : 'НУЖЕН КЛЮЧ';
  $('api-required').style.color = ready ? 'var(--acid)' : 'var(--red)';
  startButton.disabled = !ready;
  if (ready) {
    setApiStatus('Карта и панорамы готовы. Можно начинать.', 'success');
  }
}

function loadYandexApi(key) {
  return new Promise((resolve, reject) => {
    if (window.ymaps && window.ymaps.panorama) {
      window.ymaps.ready(() => resolve(window.ymaps));
      return;
    }
    const existing = document.querySelector('script[data-yandex-maps="true"]');
    if (existing) existing.remove();
    const script = document.createElement('script');
    script.dataset.yandexMaps = 'true';
    script.src = `https://api-maps.yandex.ru/2.1/?apikey=${encodeURIComponent(key)}&lang=ru_RU`;
    script.async = true;
    script.onload = () => {
      if (!window.ymaps) {
        reject(new Error('API загрузился, но объект ymaps недоступен.'));
        return;
      }
      window.ymaps.ready(() => resolve(window.ymaps));
    };
    script.onerror = () => reject(new Error('Не удалось загрузить API Яндекс Карт. Проверь ключ и подключение к интернету.'));
    document.head.appendChild(script);
  });
}

async function connectApi() {
  const key = apiKeyInput.value.trim();
  if (!key) {
    setApiStatus('Сначала вставь API-ключ из кабинета разработчика Яндекса.', 'error');
    apiKeyInput.focus();
    return false;
  }
  $('connectButton').disabled = true;
  $('connectButton').textContent = '…';
  setApiStatus('Подключаем JavaScript API…');
  try {
    await loadYandexApi(key);
    localStorage.setItem('peterGuessYandexKey', key);
    setApiReady(true);
    return true;
  } catch (error) {
    console.error(error);
    setApiReady(false);
    setApiStatus(error.message || 'Ошибка подключения. Проверь API-ключ.', 'error');
    return false;
  } finally {
    $('connectButton').disabled = false;
    $('connectButton').textContent = 'Подключить';
  }
}

function showScreen(screen) {
  [startScreen, gameScreen, finalScreen].forEach((el) => el.classList.add('hidden'));
  screen.classList.remove('hidden');
}

function initMap() {
  if (state.map) {
    state.map.container.fitToViewport();
    return;
  }
  state.map = new ymaps.Map('guessMap', {
    center: [59.9386, 30.3141],
    zoom: 9,
    controls: ['zoomControl', 'typeSelector']
  }, {
    suppressMapOpenBlock: true,
    yandexMapDisablePoiInteractivity: true
  });
  state.map.events.add('click', (event) => {
    if (state.phase !== 'playing') return;
    const coords = event.get('coords');
    const [lat, lon] = coords;
    if (lat < SPB_BOUNDS.minLat || lat > SPB_BOUNDS.maxLat || lon < SPB_BOUNDS.minLon || lon > SPB_BOUNDS.maxLon) {
      showToast('Выбери точку в пределах Санкт-Петербурга.');
      return;
    }
    state.guess = coords;
    drawGuessMarker(coords);
    $('guessCoords').textContent = `${lat.toFixed(5)}° N  /  ${lon.toFixed(5)}° E`;
    $('guessButton').disabled = false;
  });
}

function drawGuessMarker(coords) {
  if (!state.map) return;
  const objects = state.map.geoObjects;
  if (state.guessPlacemark) objects.remove(state.guessPlacemark);
  state.guessPlacemark = new ymaps.Placemark(coords, {
    hintContent: 'Твоя версия',
    iconCaption: 'МОЯ ВЕРСИЯ'
  }, {
    preset: 'islands#blueCircleDotIcon',
    iconColor: '#4d91ff'
  });
  objects.add(state.guessPlacemark);
}

function clearMapRound() {
  if (!state.map) return;
  state.map.geoObjects.removeAll();
  state.guessPlacemark = null;
  state.answerPlacemark = null;
  state.answerLine = null;
  state.guess = null;
  $('guessCoords').textContent = 'МЕТКА НЕ ПОСТАВЛЕНА';
  $('guessButton').disabled = true;
  $('guessButton').classList.remove('hidden');
  $('resultPanel').classList.add('hidden');
  $('mapInstruction').textContent = 'Поставь метку на карте там, где, по твоему мнению, находится панорама.';
}

function locatePanorama(coords) {
  return new Promise((resolve, reject) => {
    ymaps.panorama.locate(coords).done(resolve, reject);
  });
}

async function findAndShowPanorama() {
  const panoramaBox = $('panorama');
  panoramaBox.innerHTML = '<div class="panorama-placeholder"><div class="loader-orbit"></div><b>Загружаем улицу…</b><span>Ищем доступную панораму в выбранной зоне</span></div>';
  let candidate;
  while (state.queue.length) {
    candidate = state.queue.shift();
    try {
      const panoramas = await locatePanorama(candidate.coords);
      if (!panoramas || !panoramas.length) continue;
      if (state.player) {
        try { state.player.destroy(); } catch (_) { /* no-op */ }
        state.player = null;
      }
      panoramaBox.innerHTML = '';
      const direction = [Math.floor(Math.random() * 360), -2];
      state.player = new ymaps.panorama.Player('panorama', panoramas[0], {
        direction,
        span: [100, 64],
        suppressMapOpenBlock: false,
        scrollZoomBehavior: true
      });
      state.currentTarget = candidate;
      return true;
    } catch (error) {
      console.warn('Не удалось получить панораму для точки', candidate, error);
    }
  }
  panoramaBox.innerHTML = '<div class="panorama-placeholder"><b>Не нашли доступную панораму</b><span>В этой зоне пока не получилось загрузить панорамы. Попробуй другую территорию.</span></div>';
  return false;
}

async function startGame() {
  if (!state.apiReady) {
    const connected = await connectApi();
    if (!connected) return;
  }
  state.district = $('districtSelect').value;
  state.selectedRounds = Number(document.querySelector('.round-option.active')?.dataset.rounds || 5);
  state.queue = getCandidatePool(state.district);
  state.currentRound = 0;
  state.totalScore = 0;
  state.results = [];
  state.phase = 'playing';
  state.currentTarget = null;
  $('scoreValue').textContent = '0';
  $('districtLabel').textContent = state.district === 'all' ? 'ВЕСЬ ГОРОД' : `${state.district.toUpperCase()} РАЙОН`;
  $('mapPanel').classList.remove('mobile-open');
  showScreen(gameScreen);
  initMap();
  setTimeout(() => state.map?.container.fitToViewport(), 80);
  await nextRound();
}

async function nextRound() {
  state.phase = 'playing';
  state.currentRound += 1;
  if (state.currentRound > state.selectedRounds) {
    finishGame();
    return;
  }
  clearMapRound();
  $('roundLabel').textContent = `РАУНД ${String(state.currentRound).padStart(2, '0')} / ${String(state.selectedRounds).padStart(2, '0')}`;
  $('progressFill').style.width = `${((state.currentRound - 1) / state.selectedRounds) * 100}%`;
  $('panoramaHint').textContent = 'ОСМОТРИСЬ И НАЙДИ ПОДСКАЗКИ';
  const ok = await findAndShowPanorama();
  if (!ok) {
    state.phase = 'idle';
    showToast('Не удалось подобрать панорамы в этой зоне. Вернись и выбери другой район.');
    setTimeout(() => showScreen(startScreen), 2200);
  }
}

function distanceMeters(a, b) {
  const rad = (deg) => deg * Math.PI / 180;
  const R = 6371000;
  const dLat = rad(b[0] - a[0]);
  const dLon = rad(b[1] - a[1]);
  const lat1 = rad(a[0]);
  const lat2 = rad(b[0]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function scoreForDistance(meters) {
  return Math.max(0, Math.round(5000 * Math.exp(-(meters / 1000) / 5.5)));
}

function submitGuess() {
  if (!state.guess || !state.currentTarget || state.phase !== 'playing') return;
  const actual = state.currentTarget.coords;
  const distance = distanceMeters(state.guess, actual);
  const points = scoreForDistance(distance);
  state.totalScore += points;
  state.results.push({
    round: state.currentRound,
    district: state.currentTarget.district,
    distance,
    points,
    guess: state.guess,
    actual
  });
  state.phase = 'result';
  $('scoreValue').textContent = state.totalScore.toLocaleString('ru-RU');
  $('guessButton').classList.add('hidden');
  $('resultPanel').classList.remove('hidden');
  $('roundScore').textContent = `+${points.toLocaleString('ru-RU')}`;
  $('resultDistance').textContent = `До точки: ${formatDistance(distance)}`;
  $('resultDistrict').textContent = `Район: ${state.currentTarget.district}`;
  $('mapInstruction').textContent = 'Вот где находилась панорама. Сравни свою метку с правильной точкой.';
  $('nextButton').querySelector('span').textContent = state.currentRound >= state.selectedRounds ? 'Посмотреть итоги' : 'Следующий раунд';

  state.answerPlacemark = new ymaps.Placemark(actual, {
    hintContent: 'Место панорамы',
    iconCaption: 'ПАНОРАМА'
  }, { preset: 'islands#redCircleDotIcon' });
  state.map.geoObjects.add(state.answerPlacemark);
  state.answerLine = new ymaps.Polyline([state.guess, actual], {}, {
    strokeColor: '#c9f36a',
    strokeWidth: 3,
    strokeOpacity: .85,
    strokeStyle: '2 6'
  });
  state.map.geoObjects.add(state.answerLine);
  state.map.setBounds([state.guess, actual], { checkZoomRange: true, zoomMargin: 48, duration: 250 });
  $('progressFill').style.width = `${(state.currentRound / state.selectedRounds) * 100}%`;
  if (window.matchMedia('(max-width: 700px)').matches) $('mapPanel').classList.add('mobile-open');
}

function formatDistance(meters) {
  if (meters < 1000) return `${Math.round(meters)} м`;
  return `${(meters / 1000).toFixed(2).replace('.', ',')} км`;
}

function finishGame() {
  state.phase = 'finished';
  if (state.player) {
    try { state.player.destroy(); } catch (_) { /* no-op */ }
    state.player = null;
  }
  const maxScore = state.selectedRounds * 5000;
  $('finalScore').textContent = state.totalScore.toLocaleString('ru-RU');
  $('maxScore').textContent = maxScore.toLocaleString('ru-RU');
  const percentage = state.totalScore / maxScore;
  $('finalTitle').textContent = percentage >= .85 ? 'Ты чувствуешь город.' : percentage >= .6 ? 'Хорошо ориентируешься.' : percentage >= .35 ? 'Есть куда прогуляться.' : 'Петербург ещё удивит.';
  $('finalSubtitle').textContent = `Пройдено раундов: ${state.results.length}. ${state.district === 'all' ? 'Весь Санкт-Петербург' : `${state.district} район`}.`;
  $('finalRounds').innerHTML = state.results.map((result) => `
    <div class="final-round-row">
      <span class="round-no">РАУНД ${String(result.round).padStart(2, '0')}</span>
      <span class="round-place">${result.district} район</span>
      <span class="round-distance">${formatDistance(result.distance)}</span>
      <span class="round-points">+${result.points.toLocaleString('ru-RU')}</span>
    </div>
  `).join('');
  showScreen(finalScreen);
}

function goHome() {
  if (state.player) {
    try { state.player.destroy(); } catch (_) { /* no-op */ }
    state.player = null;
  }
  state.phase = 'idle';
  $('mapPanel').classList.remove('mobile-open');
  showScreen(startScreen);
}

// Setup controls
$('connectButton').addEventListener('click', connectApi);
apiKeyInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') connectApi();
});
startButton.addEventListener('click', startGame);

document.querySelectorAll('.round-option').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.round-option').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    state.selectedRounds = Number(button.dataset.rounds);
  });
});

$('guessButton').addEventListener('click', submitGuess);
$('nextButton').addEventListener('click', () => {
  $('mapPanel').classList.remove('mobile-open');
  if (state.currentRound >= state.selectedRounds) finishGame();
  else nextRound();
});
$('quitButton').addEventListener('click', () => {
  if (confirm('Завершить текущую игру? Результаты этой сессии не сохранятся.')) goHome();
});
$('homeButton').addEventListener('click', (event) => {
  event.preventDefault();
  if (state.phase === 'playing' || state.phase === 'result') {
    if (confirm('Вернуться на главную? Текущая игра будет завершена.')) goHome();
  } else goHome();
});
$('mobileMapButton').addEventListener('click', () => {
  $('mapPanel').classList.add('mobile-open');
  state.map?.container.fitToViewport();
});
$('replayButton').addEventListener('click', startGame);
$('backButton').addEventListener('click', goHome);

// Restore only the local API key — there is no account or server-side profile.
const savedKey = localStorage.getItem('peterGuessYandexKey');
if (savedKey) {
  apiKeyInput.value = savedKey;
  loadYandexApi(savedKey)
    .then(() => setApiReady(true))
    .catch((error) => {
      console.warn(error);
      setApiReady(false);
      setApiStatus('Сохранённый ключ не сработал. Проверь его или введи новый.', 'error');
    });
}
