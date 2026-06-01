import React, { useState, useEffect, useRef } from 'react';
import { getResponse, QUICK_REPLIES } from '../../data/chatbotKnowledge';
import './Chatbot.css';

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef(null);

  // Load chat history on mount
  useEffect(() => {
    const saved = localStorage.getItem('agriguard_chat_history');
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      // Set default bot welcome message
      const welcome = {
        id: 'welcome',
        type: 'bot',
        content: {
          text: 'Hello! I am your AgriGuard AI farming assistant. 🌾 Ask me about crop rotation, fertilizers, pest control, soil pH, or plant diseases!',
          items: [],
          followUp: 'Click a question below to start, or type your own question.'
        },
        timestamp: new Date().toISOString()
      };
      setMessages([welcome]);
    }
  }, []);

  // Save chat history on change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('agriguard_chat_history', JSON.stringify(messages));
    }
  }, [messages]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (text) => {
    if (!text.trim() || isTyping) return;

    // Add user message
    const userMsg = {
      id: `user-${Date.now()}`,
      type: 'user',
      content: text,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate thinking delay (800ms - 1200ms)
    setTimeout(() => {
      const response = getResponse(text);
      const botMsg = {
        id: `bot-${Date.now()}`,
        type: 'bot',
        content: response,
        timestamp: new Date().toISOString()
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage(inputValue);
    }
  };

  const clearChat = () => {
    localStorage.removeItem('agriguard_chat_history');
    const welcome = {
      id: 'welcome',
      type: 'bot',
      content: {
        text: 'Hello! I am your AgriGuard AI farming assistant. 🌾 Ask me about crop rotation, fertilizers, pest control, soil pH, or plant diseases!',
        items: [],
        followUp: 'Click a question below to start, or type your own question.'
      },
      timestamp: new Date().toISOString()
    };
    setMessages([welcome]);
  };

  return (
    <div className="chatbot-container animate-fade-in" id="chatbot-page">
      <header className="page-header chat-header-row">
        <div>
          <h1>AgriGuard AI Chatbot</h1>
          <p>Instant expert agronomy advice for crops, soil, pest vectors, and irrigation schedules.</p>
        </div>
        <button className="btn btn-sm btn-danger" onClick={clearChat} id="clear-chat-history">
          🗑️ Reset Chat
        </button>
      </header>

      <div className="card chat-card">
        {/* Chat window pane */}
        <div className="chat-messages-pane" id="chat-messages-container">
          {messages.map((msg) => {
            const isBot = msg.type === 'bot';
            return (
              <div key={msg.id} className={`chat-message-row ${isBot ? 'bot' : 'user'}`}>
                <div className="avatar-icon">{isBot ? '🤖' : '👨‍🌾'}</div>
                <div className="chat-bubble">
                  {isBot ? (
                    <div className="bot-content">
                      <p className="bot-text">{msg.content.text}</p>
                      {msg.content.items && msg.content.items.length > 0 && (
                        <ul className="bot-items-list">
                          {msg.content.items.map((item, idx) => (
                            <li key={idx}>
                              {/* Simple markdown parsing for bold text */}
                              <span dangerouslySetInnerHTML={{
                                __html: item.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                              }} />
                            </li>
                          ))}
                        </ul>
                      )}
                      {msg.content.followUp && (
                        <p className="bot-followup">{msg.content.followUp}</p>
                      )}
                    </div>
                  ) : (
                    <p className="user-text">{msg.content}</p>
                  )}
                  <span className="msg-timestamp">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="chat-message-row bot">
              <div className="avatar-icon">🤖</div>
              <div className="chat-bubble typing-indicator-bubble">
                <div className="typing-indicator">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick replies slider */}
        <div className="quick-replies-row" aria-label="Suggested farming queries">
          {QUICK_REPLIES.map((reply, idx) => (
            <button
              key={idx}
              className="quick-reply-btn"
              disabled={isTyping}
              onClick={() => handleSendMessage(reply)}
            >
              {reply}
            </button>
          ))}
        </div>

        {/* Input area */}
        <div className="chat-input-bar">
          <input
            type="text"
            id="chat-user-input"
            placeholder="Ask about crops, fertilizers, irrigation, pests..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isTyping}
          />
          <button
            type="button"
            className="btn btn-primary send-btn"
            id="send-chat-message-btn"
            disabled={isTyping || !inputValue.trim()}
            onClick={() => handleSendMessage(inputValue)}
          >
            Send ➔
          </button>
        </div>
      </div>
    </div>
  );
}
