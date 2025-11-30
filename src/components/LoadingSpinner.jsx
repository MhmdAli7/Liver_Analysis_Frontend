const LoadingSpinner = ({ size = "medium", message = "Processing..." }) => {
  const sizeClasses = {
    small: "w-8 h-8",
    medium: "w-12 h-12",
    large: "w-16 h-16",
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div
        className={`${sizeClasses[size]} border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin`}
      ></div>
      {message && <p className="text-gray-600 font-medium">{message}</p>}
    </div>
  );
};

export default LoadingSpinner;
