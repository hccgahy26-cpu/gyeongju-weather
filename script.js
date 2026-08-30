const GYEONGJU = { lat: 35.8562, lon: 129.2247, name: "경주시" };

const WEATHER_CODE_MAP = {
  0: { icon: "☀️", desc: "맑음" },
  1: { icon: "🌤️", desc: "대체로 맑음" },
  2: { icon: "⛅", desc: "구름 조금" },
  3: { icon: "☁️", desc: "흐림" },
  45: { icon: "🌫️", desc: "안개" },
  48: { icon: "🌫️", desc: "서리 안개" },
  51: { icon: "🌦️", desc: "약한 이슬비" },
  53: { icon: "🌦️", desc: "이슬비" },
  55: { icon: "🌧️", desc: "강한 이슬비" },
  56: { icon: "🌧️", desc: "약한 어는 비" },
  57: { icon: "🌧️", desc: "어는 비" },
  61: { icon: "🌧️", desc: "약한 비" },
  63: { icon: "🌧️", desc: "비" },
  65: { icon: "🌧️", desc: "강한 비" },
  66: { icon: "🌧️", desc: "약한 어는 비" },
  67: { icon: "🌧️", desc: "강한 어는 비" },
  71: { icon: "🌨️", desc: "약한 눈" },
  73: { icon: "🌨️", desc: "눈" },
  75: { icon: "❄️", desc: "강한 눈" },
  77: { icon: "❄️", desc: "싸락눈" },
  80: { icon: "🌦️", desc: "약한 소나기" },
  81: { icon: "🌧️", desc: "소나기" },
  82: { icon: "⛈️", desc: "강한 소나기" },
  85: { icon: "🌨️", desc: "약한 소낙눈" },
  86: { icon: "❄️", desc: "강한 소낙눈" },
  95: { icon: "⛈️", desc: "뇌우" },
  96: { icon: "⛈️", desc: "우박 동반 뇌우" },
  99: { icon: "⛈️", desc: "강한 우박 동반 뇌우" },
};

function weatherInfo(code) {
  return WEATHER_CODE_MAP[code] || { icon: "❓", desc: "알 수 없음" };
}

function formatDate(date) {
  const days = ["일", "월", "화", "수", "목", "금", "토"];
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 (${days[date.getDay()]})`;
}

async function loadWeather() {
  const widget = document.getElementById("widget");
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${GYEONGJU.lat}&longitude=${GYEONGJU.lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FSeoul`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("네트워크 오류");
    const data = await res.json();

    const current = data.current;
    const info = weatherInfo(current.weather_code);
    const maxTemp = Math.round(data.daily.temperature_2m_max[0]);
    const minTemp = Math.round(data.daily.temperature_2m_min[0]);
    const now = new Date();

    widget.innerHTML = `
      <div class="location">${GYEONGJU.name}</div>
      <div class="date">${formatDate(now)}</div>
      <div class="icon">${info.icon}</div>
      <div class="temp">${Math.round(current.temperature_2m)}°</div>
      <div class="desc">${info.desc}</div>
      <div class="details">
        <div class="detail-item">
          <div class="label">체감</div>
          <div class="value">${Math.round(current.apparent_temperature)}°</div>
        </div>
        <div class="detail-item">
          <div class="label">최고/최저</div>
          <div class="value">${maxTemp}° / ${minTemp}°</div>
        </div>
        <div class="detail-item">
          <div class="label">습도</div>
          <div class="value">${current.relative_humidity_2m}%</div>
        </div>
      </div>
      <div class="updated">업데이트: ${now.toLocaleTimeString("ko-KR")}</div>
    `;
  } catch (err) {
    widget.innerHTML = `<div class="error">날씨 정보를 불러오지 못했습니다.<br/>잠시 후 다시 시도해 주세요.</div>`;
  }
}

loadWeather();
setInterval(loadWeather, 10 * 60 * 1000);
