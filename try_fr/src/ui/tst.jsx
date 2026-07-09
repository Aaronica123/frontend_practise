import * as Toast from "@radix-ui/react-toast";
import { useState } from "react";

function ToastQueueDemo() {
  const [toasts, setToasts] = useState([]);
  
  const addToast = (message, type = "info") => {
    const id = Date.now();
    setToasts(prev => [...prev, { 
      id, 
      message, 
      type, 
      open: true 
    }]);
  };
  
  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };
  
  const triggerMultipleToasts = () => {
    addToast("Toast 1: Login successful!", "success");
    setTimeout(() => addToast("Toast 2: User profile updated!", "info"), 500);
    setTimeout(() => addToast("Toast 3: Settings saved!", "success"), 1000);
    setTimeout(() => addToast("Toast 4: New message received!", "info"), 1500);
  };
  
  return (
    <div className="p-8">
      <button 
        onClick={triggerMultipleToasts}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Multiple Toasts
      </button>
      
      <Toast.Provider duration={3000} swipeDirection="right">
        <Toast.Viewport className="fixed bottom-0 right-0 p-4 space-y-2 max-w-sm w-full">
          {toasts.map((toast) => (
            <Toast.Root
              key={toast.id}
              open={toast.open}
              onOpenChange={() => removeToast(toast.id)}
              className="bg-white shadow-lg rounded-lg p-4 border-l-4"
              style={{
                borderColor: toast.type === 'success' ? '#22c55e' : '#3b82f6'
              }}
            >
              <Toast.Title className="font-semibold">
                {toast.type === 'success' ? '✅' : 'ℹ️'} Notification
              </Toast.Title>
              <Toast.Description className="text-gray-600 mt-1">
                {toast.message}
              </Toast.Description>
              <Toast.Close className="absolute top-2 right-2 text-gray-400 hover:text-gray-600">
                ✕
              </Toast.Close>
            </Toast.Root>
          ))}
        </Toast.Viewport>
      </Toast.Provider>
    </div>
  );
}