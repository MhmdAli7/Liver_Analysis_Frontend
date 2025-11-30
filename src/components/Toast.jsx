import { AlertCircle, X } from "lucide-react";

const Toast = ({ message, type = "error", onClose }) => {
  const bgColor =
    type === "error"
      ? "bg-red-50 border-red-200"
      : "bg-green-50 border-green-200";
  const textColor = type === "error" ? "text-red-800" : "text-green-800";
  const iconColor = type === "error" ? "text-red-500" : "text-green-500";

  return (
    <div
      className={`fixed top-20 right-4 max-w-md ${bgColor} border-l-4 rounded-lg shadow-lg p-4 flex items-start space-x-3 animate-slide-in z-50`}
    >
      <AlertCircle className={`w-6 h-6 ${iconColor} flex-shrink-0 mt-0.5`} />
      <div className="flex-1">
        <p className={`${textColor} font-medium`}>{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className={`${textColor} hover:opacity-70 transition-opacity`}
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default Toast;
