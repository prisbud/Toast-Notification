import { useState } from "react";

export default function ToastContainer() {
  const [showToast, setShowToast] = useState(false);
  const [toastData, setToastData] = useState([]);

  const config = {
    Success: {
      message: "Success Message",
      color: "success",
    },
    Warning: {
      message: "Warning Message",
      color: "warning",
    },
    Info: {
      message: "Info Message",
      color: "info",
    },
    Error: {
      message: "Error Message",
      color: "error",
    },
  };
  const handleClick = (data) => {
    const toast = {
      id: new Date().getTime(),
      message: data.message,
      color: data.color,
    };
    setToastData((prev) => [...prev, toast]);

    console.log(toast.id);
    setTimeout(() => {
      handleClose(toast.id);
    }, 1500);
  };
  const handleClose = (id) => {
    console.log("inside close", id);

    const toast = toastData.filter((item) => item.id !== id);
    setToastData(toast);
  };

  console.log(toastData);
  return (
    <div className="notification-container">
      {toastData.map((item) => {
        return (
          <div className={`toast-container `} key={item.id}>
            <div className={`toast ${item.color}`}>
              <div>{item.message}</div>
              <span onClick={() => handleClose(item.id)}>x</span>
            </div>
          </div>
        );
      })}
      <h1>Notoification Box</h1>
      <div className="toast-button-container">
        <button
          className="button-container"
          onClick={() => handleClick(config.Success)}
        >
          Success Toast
        </button>
        <button
          className="button-container"
          onClick={() => handleClick(config.Warning)}
        >
          {" "}
          Warning Toast
        </button>
        <button
          className="button-container"
          onClick={() => handleClick(config.Error)}
        >
          {" "}
          Error Toast
        </button>
        <button
          className="button-container"
          onClick={() => handleClick(config.Info)}
        >
          {" "}
          Info Toast
        </button>
      </div>
    </div>
  );
}
