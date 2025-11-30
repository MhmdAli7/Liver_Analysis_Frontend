import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:5000";

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000, // 30 seconds timeout
});

// API service layer
const api = {
  /**
   * Predict liver cancer risk based on clinical data
   * @param {Object} data - Clinical data (age, gender, bmi, etc.)
   * @returns {Promise} - API response with prediction
   */
  predictRisk: async (data) => {
    try {
      // Transform data to match backend expectations
      const transformedData = {
        age: data.age,
        gender: data.gender,
        bmi: data.bmi,
        smoking_status: data.smoking_status,
        alcohol_consumption: data.alcohol_consumption,
        physical_activity_level: data.physical_activity_level,

        // Convert Yes/No to 1/0
        diabetes: data.diabetes === "Yes" ? 1 : 0,
        family_history_cancer: data.family_history_cancer === "Yes" ? 1 : 0,
        cirrhosis_history: data.cirrhosis_history === "Yes" ? 1 : 0,

        // Convert Positive/Negative to 1/0
        hepatitis_b: data.hepatitis_b === "Positive" ? 1 : 0,
        hepatitis_c: data.hepatitis_c === "Positive" ? 1 : 0,
      };

      // Add optional lab values if provided
      if (data.liver_function_score) {
        transformedData.liver_function_score = data.liver_function_score;
      }
      if (data.alpha_fetoprotein_level) {
        transformedData.alpha_fetoprotein_level = data.alpha_fetoprotein_level;
      }

      const response = await apiClient.post(
        "/api/predict-risk",
        transformedData
      );
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error:
          error.response?.data?.message ||
          error.message ||
          "Failed to predict risk",
      };
    }
  },

  /**
   * Segment tumor from CT scan image
   * @param {File} file - CT scan image file
   * @returns {Promise} - API response with segmented image
   */
  segmentImage: async (file) => {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await apiClient.post("/api/segment", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error:
          error.response?.data?.message ||
          error.message ||
          "Failed to segment image",
      };
    }
  },

  /**
   * Health check endpoint
   * @returns {Promise} - API health status
   */
  healthCheck: async () => {
    try {
      const response = await apiClient.get("/health");
      return {
        success: true,
        data: response.data,
      };
    } catch {
      return {
        success: false,
        error: "API server is offline",
      };
    }
  },
};

export default api;
