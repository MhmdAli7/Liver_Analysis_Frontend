import { useState } from "react";
import {
  History as HistoryIcon,
  Trash2,
  Calculator,
  Scan,
  Calendar,
  TrendingUp,
} from "lucide-react";
import {
  getHistory,
  clearHistory,
  deleteHistoryItem,
  formatRelativeTime,
} from "../utils/historyManager";

const History = () => {
  const [history, setHistory] = useState(() => getHistory());
  const [filter, setFilter] = useState("all"); // 'all', 'risk', 'ct'

  const loadHistory = () => {
    const data = getHistory();
    setHistory(data);
  };

  const handleClearAll = () => {
    if (
      window.confirm(
        "Are you sure you want to clear all history? This action cannot be undone."
      )
    ) {
      clearHistory();
      loadHistory();
    }
  };

  const handleDeleteItem = (id) => {
    deleteHistoryItem(id);
    loadHistory();
  };

  const filteredHistory = history.filter((item) => {
    if (filter === "all") return true;
    if (filter === "risk") return item.type === "risk_assessment";
    if (filter === "ct") return item.type === "ct_segmentation";
    return true;
  });

  const getRiskColor = (riskLevel) => {
    switch (riskLevel?.toLowerCase()) {
      case "high":
        return "bg-red-100 text-red-700 border-red-300";
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "low":
        return "bg-green-100 text-green-700 border-green-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-primary-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center">
                <HistoryIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Analysis History
                </h1>
                <p className="text-gray-600">
                  View your past risk assessments and CT scans
                </p>
              </div>
            </div>
            {history.length > 0 && (
              <button
                onClick={handleClearAll}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear All</span>
              </button>
            )}
          </div>

          {/* Filter Tabs */}
          <div className="flex space-x-2 bg-white rounded-lg p-1 shadow-sm">
            <button
              onClick={() => setFilter("all")}
              className={`flex-1 px-4 py-2 rounded-md font-medium transition-all ${
                filter === "all"
                  ? "bg-primary-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              All ({history.length})
            </button>
            <button
              onClick={() => setFilter("risk")}
              className={`flex-1 px-4 py-2 rounded-md font-medium transition-all ${
                filter === "risk"
                  ? "bg-primary-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Risk Assessments (
              {history.filter((item) => item.type === "risk_assessment").length}
              )
            </button>
            <button
              onClick={() => setFilter("ct")}
              className={`flex-1 px-4 py-2 rounded-md font-medium transition-all ${
                filter === "ct"
                  ? "bg-primary-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              CT Scans (
              {history.filter((item) => item.type === "ct_segmentation").length}
              )
            </button>
          </div>
        </div>

        {/* History Items */}
        {filteredHistory.length === 0 ? (
          <div className="card text-center py-12">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <HistoryIcon className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No History Yet
            </h3>
            <p className="text-gray-600 mb-6">
              {filter === "all"
                ? "Your analysis results will appear here"
                : filter === "risk"
                ? "No risk assessments found"
                : "No CT scan analyses found"}
            </p>
            {filter !== "all" && (
              <button
                onClick={() => setFilter("all")}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                View All History
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredHistory.map((item) => (
              <div
                key={item.id}
                className="card hover:shadow-xl transition-shadow"
              >
                {item.type === "risk_assessment" ? (
                  // Risk Assessment Card
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Calculator className="w-6 h-6 text-primary-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            Risk Assessment
                          </h3>
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-semibold border ${getRiskColor(
                              item.risk_level
                            )}`}
                          >
                            {item.risk_level} Risk
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                          <div>
                            <p className="text-xs text-gray-500 mb-1">
                              Probability
                            </p>
                            <p className="font-semibold text-gray-900 flex items-center">
                              <TrendingUp className="w-4 h-4 mr-1 text-primary-600" />
                              {(item.probability * 100).toFixed(1)}%
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 mb-1">Age</p>
                            <p className="font-semibold text-gray-900">
                              {item.formData?.age || "N/A"}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 mb-1">Gender</p>
                            <p className="font-semibold text-gray-900">
                              {item.formData?.gender || "N/A"}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 mb-1">BMI</p>
                            <p className="font-semibold text-gray-900">
                              {item.formData?.bmi || "N/A"}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 mt-3 text-sm text-gray-500">
                          <Calendar className="w-4 h-4" />
                          <span>{formatRelativeTime(item.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  // CT Segmentation Card
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Scan className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          CT Scan Analysis
                        </h3>
                        <div className="flex items-start space-x-4">
                          <div className="flex-1">
                            <p className="text-sm text-gray-600 mb-2">
                              <span className="font-medium">File:</span>{" "}
                              {item.original_filename || "Unknown"}
                            </p>
                            <div className="flex items-center space-x-2 text-sm text-gray-500">
                              <Calendar className="w-4 h-4" />
                              <span>{formatRelativeTime(item.timestamp)}</span>
                            </div>
                          </div>
                          {item.image_base64 && (
                            <div className="w-32 h-32 rounded-lg overflow-hidden border border-gray-200 flex-shrink-0">
                              <img
                                src={`data:image/png;base64,${item.image_base64}`}
                                alt="Segmented CT Scan"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Stats Summary */}
        {history.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-primary-700 mb-1">
                    Total Analyses
                  </p>
                  <p className="text-3xl font-bold text-primary-900">
                    {history.length}
                  </p>
                </div>
                <HistoryIcon className="w-12 h-12 text-primary-600 opacity-50" />
              </div>
            </div>
            <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-700 mb-1">
                    Risk Assessments
                  </p>
                  <p className="text-3xl font-bold text-blue-900">
                    {
                      history.filter((item) => item.type === "risk_assessment")
                        .length
                    }
                  </p>
                </div>
                <Calculator className="w-12 h-12 text-blue-600 opacity-50" />
              </div>
            </div>
            <div className="card bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-700 mb-1">
                    CT Scans
                  </p>
                  <p className="text-3xl font-bold text-purple-900">
                    {
                      history.filter((item) => item.type === "ct_segmentation")
                        .length
                    }
                  </p>
                </div>
                <Scan className="w-12 h-12 text-purple-600 opacity-50" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
