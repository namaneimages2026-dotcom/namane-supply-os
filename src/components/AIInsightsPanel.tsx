import { useState, useEffect } from "react";
import type { AIInsight } from "../types";
import { generateInsights, getInsightSeverityColor } from "../lib/aiInsights";

export const AIInsightsPanel: React.FC = () => {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [filter, setFilter] = useState<"all" | "critical" | "warning" | "opportunity">("all");

  useEffect(() => {
    const allInsights = generateInsights();
    setInsights(allInsights);
  }, []);

  const filteredInsights = insights.filter((insight) => {
    if (filter === "all") return true;
    return insight.severity === filter;
  });

  const getSeverityEmoji = (severity: AIInsight["severity"]): string => {
    const emojis: Record<string, string> = {
      critical: "🔴",
      warning: "🟡",
      opportunity: "🟢",
      info: "ℹ️",
    };
    return emojis[severity] || "•";
  };

  return (
    <section className="ai-insights-panel">
      <div className="panel-header">
        <h2>AI Insights</h2>
        <p>Operational intelligence for better production decisions</p>
      </div>

      <div className="filter-tabs">
        <button
          className={`tab ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All ({insights.length})
        </button>
        <button
          className={`tab ${filter === "critical" ? "active" : ""}`}
          onClick={() => setFilter("critical")}
        >
          Critical ({insights.filter((i) => i.severity === "critical").length})
        </button>
        <button
          className={`tab ${filter === "warning" ? "active" : ""}`}
          onClick={() => setFilter("warning")}
        >
          Warnings ({insights.filter((i) => i.severity === "warning").length})
        </button>
        <button
          className={`tab ${filter === "opportunity" ? "active" : ""}`}
          onClick={() => setFilter("opportunity")}
        >
          Opportunities (
          {insights.filter((i) => i.severity === "opportunity").length})
        </button>
      </div>

      {filteredInsights.length === 0 ? (
        <div className="empty-state">
          <p>No insights in this category.</p>
        </div>
      ) : (
        <div className="insights-grid">
          {filteredInsights.map((insight) => (
            <div
              key={insight.id}
              className="insight-card"
              style={{
                borderLeftColor: getInsightSeverityColor(insight.severity),
              }}
            >
              <div className="insight-header">
                <h4>
                  {getSeverityEmoji(insight.severity)} {insight.title}
                </h4>
                <span className="severity-badge">{insight.severity}</span>
              </div>

              <p className="insight-message">{insight.message}</p>

              {insight.actionLabel && (
                <button className="action-btn">{insight.actionLabel}</button>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
