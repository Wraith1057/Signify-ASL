// ====== Chart Setup ======
const classes = JSON.parse(document.getElementById('class-data').textContent);
const ctx = document.getElementById('probChart').getContext('2d');

// Theme colors (lighter dark mode)
const LIGHT_COLOR = '#212529';
const DARK_COLOR = '#e0e0e0';
const LIGHT_BG = 'rgba(0,123,255,0.7)';
const DARK_BG = 'rgba(111,66,193,0.7)';
const LIGHT_GRID = 'rgba(0,0,0,0.1)';
const DARK_GRID = 'rgba(145, 145, 145, 0.1)';

const probChart = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: classes,
    datasets: [{
      label: 'Confidence',
      data: Array(classes.length).fill(0),
      backgroundColor: LIGHT_BG,
      borderColor: LIGHT_COLOR,
      borderWidth: 1,
      borderRadius: 5
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false, // Allows flexible resizing
    animation: { duration: 0 },
    plugins: {
      legend: {
        labels: { color: LIGHT_COLOR }
      }
    },
    layout: {
      padding: { left: 10, right: 10, top: 10, bottom: 10 } // Add breathing room
    },
    scales: {
      x: {
        ticks: {
          color: LIGHT_COLOR,
          autoSkip: false,     // Show all labels clearly
          maxRotation: 0,      // Keep horizontal
          minRotation: 0,
          font: { size: 11 }   // Slightly smaller font to fit more
        },
        grid: { color: LIGHT_GRID }
      },
      y: {
        beginAtZero: true,
        max: 1,
        ticks: { color: LIGHT_COLOR, stepSize: 0.2 },
        grid: { color: LIGHT_GRID }
      }
    }
  }
});

// ====== DOM Elements ======
const videoImg = document.getElementById('video');
const spinner = document.getElementById('spinner');
const historyList = document.getElementById('historyList');
const sentenceBuilder = document.getElementById('sentenceBuilder');
const speakBtn = document.getElementById('speakBtn');
const clearBtn = document.getElementById('clearBtn');
const backspaceBtn = document.getElementById('backspaceBtn');
const slider = document.getElementById('sensitivity');
const sensVal = document.getElementById('sensVal');
const themeToggle = document.getElementById('themeToggle');
const voiceBtn = document.getElementById('voiceBtn');
const suggestionBox = document.getElementById('suggestionBox');

let lastLabel = '';

// ====== Video Error Handling ======
function handleStreamError() {
  spinner.style.display = 'none';
  console.warn('Stream failed, retrying...');
  setTimeout(() => {
    spinner.style.display = 'block';
    videoImg.src = '/video_feed?ts=' + Date.now();
  }, 1000);
}
videoImg.onerror = handleStreamError;

// ====== Fetch Data & Update Chart ======
async function fetchData() {
  try {
    const res = await fetch('/probabilities');
    const { probs, history } = await res.json();

    probChart.data.datasets[0].data = probs;
    probChart.update('none');

    // Update recognition history
    historyList.innerHTML = '';
    history.forEach(label => {
      const li = document.createElement('li');
      li.className = 'list-group-item';
      li.textContent = label;
      historyList.appendChild(li);
    });

    applyThemeToHistoryAndSuggestions(document.body.classList.contains('dark-theme'));

    // Update sentence builder
    const newLabel = history[0];
    if (newLabel && newLabel !== 'No hand' && newLabel !== lastLabel) {
      sentenceBuilder.textContent += newLabel;
      lastLabel = newLabel;
    }
  } catch (e) {
    console.error(e);
  }
}
setInterval(fetchData, 200);
fetchData();

// ====== Sensitivity Slider ======
slider.addEventListener('input', () => {
  const v = slider.value;
  sensVal.textContent = v;
  fetch('/set_sensitivity', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ value: v })
  }).catch(console.error);
});

// ====== Speak, Backspace, Clear ======
speakBtn.addEventListener('click', () => {
  const text = sentenceBuilder.textContent.trim();
  if (text) window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
});

backspaceBtn.addEventListener('click', () => {
  const text = sentenceBuilder.textContent;
  if (text.length > 0) sentenceBuilder.textContent = text.slice(0, -1);
});

clearBtn.addEventListener('click', () => {
  sentenceBuilder.textContent = '';
  lastLabel = '';
});

