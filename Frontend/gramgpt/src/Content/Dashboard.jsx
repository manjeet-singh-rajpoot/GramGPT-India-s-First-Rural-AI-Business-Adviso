// src/pages/Dashboard.jsx
import React, { useState } from 'react';
import './Dashboard.css';
import ImpactCard from '../components/ImpactCard';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [selectedUser, setSelectedUser] = useState(null);

  const users = [
    {
      name: 'सीमा बाई',
      village: 'छतरपुर',
      incomeGrowth: 3200,
      adviceUsed: 12,
      lastAdvice: 'स्टॉक योजना',
      joined: '2024-11-15',
      ngo: 'Women SHG Trust'
    },
    {
      name: 'रमेश यादव',
      village: 'बिलगांव',
      incomeGrowth: 4500,
      adviceUsed: 18,
      lastAdvice: 'मूल्य निर्धारण',
      joined: '2024-09-10',
      ngo: 'AgriConnect Foundation'
    },
    {
      name: 'अजय मिश्रा',
      village: 'दमोह',
      incomeGrowth: 0,
      adviceUsed: 0,
      lastAdvice: '—',
      joined: '2025-01-05',
      ngo: 'Rural Upliftment NGO'
    }
  ];

  return (
    <div className="dashboard-page">
      <section className="dashboard-hero">
        <div className="container">
          <div className="badge">📊 NGO डैशबोर्ड</div>
          <h1 className="dashboard-title">ग्रामGPT प्रभाव विश्लेषण</h1>
          <p className="dashboard-subtitle">
            ग्राम आधारित यूज़र्स की प्रगति, सलाह उपयोग और आय वृद्धि को ट्रैक करें
          </p>
          <div className="dashboard-buttons">
            <Link to="/Advice" className="btn btn-outline">व्यापार सलाह देखें</Link>
            <Link to="/Signup" className="btn btn-primary">नया यूज़र जोड़ें</Link>
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="container">
          <div className="section-header">
            <h2>यूज़र प्रगति कार्ड</h2>
            <p>नीचे दिए गए कार्ड्स से किसी यूज़र को चुनें और विस्तृत जानकारी देखें</p>
          </div>
          <div className="impact-grid">
            {users.map((user, index) => (
              <div key={index} onClick={() => setSelectedUser(user)}>
                <ImpactCard
                  userName={user.name}
                  incomeGrowth={user.incomeGrowth}
                  adviceUsed={user.adviceUsed}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedUser && (
        <section className="user-details">
          <div className="container">
            <div className="section-header">
              <h2>{selectedUser.name} ({selectedUser.village})</h2>
              <p>NGO: {selectedUser.ngo}</p>
            </div>
            <ul className="user-metrics">
              <li>📅 जुड़ने की तारीख: {selectedUser.joined}</li>
              <li>📈 कुल आय वृद्धि: ₹{selectedUser.incomeGrowth.toLocaleString()}</li>
              <li>🧠 उपयोग की गई सलाहें: {selectedUser.adviceUsed}</li>
              <li>🗣️ अंतिम सलाह: {selectedUser.lastAdvice}</li>
            </ul>
            <div className="dashboard-actions">
              <button className="btn btn-outline">PDF रिपोर्ट डाउनलोड करें</button>
              <button className="btn btn-primary">AI से सुझाव प्राप्त करें</button>
            </div>
          </div>
        </section>
      )}

      <section className="dashboard-summary">
        <div className="container">
          <div className="summary-box">
            <h2>कुल NGO Impact</h2>
            <div className="summary-metrics">
              <div className="metric">
                <span className="metric-label">👥 कुल यूज़र्स</span>
                <span className="metric-value">3</span>
              </div>
              <div className="metric">
                <span className="metric-label">📈 कुल आय वृद्धि</span>
                <span className="metric-value">₹7,700</span>
              </div>
              <div className="metric">
                <span className="metric-label">🧠 कुल सलाह उपयोग</span>
                <span className="metric-value">30</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="dashboard-footer">
        <div className="container">
          <p>© 2025 GramGPT • ग्राम आधारित AI डैशबोर्ड</p>
        </div>
      </footer>
    </div>
  );
}

export default Dashboard;
