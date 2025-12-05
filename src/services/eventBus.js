// Simple event bus (pub/sub) for in-app events
const listeners = {};

export function subscribe(event, cb) {
  if (!listeners[event]) listeners[event] = [];
  listeners[event].push(cb);
  return () => {
    listeners[event] = listeners[event].filter(l => l !== cb);
  };
}

export function publish(event, payload) {
  if (!listeners[event]) return;
  listeners[event].forEach(cb => {
    try { cb(payload); } catch (e) { console.error('eventBus handler error', e); }
  });
}
