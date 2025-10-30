// src/components/TestimonialCard.jsx
import React from 'react';
import './TestimonialCard.css';

function TestimonialCard({ testimonial }) {
  const initials = testimonial.name
    .split(' ')
    .map(n => n[0])
    .join('');

  return (
    <div className="testimonial-card">
      <div className="rating">{'⭐'.repeat(testimonial.rating)}</div>
      <p className="testimonial-text">"{testimonial.text}"</p>
      <div className="testimonial-author">
        <div className="avatar">{initials}</div>
        <div className="author-details">
          <div className="author-name">{testimonial.name}</div>
          <div className="author-role">{testimonial.role} • {testimonial.village}</div>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
