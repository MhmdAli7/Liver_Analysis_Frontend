import { useState, useRef } from "react";
import {
  Upload,
  Scan,
  Image as ImageIcon,
  CheckCircle,
  XCircle,
} from "lucide-react";
import api from "../services/api";
import { saveToHistory } from "../utils/historyManager";
import LoadingSpinner from "../components/LoadingSpinner";
import Toast from "../components/Toast";

const CTAnalysis = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [toast, setToast] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelection(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelection = (file) => {
    // Validate file type
    const validTypes = ["image/png", "image/jpeg", "image/jpg", "image/dicom"];
    if (!validTypes.includes(file.type) && !file.name.endsWith(".dcm")) {
      setToast({
        message: "Please upload a valid image file (PNG, JPEG, or DICOM)",
        type: "error",
      });
      setTimeout(() => setToast(null), 3000);
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setToast({ message: "File size must be less than 10MB", type: "error" });
      setTimeout(() => setToast(null), 3000);
      return;
    }

    setSelectedFile(file);
    setResult(null);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelection(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setToast({ message: "Please select an image first", type: "error" });
      setTimeout(() => setToast(null), 3000);
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await api.segmentImage(selectedFile);

      if (response.success) {
        const resultData = {
          type: "ct_segmentation",
          image_base64: response.data.image_base64,
          original_filename: selectedFile.name,
        };

        setResult(resultData);
        saveToHistory(resultData);
        setToast({
          message: "Segmentation completed successfully!",
          type: "success",
        });
        setTimeout(() => setToast(null), 3000);
      } else {
        setToast({ message: response.error, type: "error" });
        setTimeout(() => setToast(null), 5000);
      }
    } catch {
      setToast({ message: "An unexpected error occurred", type: "error" });
      setTimeout(() => setToast(null), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-primary-50 py-8 px-4">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-4">
            <Scan className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            CT Scan Tumor Segmentation
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Upload a CT scan image to detect and segment potential liver tumors
            using AI
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Upload CT Scan
              </h3>

              {/* Drag and Drop Zone */}
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                  dragActive
                    ? "border-primary-500 bg-primary-50"
                    : "border-gray-300 hover:border-primary-400 hover:bg-gray-50"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleFileInput}
                  accept="image/*,.dcm"
                  className="hidden"
                  id="file-upload"
                />

                {!selectedFile ? (
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                      <Upload className="w-8 h-8 text-primary-600" />
                    </div>
                    <div>
                      <label
                        htmlFor="file-upload"
                        className="cursor-pointer text-primary-600 hover:text-primary-700 font-medium"
                      >
                        Click to upload
                      </label>
                      <span className="text-gray-600"> or drag and drop</span>
                    </div>
                    <p className="text-sm text-gray-500">
                      PNG, JPEG, or DICOM (max 10MB)
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center">
                      <CheckCircle className="w-12 h-12 text-green-500" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {selectedFile.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <button
                      onClick={handleReset}
                      className="text-sm text-red-600 hover:text-red-700 font-medium"
                    >
                      Remove file
                    </button>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 space-y-3">
                <button
                  onClick={handleAnalyze}
                  disabled={!selectedFile || loading}
                  className="w-full btn-primary py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <Scan className="w-5 h-5" />
                      <span>Analyze CT Scan</span>
                    </>
                  )}
                </button>

                {selectedFile && !loading && (
                  <button
                    onClick={handleReset}
                    className="w-full btn-secondary py-3 font-semibold"
                  >
                    Upload Different Image
                  </button>
                )}
              </div>
            </div>

            {/* Info Card */}
            <div className="card bg-blue-50 border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
                <ImageIcon className="w-5 h-5 mr-2" />
                How it works
              </h4>
              <ul className="text-sm text-blue-800 space-y-2">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Upload a CT scan image of the liver</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Our AI model analyzes the image for potential tumors
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Segmented regions are highlighted in the result</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Results are automatically saved to your history</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {/* Original Image Preview */}
            {previewUrl && (
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Original Image
                </h3>
                <div className="rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                  <img
                    src={previewUrl}
                    alt="Original CT Scan"
                    className="w-full h-auto max-h-96 object-contain"
                  />
                </div>
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="card">
                <LoadingSpinner size="large" message="Processing CT scan..." />
                <p className="text-center text-gray-600 mt-4 text-sm">
                  This may take a few moments. Please wait...
                </p>
              </div>
            )}

            {/* Segmentation Result */}
            {result && !loading && (
              <div className="card border-2 border-green-200 bg-green-50">
                <div className="flex items-center space-x-2 mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <h3 className="text-lg font-semibold text-green-900">
                    Segmentation Complete
                  </h3>
                </div>
                <div className="rounded-lg overflow-hidden bg-white border border-green-300">
                  <img
                    src={`data:image/png;base64,${result.image_base64}`}
                    alt="Segmented CT Scan"
                    className="w-full h-auto max-h-96 object-contain"
                  />
                </div>
                <div className="mt-4 p-4 bg-white rounded-lg border border-green-200">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Analysis complete.</span>{" "}
                    Potential tumor regions have been highlighted. Please
                    consult with a medical professional for proper diagnosis and
                    treatment.
                  </p>
                </div>
              </div>
            )}

            {/* Empty State */}
            {!previewUrl && !loading && !result && (
              <div className="card h-96 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <ImageIcon className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No Image Selected
                </h3>
                <p className="text-gray-600 text-sm max-w-xs">
                  Upload a CT scan image to begin the tumor segmentation
                  analysis
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Warning Notice */}
        <div className="mt-8 card bg-yellow-50 border border-yellow-200">
          <div className="flex items-start space-x-3">
            <XCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-yellow-900 mb-1">
                Medical Disclaimer
              </h4>
              <p className="text-sm text-yellow-800">
                This tool is for educational and research purposes only. Results
                should not be used as a substitute for professional medical
                advice, diagnosis, or treatment. Always seek the advice of
                qualified health providers with any questions regarding a
                medical condition.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTAnalysis;