// ====== Theme Toggle ======
function applyThemeToHistoryAndSuggestions(isDark) {
  document.querySelectorAll('.accordion-button').forEach(btn => {
    btn.style.backgroundColor = isDark ? '#2a2a3d' : '#ffffff';
    btn.style.color = isDark ? '#e0e0e0' : '#212529';
  });

  document.querySelectorAll('.accordion-body').forEach(body => {
    body.style.backgroundColor = isDark ? '#2c2c42' : '#ffffff';
    body.style.color = isDark ? '#e0e0e0' : '#212529';
  });

  document.querySelectorAll('#historyList li').forEach(li => {
    li.style.backgroundColor = isDark ? '#2c2c42' : '#ffffff';
    li.style.color = isDark ? '#e0e0e0' : '#212529';
    li.style.borderBottom = isDark ? '1px solid #444' : '1px solid #ddd';
  });

  sentenceBuilder.style.backgroundColor = isDark ? '#2b2b3e' : '#eef2ff';
  sentenceBuilder.style.color = isDark ? '#e0e0e0' : '#000';
  sentenceBuilder.style.borderColor = isDark ? '#8a6df1' : 'var(--accent)';

  document.querySelectorAll('#suggestionBox button').forEach(btn => {
    btn.classList.remove('btn-outline-primary', 'btn-outline-light');
    btn.classList.add(isDark ? 'btn-outline-light' : 'btn-outline-primary');
    btn.style.color = isDark ? '#e0e0e0' : '#212529';
    btn.style.borderColor = isDark ? '#8a6df1' : 'var(--accent)';
  });
}

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-theme');
  document.body.classList.toggle('light-theme');
  themeToggle.textContent = isDark ? '☀️' : '🌙';

  const tickColor = isDark ? DARK_COLOR : LIGHT_COLOR;
  const gridColor = isDark ? DARK_GRID : LIGHT_GRID;
  const barColor = isDark ? DARK_BG : LIGHT_BG;

  probChart.options.scales.x.ticks.color = tickColor;
  probChart.options.scales.y.ticks.color = tickColor;
  probChart.options.scales.x.grid.color = gridColor;
  probChart.options.scales.y.grid.color = gridColor;
  probChart.data.datasets[0].backgroundColor = barColor;
  probChart.data.datasets[0].borderColor = tickColor;
  probChart.options.plugins.legend.labels.color = tickColor;

  probChart.update();
  applyThemeToHistoryAndSuggestions(isDark);
});

// ====== Voice Input ======
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    voiceBtn.textContent = '🎤 Listening...';
    voiceBtn.disabled = true;
  };

  recognition.onend = () => {
    voiceBtn.textContent = '🎤 Voice Input';
    voiceBtn.disabled = false;
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    sentenceBuilder.textContent += transcript + ' ';
  };

  recognition.onerror = (event) => {
    console.error('Speech recognition error:', event.error);
    voiceBtn.textContent = '🎤 Voice Input';
    voiceBtn.disabled = false;
  };

  voiceBtn.addEventListener('click', () => {
    try { recognition.stop(); } catch (e) {}
    recognition.start();
  });

} else {
  voiceBtn.disabled = true;
  voiceBtn.title = "Voice input not supported in this browser. Please use Google Chrome.";
}

// ====== Suggestions ======
function getCurrentPrefix(text) {
  return text.split(/[\s.,!?]/).pop();
}

function fetchSuggestions(prefix) {
  if (!prefix) {
    suggestionBox.innerHTML = '';
    return;
  }

  fetch(`/suggestions?prefix=${encodeURIComponent(prefix)}`)
    .then(res => res.json())
    .then(data => {
      suggestionBox.innerHTML = '';
      data.suggestions.forEach(word => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-sm btn-outline-primary m-1';
        btn.textContent = word;
        btn.onclick = () => {
          const base = sentenceBuilder.textContent.trimEnd();
          const words = base.split(/\s+/);
          words.pop();
          words.push(word);
          sentenceBuilder.textContent = words.join(' ') + ' ';
        };
        suggestionBox.appendChild(btn);
      });
      applyThemeToHistoryAndSuggestions(document.body.classList.contains('dark-theme'));
    })
    .catch(console.error);
}

setInterval(() => {
  const text = sentenceBuilder.textContent.trim();
  const prefix = getCurrentPrefix(text);
  fetchSuggestions(prefix);
}, 500);
