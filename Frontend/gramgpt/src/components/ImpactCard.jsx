// src/components/ImpactCard.jsx
import React from 'react';
import './ImpactCard.css';

function ImpactCard({ userName, incomeGrowth, adviceUsed }) {
  return (
    <div className="impact-card">
      <h3 className="impact-name">{userName}</h3>
      <div className="impact-metrics">
        <div className="impact-item">
          <span className="impact-label">📈 आय में वृद्धि:</span>
          <span className="impact-value">₹{incomeGrowth.toLocaleString()}</span>
        </div>
        <div className="impact-item">
          <span className="impact-label">🧠 उपयोग की गई सलाहें:</span>
          <span className="impact-value">{adviceUsed}</span>
        </div>
      </div>
      <button className="btn btn-outline impact-btn">पूरा विवरण देखें</button>
    </div>
  );
}

export default ImpactCard;
