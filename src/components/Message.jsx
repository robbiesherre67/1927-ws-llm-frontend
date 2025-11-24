import React from "react";

export default function Message({ role, text }) {
  const isUser = role === "user";

  return (
    <div
      className="message-row"
      style={{ justifyContent: isUser ? "flex-end" : "flex-start" }}
    >
      <div
        className="message-bubble"
        style={{
          background: isUser ? "#4a90e2" : "#e8e8e8",
          color: isUser ? "white" : "black",
        }}
      >
        {text}
      </div>
    </div>
  );
}
