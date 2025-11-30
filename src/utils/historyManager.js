import Cookies from "js-cookie";

const HISTORY_COOKIE_NAME = "liver_health_history";
const CT_HISTORY_STORAGE_NAME = "liver_ct_history";
const MAX_HISTORY_ITEMS = 20;
const MAX_CT_ITEMS = 10; // Fewer CT scans due to image size

/**
 * Save a prediction result to history
 * @param {Object} result - The result object to save
 */
export const saveToHistory = (result) => {
  try {
    const newItem = {
      ...result,
      id: Date.now(),
      timestamp: new Date().toISOString(),
    };

    // CT scans go to localStorage due to size
    if (result.type === "ct_segmentation") {
      const ctHistory = getCTHistory();
      ctHistory.unshift(newItem);
      const updatedCTHistory = ctHistory.slice(0, MAX_CT_ITEMS);
      localStorage.setItem(
        CT_HISTORY_STORAGE_NAME,
        JSON.stringify(updatedCTHistory)
      );
    } else {
      // Risk assessments go to cookies
      const history = getRiskHistory();
      history.unshift(newItem);
      const updatedHistory = history.slice(0, MAX_HISTORY_ITEMS);
      Cookies.set(HISTORY_COOKIE_NAME, JSON.stringify(updatedHistory), {
        expires: 30,
      });
    }

    return true;
  } catch (error) {
    console.error("Error saving to history:", error);
    return false;
  }
};

/**
 * Get risk assessment history from cookies
 * @returns {Array} - Array of risk assessment items
 */
const getRiskHistory = () => {
  try {
    const historyCookie = Cookies.get(HISTORY_COOKIE_NAME);
    if (!historyCookie) return [];
    return JSON.parse(historyCookie);
  } catch (error) {
    console.error("Error reading risk history:", error);
    return [];
  }
};

/**
 * Get CT scan history from localStorage
 * @returns {Array} - Array of CT scan items
 */
const getCTHistory = () => {
  try {
    const ctHistory = localStorage.getItem(CT_HISTORY_STORAGE_NAME);
    if (!ctHistory) return [];
    return JSON.parse(ctHistory);
  } catch (error) {
    console.error("Error reading CT history:", error);
    return [];
  }
};

/**
 * Get all history items (combined)
 * @returns {Array} - Array of history items
 */
export const getHistory = () => {
  try {
    const riskHistory = getRiskHistory();
    const ctHistory = getCTHistory();

    // Combine and sort by timestamp (newest first)
    const combined = [...riskHistory, ...ctHistory];
    combined.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    return combined;
  } catch (error) {
    console.error("Error reading history:", error);
    return [];
  }
};
/**
 * Clear all history
 */
export const clearHistory = () => {
  try {
    Cookies.remove(HISTORY_COOKIE_NAME);
    localStorage.removeItem(CT_HISTORY_STORAGE_NAME);
    return true;
  } catch (error) {
    console.error("Error clearing history:", error);
    return false;
  }
};

/**
 * Delete a specific history item by ID
 * @param {number} id - The ID of the item to delete
 */
export const deleteHistoryItem = (id) => {
  try {
    // Find the item to determine its type
    const allHistory = getHistory();
    const itemToDelete = allHistory.find((item) => item.id === id);

    if (!itemToDelete) return false;

    if (itemToDelete.type === "ct_segmentation") {
      // Delete from localStorage
      const ctHistory = getCTHistory();
      const updatedCTHistory = ctHistory.filter((item) => item.id !== id);
      localStorage.setItem(
        CT_HISTORY_STORAGE_NAME,
        JSON.stringify(updatedCTHistory)
      );
    } else {
      // Delete from cookies
      const riskHistory = getRiskHistory();
      const updatedRiskHistory = riskHistory.filter((item) => item.id !== id);
      Cookies.set(HISTORY_COOKIE_NAME, JSON.stringify(updatedRiskHistory), {
        expires: 30,
      });
    }

    return true;
  } catch (error) {
    console.error("Error deleting history item:", error);
    return false;
  }
};

/**
 * Format timestamp to relative time
 * @param {string} timestamp - ISO timestamp
 * @returns {string} - Formatted relative time
 */
export const formatRelativeTime = (timestamp) => {
  const now = new Date();
  const then = new Date(timestamp);
  const diffMs = now - then;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? "s" : ""} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;

  return then.toLocaleDateString();
};
