import React from 'react';
import './LoadingSpinner.css';

function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="spinner-container">
      <div className="spinner">
        <div className="spinner-ring" />
        <div className="spinner-ring spinner-ring--inner" />
      </div>
      <p className="spinner-message">{message}</p>
    </div>
  );
}

export default LoadingSpinner;
