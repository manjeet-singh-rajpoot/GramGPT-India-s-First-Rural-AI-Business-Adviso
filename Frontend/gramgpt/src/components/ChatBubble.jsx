// src/components/ChatBubble.jsx
import React from 'react';
import './ChatBubble.css';

function ChatBubble({ sender, message }) {
  const isUser = sender === 'user';

  return (
    <div className={`chat-bubble ${isUser ? 'user' : 'ai'}`}>
      {!isUser && (
        <div className="ai-badge">
          🤖 GramGPT
        </div>
      )}
      <p className="chat-text">{message}</p>
    </div>
  );
}

export default ChatBubble;
