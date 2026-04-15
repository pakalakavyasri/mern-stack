import React, { useState, useEffect, useRef } from "react";
import "./Chatbot.css";
import { FaPaperPlane, FaRobot } from "react-icons/fa";

function Chatbot() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    setChat([
      {
        type: "bot",
        text: "Hello 👋! I'm your EduTrack assistant. How can I help you today?"
      }
    ]);
  }, []);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat, isTyping]);

  const generateBotReply = (userMessage) => {
    const msg = userMessage.toLowerCase();
    
    // Explicit Fallback logic
    if (msg.includes("hello") || msg.includes("hi")) {
      return "Hello! 👋 How can I help you regarding our platform or courses?";
    } else if (msg.includes("react")) {
      return "React is a JavaScript library used to build stunning user interfaces. We have an excellent React Masterclass course!";
    } else if (msg.includes("progress")) {
      return "You can check your detailed course progress in the 'Progress' tab or look at your stats on the Dashboard.";
    } else if (msg.includes("profile")) {
      return "You can click on your avatar in the top right to access 'My Profile' where you can edit your name and view statistics.";
    } else if (msg.includes("enroll")) {
      return "Jump over to the 'Courses' tab to see our catalog! Once enrolled, your courses appear on the dashboard.";
    } else {
      // Fallback Search Google logic! (As per user request)
      return (
        <span>
          🤔 I'm not entirely sure about that. But you can search Google for more info here: <br />
          <a href={`https://www.google.com/search?q=${encodeURIComponent(userMessage)}`} target="_blank" rel="noopener noreferrer" className="bot-link">
            Search Google for "{userMessage}"
          </a>
        </span>
      );
    }
  };

  const handleSend = (textMsg = message) => {
    if (textMsg.trim() === "") return;

    const userMsg = { type: "user", text: textMsg };
    setChat(prev => [...prev, userMsg]);
    setMessage("");
    setIsTyping(true);

    // Simulate network delay for realistic typing feel!
    setTimeout(() => {
      const reply = generateBotReply(textMsg);
      const botMsg = { type: "bot", text: reply };
      setChat(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200); // 1.2 second simulated delay
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };

  const QUICK_CHIPS = [
    "Help with React?",
    "Where is my profile?",
    "How do I check my progress?",
    "Show me random facts"
  ];

  return (
    <div className="chat-page">
      <div className="chat-container glass-card">
        <div className="chat-header">
          <FaRobot className="bot-icon" />
          <div>
            <h2>AI Assistant</h2>
            <p>Always here to help you</p>
          </div>
        </div>

        <div className="chat-box">
          {chat.map((msg, index) => (
            <div
              key={index}
              className={`message-wrapper ${msg.type === "user" ? "user-wrapper" : "bot-wrapper"}`}
            >
              {msg.type === "bot" && <div className="avatar-bubble"><FaRobot /></div>}
              <div className={`message-bubble ${msg.type}`}>
                {msg.text}
              </div>
            </div>
          ))}
          
          {isTyping && (
             <div className="message-wrapper bot-wrapper">
               <div className="avatar-bubble"><FaRobot /></div>
               <div className="message-bubble bot typing-indicator">
                 <span></span><span></span><span></span>
               </div>
             </div>
          )}
          
          <div ref={chatEndRef} />
        </div>

        <div className="chat-chips">
          {QUICK_CHIPS.map((chip, idx) => (
            <button key={idx} className="chip" onClick={() => handleSend(chip)}>
              {chip}
            </button>
          ))}
        </div>

        <div className="input-box">
          <input
            type="text"
            placeholder="Ask your doubt..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="send-btn" onClick={() => handleSend(message)}>
            <FaPaperPlane />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Chatbot;