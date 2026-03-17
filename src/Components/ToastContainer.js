import { useNotifications } from "../context/NotificationContext";

function ToastContainer() {
  const { notifications, removeNotification } = useNotifications();

  return (
    <div className="toast-container position-fixed top-0 end-0 p-3" style={{ zIndex: 1080 }}>
      {notifications.map((item) => (
        <div
          key={item.id}
          className={`toast show align-items-center text-bg-${item.variant} border-0 mb-2`}
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div className="d-flex">
            <div className="toast-body">
              <div className="fw-semibold">{item.title}</div>
              <div>{item.message}</div>
              
            </div>
            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              aria-label="Close"
              onClick={() => removeNotification(item.id)}
            ></button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ToastContainer;
