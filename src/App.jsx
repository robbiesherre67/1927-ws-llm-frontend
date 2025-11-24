import { useState, useEffect, useRef } from "react";
import "./styles/chat.css";
import { askApi } from "./api/askApi";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  // ---------------------------
  // Auto-scroll to bottom
  // ---------------------------
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ---------------------------
  // Auto-grow input bar height
  // ---------------------------
  useEffect(() => {
    const el = document.querySelector(".chat-input");
    if (!el) return;

    el.style.height = "auto"; 
    el.style.height = el.scrollHeight + "px";
  }, [input]);

  // ---------------------------
  // Send message
  // ---------------------------
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await askApi(input);
      const botMsg = { role: "assistant", content: res.answer };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Error contacting backend." }
      ]);
    }

    setLoading(false);
  };

  // ---------------------------
  // Enter to send
  // ---------------------------
  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        1927 World Series LLM <br />
        <span className="subheader">NY Yankees vs Pittsburgh Pirates</span>
      </header>

      <div className="chat-wrapper">

        <div className="messages-container">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`message-bubble ${m.role === "user" ? "bubble-user" : "bubble-assistant"}`}
            >
              {m.content}
            </div>
          ))}

          {loading && (
            <div className="message-bubble bubble-assistant typing">
              <div className="dot-flashing"></div>
            </div>
          )}

          <div ref={bottomRef}></div>
        </div>

        <div className="input-bar">
          <textarea
            className="chat-input"
            placeholder="Ask a question about the 1927 World Series..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            rows={1}
          />
          <button className="send-btn" onClick={sendMessage}>
            Send
          </button>
        </div>

      </div>
    </div>
  );
}
