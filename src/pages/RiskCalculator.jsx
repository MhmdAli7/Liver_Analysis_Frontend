import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calculator,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import api from "../services/api";
import { saveToHistory } from "../utils/historyManager";
import LoadingSpinner from "../components/LoadingSpinner";
import Toast from "../components/Toast";

const RiskCalculator = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [result, setResult] = useState(null);

  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    bmi: "",
    smoking_status: "",
    alcohol_consumption: "",
    diabetes: "",
    physical_activity_level: "",
    family_history_cancer: "",
    cirrhosis_history: "",
    hepatitis_b: "",
    hepatitis_c: "",
    // Optional lab values
    liver_function_score: "",
    alpha_fetoprotein_level: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    // Required fields (exclude optional lab values)
    const requiredFields = [
      "age",
      "gender",
      "bmi",
      "smoking_status",
      "alcohol_consumption",
      "diabetes",
      "physical_activity_level",
      "family_history_cancer",
      "cirrhosis_history",
      "hepatitis_b",
      "hepatitis_c",
    ];

    for (const key of requiredFields) {
      if (formData[key] === "") {
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setToast({ message: "Please fill in all fields", type: "error" });
      setTimeout(() => setToast(null), 3000);
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      // Convert form data to appropriate types
      const payload = {
        age: parseInt(formData.age),
        gender: formData.gender,
        bmi: parseFloat(formData.bmi),
        smoking_status: formData.smoking_status,
        alcohol_consumption: formData.alcohol_consumption,
        diabetes: formData.diabetes,
        physical_activity_level: formData.physical_activity_level,
        family_history_cancer: formData.family_history_cancer,
        cirrhosis_history: formData.cirrhosis_history,
        hepatitis_b: formData.hepatitis_b,
        hepatitis_c: formData.hepatitis_c,
      };

      // Add optional lab values if provided
      if (formData.liver_function_score) {
        payload.liver_function_score = parseFloat(
          formData.liver_function_score
        );
      }
      if (formData.alpha_fetoprotein_level) {
        payload.alpha_fetoprotein_level = parseFloat(
          formData.alpha_fetoprotein_level
        );
      }

      const response = await api.predictRisk(payload);

      if (response.success) {
        const predictionData = response.data.prediction;
        const resultData = {
          type: "risk_assessment",
          probability: predictionData.probability,
          risk_level: predictionData.risk_label || predictionData.risk_level, // Use risk_label from backend
          confidence: predictionData.confidence,
          model_type: predictionData.model_type,
          note: predictionData.note,
          formData: payload,
        };

        setResult(resultData);
        saveToHistory(resultData);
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

  const getRiskColor = (riskLevel) => {
    switch (riskLevel?.toLowerCase()) {
      case "high":
        return "text-red-600 bg-red-50 border-red-200";
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "low":
        return "text-green-600 bg-green-50 border-green-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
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

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-4">
            <Calculator className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Liver Cancer Risk Calculator
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Assess your liver cancer risk based on clinical data and lifestyle
            factors
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <div className="card">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-2">
                      <span className="text-primary-700 font-bold text-sm">
                        1
                      </span>
                    </div>
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Age
                      </label>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="e.g., 55"
                        min="18"
                        max="120"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Gender
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        BMI
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        name="bmi"
                        value={formData.bmi}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="e.g., 28.5"
                        min="10"
                        max="60"
                      />
                    </div>
                  </div>
                </div>

                {/* Lifestyle Factors */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-2">
                      <span className="text-primary-700 font-bold text-sm">
                        2
                      </span>
                    </div>
                    Lifestyle Factors
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Smoking Status
                      </label>
                      <select
                        name="smoking_status"
                        value={formData.smoking_status}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="">Select</option>
                        <option value="Never">Never</option>
                        <option value="Former">Former</option>
                        <option value="Current">Current</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Alcohol Consumption
                      </label>
                      <select
                        name="alcohol_consumption"
                        value={formData.alcohol_consumption}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="">Select</option>
                        <option value="None">None</option>
                        <option value="Occasional">Occasional</option>
                        <option value="Regular">Regular</option>
                        <option value="Heavy">Heavy</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Medical History */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-2">
                      <span className="text-primary-700 font-bold text-sm">
                        3
                      </span>
                    </div>
                    Medical History
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Diabetes
                      </label>
                      <select
                        name="diabetes"
                        value={formData.diabetes}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="">Select</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Physical Activity
                      </label>
                      <select
                        name="physical_activity_level"
                        value={formData.physical_activity_level}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="">Select</option>
                        <option value="Low">Low</option>
                        <option value="Moderate">Moderate</option>
                        <option value="High">High</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Family History (Cancer)
                      </label>
                      <select
                        name="family_history_cancer"
                        value={formData.family_history_cancer}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="">Select</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Cirrhosis History
                      </label>
                      <select
                        name="cirrhosis_history"
                        value={formData.cirrhosis_history}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="">Select</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Hepatitis B
                      </label>
                      <select
                        name="hepatitis_b"
                        value={formData.hepatitis_b}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="">Select</option>
                        <option value="Positive">Positive</option>
                        <option value="Negative">Negative</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Hepatitis C
                      </label>
                      <select
                        name="hepatitis_c"
                        value={formData.hepatitis_c}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="">Select</option>
                        <option value="Positive">Positive</option>
                        <option value="Negative">Negative</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Lab Values (Optional) */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-2">
                      <span className="text-primary-700 font-bold text-sm">
                        4
                      </span>
                    </div>
                    Lab Values (Optional)
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    These values improve prediction accuracy. Leave blank if
                    unavailable.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Liver Function Score
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        name="liver_function_score"
                        value={formData.liver_function_score}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="e.g., 72.0 (optional)"
                        min="0"
                        max="100"
                      />
                      <p className="text-xs text-gray-500 mt-1">Range: 0-100</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Alpha-Fetoprotein (AFP) Level
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        name="alpha_fetoprotein_level"
                        value={formData.alpha_fetoprotein_level}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="e.g., 35.0 (optional)"
                        min="0"
                      />
                      <p className="text-xs text-gray-500 mt-1">In ng/mL</p>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Calculating Risk...</span>
                    </>
                  ) : (
                    <>
                      <Calculator className="w-5 h-5" />
                      <span>Calculate Risk</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-1">
            {loading ? (
              <div className="card h-full flex items-center justify-center">
                <LoadingSpinner message="Analyzing data..." />
              </div>
            ) : result ? (
              <div className="space-y-4">
                {/* Result Card */}
                <div
                  className={`card border-2 ${getRiskColor(result.risk_level)}`}
                >
                  <div className="text-center">
                    <h3 className="text-lg font-semibold mb-4">
                      Risk Assessment
                    </h3>
                    <div className="mb-4">
                      <div className="text-5xl font-bold mb-2">
                        {(result.probability * 100).toFixed(1)}%
                      </div>
                      <div className="text-sm font-medium uppercase tracking-wide">
                        Probability
                      </div>
                    </div>
                    <div
                      className={`inline-flex items-center px-4 py-2 rounded-full font-semibold text-lg ${getRiskColor(
                        result.risk_level
                      )}`}
                    >
                      <TrendingUp className="w-5 h-5 mr-2" />
                      {result.risk_level} Risk
                    </div>

                    {/* Additional Info */}
                    {result.confidence && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="text-sm text-gray-600">
                          <div className="mb-1">
                            <span className="font-medium">Confidence:</span>{" "}
                            {(result.confidence * 100).toFixed(1)}%
                          </div>
                          {result.model_type && (
                            <div className="mb-1">
                              <span className="font-medium">Model:</span>{" "}
                              {result.model_type.toUpperCase()}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Note/Warning if present */}
                {result.note && (
                  <div className="card bg-yellow-50 border border-yellow-200">
                    <h4 className="font-semibold text-yellow-900 mb-2 text-sm">
                      Note
                    </h4>
                    <p className="text-sm text-yellow-800">{result.note}</p>
                  </div>
                )}

                {/* High Risk Alert */}
                {result.probability > 0.5 && (
                  <div className="card border-2 border-red-200 bg-red-50">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-red-900 mb-2">
                          High Risk Detected
                        </h4>
                        <p className="text-sm text-red-800 mb-4">
                          Based on your assessment, we recommend getting a CT
                          scan for further analysis.
                        </p>
                        <button
                          onClick={() => navigate("/ct-analysis")}
                          className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                        >
                          <span>Try CT Scan Analysis</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Info Card */}
                <div className="card bg-primary-50 border border-primary-200">
                  <h4 className="font-semibold text-primary-900 mb-2">
                    What does this mean?
                  </h4>
                  <p className="text-sm text-primary-800">
                    This assessment is based on statistical models and should
                    not replace professional medical advice. Please consult with
                    a healthcare provider for proper diagnosis and treatment.
                  </p>
                </div>
              </div>
            ) : (
              <div className="card h-full flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Calculator className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No Results Yet
                </h3>
                <p className="text-gray-600 text-sm">
                  Fill out the form and click "Calculate Risk" to see your
                  assessment
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskCalculator;
