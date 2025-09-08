function logEvent(event, data) {
  let logs = JSON.parse(localStorage.getItem('logs') || '[]');
  logs.push({ timestamp: new Date().toISOString(), event, data });
  localStorage.setItem('logs', JSON.stringify(logs));
}