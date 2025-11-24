import { useState } from "react";
import askApi from "../api/askApi";
import "../styles/chat.css";

export default function ChatUI() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);

    const loadingMessage = { text: "Thinking...", sender: "bot", loading: true };
    setMessages((prev) => [...prev, loadingMessage]);

    const result = await askApi(input);

    setMessages((prev) =>
      prev
        .filter((m) => !m.loading)
        .concat({ text: result.answer, sender: "bot" })
    );

    setInput("");
  };

  return (
    <div className="chat-container">
      <header className="chat-header">
        <h1>1927 World Series LLM</h1>
        <p>NY Yankees vs Pittsburgh Pirates</p>
      </header>

      <div className="messages">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`bubble ${m.sender} ${m.loading ? "loading" : ""}`}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div className="input-bar">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question about the 1927 World Series..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
