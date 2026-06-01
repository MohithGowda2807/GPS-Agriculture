import React from 'react';
import './LoadingSpinner.css';

export default function LoadingSpinner({ message = 'Loading...', size = 'md' }) {
  return (
    <div className={`loading-spinner-container ${size}`} id="loading-spinner">
      <div className="spinner-ring">
        <div className="spinner-ring-inner" />
      </div>
      <p className="spinner-message">{message}</p>
    </div>
  );
}
