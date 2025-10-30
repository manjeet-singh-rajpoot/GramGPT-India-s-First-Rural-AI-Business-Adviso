// Home.jsx (GramGPT)
import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';
import AdviceCard from '../components/AdviceCard';
import ChatBubble from '../components/ChatBubble';
import ImpactCard from '../components/ImpactCard';
import TestimonialCard from '../components/TestimonialCard';

function Home() {
  const adviceModules = [
    {
      title: 'मूल्य निर्धारण सलाह',
      description: 'अपने उत्पाद की सही कीमत जानें—मौसम, मांग और लागत के आधार पर',
      icon: '📊',
      type: 'pricing'
    },
    {
      title: 'स्टॉक योजना',
      description: 'सीजनल डिमांड के अनुसार स्टॉक रखें और नुकसान से बचें',
      icon: '📦',
      type: 'inventory'
    },
    {
      title: 'स्थानीय मार्केटिंग',
      description: 'WhatsApp मैसेज, पोस्टर और प्रचार के लिए AI सुझाव',
      icon: '📣',
      type: 'marketing'
    }
  ];

  const testimonials = [
    {
      name: 'रमेश यादव',
      role: 'किसान',
      village: 'बिलगांव',
      rating: 5,
      text: 'GramGPT ने मुझे सही मूल्य तय करने में मदद की। अब मेरी आमदनी दोगुनी हो गई है!'
    },
    {
      name: 'सीमा बाई',
      role: 'महिला SHG सदस्य',
      village: 'छतरपुर',
      rating: 4,
      text: 'AI से मिली सलाह ने हमारे समूह को बाजार में पहचान दिलाई।'
    },
    {
      name: 'अजय मिश्रा',
      role: 'NGO फील्ड ऑफिसर',
      village: 'दमोह',
      rating: 5,
      text: 'GramGPT से जुड़े ग्रामीणों की प्रगति अब हम आसानी से ट्रैक कर सकते हैं।'
    }
  ];

  return (
    <div className="gram-app">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container">
          <div className="badge">🌾 ग्राम आधारित AI सलाहकार</div>
          <h1 className="hero-title">
            अपने व्यापार को <br />AI से स्मार्ट बनाएं
          </h1>
          <p className="hero-subtitle">
            स्थानीय भाषा में व्यापार सलाह, मूल्य निर्धारण, स्टॉक योजना और मार्केटिंग—सब कुछ एक जगह।
          </p>
          <div className="hero-buttons">
            <Link to="/Chat" className="btn btn-primary btn-lg">💬 सलाह शुरू करें</Link>
            <Link to="/Demo" className="btn btn-outline btn-lg">🎥 डेमो देखें</Link>
          </div>
        </div>
      </section>

      {/* Chatbot Preview */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge">💬 AI चैटबॉट</div>
            <h2>आपका व्यक्तिगत व्यापार कोच</h2>
            <p>सवाल पूछें और तुरंत स्थानीय भाषा में जवाब पाएं</p>
          </div>
          <div className="chat-preview">
            <ChatBubble sender="user" message="मेरे टमाटर का सही मूल्य क्या होगा?" />
            <ChatBubble sender="ai" message="आपके क्षेत्र में मौजूदा दर ₹18/kg है। आप ₹20/kg तक बेच सकते हैं।" />
            <Link to="/Chat" className="btn btn-primary btn-lg">💬 अभी पूछें</Link>
          </div>
        </div>
      </section>

      {/* Advice Modules */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div className="badge">📦 व्यापार सलाह</div>
            <h2>AI से स्मार्ट निर्णय लें</h2>
            <p>हर सलाह आपके व्यवसाय को बेहतर बनाने के लिए डिज़ाइन की गई है</p>
          </div>
          <div className="advice-grid">
            {adviceModules.map((advice, index) => (
              <AdviceCard key={index} {...advice} />
            ))}
          </div>
        </div>
      </section>

      {/* NGO Dashboard Preview */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge">🤝 NGO डैशबोर्ड</div>
            <h2>प्रभाव को ट्रैक करें</h2>
            <p>NGO और SHG के लिए ग्रामीण प्रगति का विश्लेषण</p>
          </div>
          <div className="impact-grid">
            <ImpactCard userName="सीमा बाई" incomeGrowth={3200} adviceUsed={12} />
            <ImpactCard userName="रमेश यादव" incomeGrowth={4500} adviceUsed={18} />
            <ImpactCard userName="अजय मिश्रा" incomeGrowth={0} adviceUsed={0} />
          </div>
        </div>
      </section>

      {/* Offline Banner */}
      <section className="offline-banner">
        <div className="container">
          <p>📶 इंटरनेट नहीं? कोई बात नहीं—GramGPT ऑफलाइन भी काम करता है!</p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div className="badge">🌟 अनुभव</div>
            <h2>ग्रामवासियों की राय</h2>
            <p>देखिए कैसे GramGPT ने उनके व्यापार को बदला</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>क्या आप भी अपने व्यापार को स्मार्ट बनाना चाहते हैं?</h2>
            <p>GramGPT से जुड़ें और AI से पाएं सही सलाह, बिल्कुल मुफ्त</p>
            <div className="cta-buttons">
              <Link to="/Signup" className="btn btn-primary btn-lg">शुरू करें →</Link>
              <Link to="/Contact" className="btn btn-outline btn-lg">संपर्क करें</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h4>सेवाएं</h4>
              <ul>
                <li><Link to="/Advice">व्यापार सलाह</Link></li>
                <li><Link to="/Dashboard">NGO डैशबोर्ड</Link></li>
                <li><Link to="/Offline">ऑफलाइन मोड</Link></li>
              </ul>
            </div>
            <div>
              <h4>संपर्क</h4>
              <ul>
                <li><Link to="/About">हमारे बारे में</Link></li>
                <li><Link to="/Contact">संपर्क करें</Link></li>
              </ul>
            </div>
            <div>
              <h4>नीतियाँ</h4>
              <ul>
                <li><Link to="/Privacy">गोपनीयता नीति</Link></li>
                <li><Link to="/Terms">सेवा शर्तें</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="logo-small">🌾 Gram<span className="accent">GPT</span></div>
            <p>© 2025 GramGPT. सभी अधिकार सुरक्षित।</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
