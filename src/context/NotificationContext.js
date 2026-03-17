import { createContext, useContext, useState } from "react";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const removeNotification = (id) => {
    setNotifications((current) => current.filter((item) => item.id !== id));
  };

  const notify = ({ title, message, variant = "success" }) => {
    const id = `toast-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const next = { id, title, message, variant };
    setNotifications((current) => [...current, next]);
    window.setTimeout(() => {
      removeNotification(id);
    }, 4000);
  };

  const value = { notifications, notify, removeNotification };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotifications must be used within NotificationProvider");
  }
  return context;
}
