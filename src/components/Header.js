import React from 'react';
import './Header.css';

const Header = ({ isAutoSyncing, lastAutoSync }) => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">Student Coding Rankings</h1>
        <p className="header-subtitle">Track student performance across HackerRank, LeetCode, and GeeksforGeeks</p>
        <div className="auto-sync-status">
          {isAutoSyncing && (
            <span className="sync-indicator syncing">
              🔄 Auto-syncing all students...
            </span>
          )}
          {lastAutoSync && !isAutoSyncing && (
            <span className="sync-indicator">
              ✅ Last auto-sync: {lastAutoSync.toLocaleTimeString()}
            </span>
          )}
          <span className="sync-schedule">
            📅 Auto-sync runs every 5 minutes
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
