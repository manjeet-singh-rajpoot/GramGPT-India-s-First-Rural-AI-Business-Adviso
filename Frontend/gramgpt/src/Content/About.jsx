// src/pages/About.jsx
import React from 'react';
import './About.css';
import { Link } from 'react-router-dom';

function About() {
  const features = [
    {
      icon: '🗣️',
      title: 'स्थानीय भाषा में सलाह',
      description: 'GramGPT हिंदी, बुंदेली, छत्तीसगढ़ी जैसी भाषाओं में व्यापार सलाह देता है।'
    },
    {
      icon: '📊',
      title: 'मूल्य निर्धारण सलाह',
      description: 'AI के माध्यम से मौजूदा बाजार दरों के आधार पर मूल्य सुझाव।'
    },
    {
      icon: '📦',
      title: 'स्टॉक योजना',
      description: 'सीजनल डिमांड और बिक्री इतिहास के आधार पर स्टॉक प्लानिंग।'
    },
    {
      icon: '📣',
      title: 'स्थानीय मार्केटिंग',
      description: 'WhatsApp मैसेज, पोस्टर डिज़ाइन और प्रचार रणनीति।'
    },
    {
      icon: '🤝',
      title: 'NGO डैशबोर्ड',
      description: 'NGO और SHG के लिए यूज़र प्रगति ट्रैक करने का इंटरफ़ेस।'
    },
    {
      icon: '📶',
      title: 'ऑफलाइन मोड',
      description: 'इंटरनेट न होने पर भी GramGPT काम करता है और बाद में डेटा सिंक करता है।'
    }
  ];

  const techStack = [
    'ReactJS + i18next (बहुभाषी UI)',
    'Java + Spring Boot REST APIs',
    'MySQL (यूज़र, सलाह, ट्रांजैक्शन)',
    'GPT API + Rule-based logic',
    'Docker + Railway/Vercel deployment',
    'Service Workers for Offline Mode'
  ];

  const impactGoals = [
    'भारत के ग्रामीण उद्यमियों को डिजिटल व्यापार सलाह देना',
    'स्थानीय भाषा में तकनीकी समाधान प्रदान करना',
    'NGO और SHG के साथ मिलकर सामाजिक प्रभाव को ट्रैक करना',
    'AI को ग्रामीण भारत के लिए सुलभ और उपयोगी बनाना',
    'महिलाओं और युवाओं को आत्मनिर्भर बनाना'
  ];

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <div className="badge">🌾 GramGPT के बारे में</div>
          <h1 className="about-title">ग्रामGPT: ग्रामीण भारत के लिए AI व्यापार सलाहकार</h1>
          <p className="about-subtitle">
            GramGPT एक सामाजिक प्रभाव वाला प्लेटफ़ॉर्म है जो भारत के ग्रामीण उद्यमियों को उनकी भाषा में स्मार्ट व्यापार सलाह देता है।
          </p>
          <div className="about-buttons">
            <Link to="/Signup" className="btn btn-primary">शुरू करें</Link>
            <Link to="/Contact" className="btn btn-outline">संपर्क करें</Link>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <div className="section-header">
            <h2>हमारा उद्देश्य</h2>
            <p>GramGPT का लक्ष्य है ग्रामीण भारत को AI से सशक्त बनाना</p>
          </div>
          <ul className="impact-list">
            {impactGoals.map((goal, index) => (
              <li key={index}>✅ {goal}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>मुख्य विशेषताएं</h2>
            <p>GramGPT कैसे काम करता है और क्या-क्या करता है</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <div className="section-header">
            <h2>तकनीकी स्टैक</h2>
            <p>GramGPT किन तकनीकों पर आधारित है</p>
          </div>
          <ul className="tech-list">
            {techStack.map((tech, index) => (
              <li key={index}>🛠️ {tech}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>भविष्य की दिशा</h2>
            <p>GramGPT को और बेहतर बनाने की योजना</p>
          </div>
          <ul className="impact-list">
            <li>📌 अन्य भाषाओं में विस्तार (मराठी, तमिल, उर्दू)</li>
            <li>📌 वॉयस इनपुट और इमेज रिकग्निशन</li>
            <li>📌 सरकारी योजनाओं से लिंक (PMEGP, NRLM)</li>
            <li>📌 CSR और NGO पार्टनरशिप से स्केलिंग</li>
            <li>📌 ऑफलाइन ऐप और ग्रामीण बैंक इंटीग्रेशन</li>
          </ul>
        </div>
      </section>

      <footer className="about-footer">
        <div className="container">
          <p>© 2025 GramGPT • ग्राम आधारित AI व्यापार सलाह</p>
        </div>
      </footer>
    </div>
  );
}

export default About;
