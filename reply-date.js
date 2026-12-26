// 한국 시각 기준. 매년 월력요항 발표 및 임시공휴일 지정 때 갱신.
// https://astro.kasi.re.kr/life/post/calendardata (2028년은 예비 자료)
(() => {
  const holidays = {
    2026: '0101 0216 0217 0218 0302 0501 0505 0525 0603 0717 0817 0924 0925 0926 1005 1009 1225',
    2027: '0101 0206 0207 0208 0209 0301 0503 0505 0513 0719 0816 0914 0915 0916 1004 1011 1227',
    2028: '0101 0126 0127 0128 0301 0412 0501 0502 0505 0606 0717 0815 1002 1003 1004 1005 1009 1225'
  };
  const offset = 9 * 3600000;
  function nextBusinessDay(now = Date.now()) {
    const day = new Date(now + offset);
    do {
      day.setUTCDate(day.getUTCDate() + 1);
      if (!holidays[day.getUTCFullYear()]) return '다음 영업일';
    } while (day.getUTCDay() % 6 === 0 ||
      holidays[day.getUTCFullYear()].split(' ').includes(day.toISOString().slice(5,10).replace('-', '')));
    return day.getUTCMonth() + 1 + '월 ' + day.getUTCDate() + '일 ' + '일월화수목금토'[day.getUTCDay()] + '요일';
  }
  let timer;
  function refresh() {
    clearTimeout(timer);
    const now = Date.now();
    const text = nextBusinessDay(now);
    document.querySelectorAll('[data-reply-date]').forEach(el => { el.textContent = text; });
    timer = setTimeout(refresh, 86400000 - ((now + offset) % 86400000) + 50);
  }
  window.nextBusinessDay = nextBusinessDay;
  addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  refresh();
})();
