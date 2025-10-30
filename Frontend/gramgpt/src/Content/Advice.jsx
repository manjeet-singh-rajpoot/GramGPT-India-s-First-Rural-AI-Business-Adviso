// src/pages/Advice.jsx
import React, { useState } from 'react';
import './Advice.css';
import AdviceCard from '../components/AdviceCard';
import ChatBubble from '../components/ChatBubble';
import { Link } from 'react-router-dom';

function Advice() {
  const [selectedAdvice, setSelectedAdvice] = useState(null);

  const adviceModules = [
    {
      id: 'pricing',
      title: 'मूल्य निर्धारण सलाह',
      description: 'अपने उत्पाद की सही कीमत जानें—मौसम, मांग और लागत के आधार पर',
      icon: '📊',
      details: [
        'स्थानीय मंडी दरों की तुलना करें',
        'सीजनल डिमांड के अनुसार मूल्य तय करें',
        'AI से लाभकारी मूल्य सुझाव प्राप्त करें'
      ]
    },
    {
      id: 'inventory',
      title: 'स्टॉक योजना',
      description: 'सीजनल डिमांड के अनुसार स्टॉक रखें और नुकसान से बचें',
      icon: '📦',
      details: [
        'मौसम आधारित स्टॉक अलर्ट',
        'बिक्री इतिहास के आधार पर स्टॉक अनुमान',
        'AI से स्टॉक प्लानिंग गाइड'
      ]
    },
    {
      id: 'marketing',
      title: 'स्थानीय मार्केटिंग',
      description: 'WhatsApp मैसेज, पोस्टर और प्रचार के लिए AI सुझाव',
      icon: '📣',
      details: [
        'स्थानीय भाषा में प्रचार सामग्री',
        'WhatsApp के लिए तैयार मैसेज',
        'पोस्टर डिज़ाइन सुझाव'
      ]
    },
    {
      id: 'seasonal',
      title: 'सीजनल रणनीति',
      description: 'त्योहारों और फसल सीजन में बिक्री बढ़ाने की रणनीति',
      icon: '🌾',
      details: [
        'त्योहार आधारित ऑफर सुझाव',
        'फसल कटाई के समय बिक्री रणनीति',
        'सीजनल पैकेजिंग टिप्स'
      ]
    },
    {
      id: 'ngo',
      title: 'NGO सहयोग सलाह',
      description: 'NGO और SHG के साथ जुड़ने के लिए मार्गदर्शन',
      icon: '🤝',
      details: [
        'स्थानीय NGO की सूची',
        'सहायता प्राप्त करने के तरीके',
        'SHG में शामिल होने की प्रक्रिया'
      ]
    }
  ];

  return (
    <div className="advice-page">
      <section className="advice-hero">
        <div className="container">
          <div className="badge">🧠 व्यापार सलाह</div>
          <h1 className="advice-title">AI से पाएं स्मार्ट व्यापार सलाह</h1>
          <p className="advice-subtitle">
            मूल्य निर्धारण, स्टॉक योजना, मार्केटिंग और NGO सहयोग—सब कुछ एक जगह, आपकी भाषा में।
          </p>
          <div className="advice-buttons">
            <Link to="/Chat" className="btn btn-primary">💬 सलाह पूछें</Link>
            <Link to="/Dashboard" className="btn btn-outline">NGO डैशबोर्ड देखें</Link>
          </div>
        </div>
      </section>

      <section className="advice-section">
        <div className="container">
          <div className="section-header">
            <h2>व्यापार सलाह मॉड्यूल</h2>
            <p>नीचे दिए गए सलाह कार्ड्स में से किसी एक को चुनें और विस्तार से जानें</p>
          </div>
          <div className="advice-grid">
            {adviceModules.map((advice) => (
              <div key={advice.id} onClick={() => setSelectedAdvice(advice)}>
                <AdviceCard
                  icon={advice.icon}
                  title={advice.title}
                  description={advice.description}
                  type={advice.id}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedAdvice && (
        <section className="advice-details">
          <div className="container">
            <div className="section-header">
              <h2>{selectedAdvice.title}</h2>
              <p>{selectedAdvice.description}</p>
            </div>
            <ul className="advice-list">
              {selectedAdvice.details.map((point, index) => (
                <li key={index}>✅ {point}</li>
              ))}
            </ul>
            <div className="chat-preview">
              <ChatBubble sender="user" message={`मुझे ${selectedAdvice.title} के बारे में और जानकारी चाहिए`} />
              <ChatBubble sender="ai" message={`ज़रूर! ${selectedAdvice.details[0]} से शुरुआत करें।`} />
              <Link to="/Chat" className="btn btn-primary">💬 और पूछें</Link>
            </div>
          </div>
        </section>
      )}

      <footer className="advice-footer">
        <div className="container">
          <p>© 2025 GramGPT • ग्राम आधारित AI सलाहकार</p>
        </div>
      </footer>
    </div>
  );
}

export default Advice;
