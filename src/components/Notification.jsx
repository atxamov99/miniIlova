import { useState } from "react";
import { Icon } from "./Icon";

export function useNotification() {
  const [notifications, setNotifications] = useState([]);

  const notify = (message, type = 'info', duration = 3000) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    
    if (duration > 0) {
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== id));
      }, duration);
    }
    
    return id;
  };

  return { notifications, notify };
}

export function NotificationContainer({ notifications }) {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      {notifications.map(n => (
        <div
          key={n.id}
          className={`rounded-2xl p-4 text-white shadow-lg flex items-center gap-3 animate-pulse ${
            n.type === 'success' ? 'bg-emerald-500' :
            n.type === 'error' ? 'bg-red-500' :
            n.type === 'warning' ? 'bg-amber-500' :
            'bg-blue-500'
          }`}
        >
          <Icon
            name={
              n.type === 'success' ? 'check' :
              n.type === 'error' ? 'x' :
              n.type === 'warning' ? 'warn' :
              'home'
            }
            cls="w-5 h-5"
          />
          <span className="font-semibold text-sm">{n.message}</span>
        </div>
      ))}
    </div>
  );
}
