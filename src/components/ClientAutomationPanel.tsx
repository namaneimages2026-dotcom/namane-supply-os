import { useState, useEffect } from "react";
import type { ClientMessage } from "../types";
import { readSnapshot } from "../lib/store";

export const ClientAutomationPanel: React.FC = () => {
  const [messages, setMessages] = useState<ClientMessage[]>([]);
  const [filter, setFilter] = useState<"all" | "draft" | "sent">("all");

  useEffect(() => {
    const snapshot = readSnapshot();
    setMessages(snapshot.messages);
  }, []);

  const handleSendMessage = (messageId: string) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, status: "sent" } : msg
      )
    );

    // Persist to store
    const snapshot = readSnapshot();
    const message = snapshot.messages.find((m) => m.id === messageId);
    if (message) {
      message.status = "sent";
    }
  };

  const filteredMessages = messages.filter((msg) => {
    if (filter === "all") return true;
    return msg.status === filter;
  });

  return (
    <section className="automation-panel">
      <div className="panel-header">
        <h2>Client Automation</h2>
        <p>WhatsApp-style message drafts and templates</p>
      </div>

      <div className="filter-tabs">
        <button
          className={`tab ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All ({messages.length})
        </button>
        <button
          className={`tab ${filter === "draft" ? "active" : ""}`}
          onClick={() => setFilter("draft")}
        >
          Drafts ({messages.filter((m) => m.status === "draft").length})
        </button>
        <button
          className={`tab ${filter === "sent" ? "active" : ""}`}
          onClick={() => setFilter("sent")}
        >
          Sent ({messages.filter((m) => m.status === "sent").length})
        </button>
      </div>

      {filteredMessages.length === 0 ? (
        <div className="empty-state">
          <p>No messages in this category yet.</p>
        </div>
      ) : (
        <div className="messages-list">
          {filteredMessages.map((msg) => (
            <div
              key={msg.id}
              className={`message-card ${msg.status}`}
            >
              <div className="message-header">
                <div>
                  <h4>{msg.clientName}</h4>
                  <span className="template-type">{msg.templateType}</span>
                </div>
                <span className="status-badge">{msg.status.toUpperCase()}</span>
              </div>

              <div className="message-body">
                {msg.message}
              </div>

              <div className="message-footer">
                <span className="timestamp">
                  {new Date(msg.createdAt).toLocaleDateString()} at{" "}
                  {new Date(msg.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>

                {msg.status === "draft" && (
                  <button
                    className="send-btn"
                    onClick={() => handleSendMessage(msg.id)}
                  >
                    Send
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
