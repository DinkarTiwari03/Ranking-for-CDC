import React, { useState } from 'react';
import './StudentCard.css';
import { studentAPI } from '../services/apiService';
import LoadingSpinner from './LoadingSpinner';

const StudentCard = ({ student, onStudentUpdate }) => {
  const { name, department, problemsSolved, totalProblems, overallRank, profileLinks } = student;
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [syncMessage, setSyncMessage] = useState('');

  const getRankBadgeColor = (rank) => {
    if (rank === 1) return 'gold';
    if (rank === 2) return 'silver';
    if (rank === 3) return 'bronze';
    return 'default';
  };

  const openProfile = (platform) => {
    window.open(profileLinks[platform], '_blank');
  };

  const handleRefreshData = async () => {
    try {
      setIsRefreshing(true);
      
      // Using mock function for demonstration - replace with real API call
      const refreshResult = await studentAPI.mockRefreshStudentData(student.id, student);
      
      // Only update if there are actual changes
      if (refreshResult.hasChanges) {
        const updatedStudent = {
          ...student,
          problemsSolved: refreshResult.problemsSolved,
          totalProblems: refreshResult.problemsSolved.hackerrank + 
                        refreshResult.problemsSolved.leetcode + 
                        refreshResult.problemsSolved.geeksforgeeks
        };
        
        // Notify parent component of the update
        if (onStudentUpdate) {
          onStudentUpdate(updatedStudent);
        }
      }
      
      setLastUpdated(new Date());
      setSyncMessage(refreshResult.message || '');
      
    } catch (error) {
      console.error('Failed to refresh student data:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <div className="student-card">
      <div className="card-header">
        <div className="rank-badge-container">
          <div className={`rank-badge ${getRankBadgeColor(overallRank)}`}>
            #{overallRank}
          </div>
        </div>
        <div className="student-info">
          <h3 className="student-name">{name}</h3>
          <p className="student-department">{department}</p>
        </div>
      </div>

      <div className="problems-summary">
        <div className="total-problems">
          <span className="total-count">{totalProblems}</span>
          <span className="total-label">Total Problems Solved</span>
        </div>
      </div>

      <div className="platform-stats">
        <div className="platform-item" onClick={() => openProfile('hackerrank')}>
          <div className="platform-header">
            <img src="/icons/hackerrank.png" alt="HackerRank" className="platform-icon" />
            <span className="platform-name">HackerRank</span>
          </div>
          <span className="problem-count">{problemsSolved.hackerrank}</span>
        </div>

        <div className="platform-item" onClick={() => openProfile('leetcode')}>
          <div className="platform-header">
            <img src="/icons/leetcode.png" alt="LeetCode" className="platform-icon" />
            <span className="platform-name">LeetCode</span>
          </div>
          <span className="problem-count">{problemsSolved.leetcode}</span>
        </div>

        <div className="platform-item" onClick={() => openProfile('geeksforgeeks')}>
          <div className="platform-header">
            <img src="/icons/geeksforgeeks.png" alt="GeeksforGeeks" className="platform-icon" />
            <span className="platform-name">GeeksforGeeks</span>
          </div>
          <span className="problem-count">{problemsSolved.geeksforgeeks}</span>
        </div>
      </div>

      <div className="progress-bar">
        <div className="progress-segments">
          <div 
            className="progress-segment hackerrank" 
            style={{ width: `${(problemsSolved.hackerrank / totalProblems) * 100}%` }}
          ></div>
          <div 
            className="progress-segment leetcode" 
            style={{ width: `${(problemsSolved.leetcode / totalProblems) * 100}%` }}
          ></div>
          <div 
            className="progress-segment geeksforgeeks" 
            style={{ width: `${(problemsSolved.geeksforgeeks / totalProblems) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="card-actions">
        <button 
          className="sync-button" 
          onClick={handleRefreshData}
          disabled={isRefreshing}
        >
          {isRefreshing ? (
            <LoadingSpinner size="small" message="" />
          ) : (
            <>
              <span className="sync-icon">🔄</span>
              Sync Data
            </>
          )}
        </button>
        <div className="sync-info">
          {lastUpdated && (
            <span className="last-updated">
              Updated: {lastUpdated.toLocaleTimeString()}
            </span>
          )}
          {syncMessage && (
            <span className={`sync-message ${syncMessage.includes('Found') ? 'success' : 'info'}`}>
              {syncMessage}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
