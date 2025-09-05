import React from 'react';
import { Chrome } from '../mocks/lucide-react';
import './LoginPage.css';

const LoginPage = ({ onGoogleLogin }) => {
  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>📚 Timetable Organizer</h1>
          <p>Your academic calendar, simplified</p>
        </div>
        
        <div className="login-content">
          <div className="features">
            <h2>Features</h2>
            <ul>
              <li>🔗 Sync with Google Calendar</li>
              <li>📅 Daily, Weekly & Monthly Views</li>
              <li>🎨 Color-coded Class Types</li>
              <li>🔔 Smart Reminders</li>
              <li>📱 Mobile Responsive</li>
            </ul>
          </div>
          
          <div className="login-section">
            <button 
              className="google-login-btn"
              onClick={onGoogleLogin}
            >
              <Chrome size={20} />
              Sign in with Google
            </button>
            <p className="login-note">
              Connect your Google Calendar to get started
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
