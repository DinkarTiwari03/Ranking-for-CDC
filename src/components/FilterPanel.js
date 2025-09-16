import React from 'react';
import './FilterPanel.css';

const FilterPanel = ({ 
  departments, 
  selectedDepartment, 
  setSelectedDepartment, 
  sortBy, 
  setSortBy,
  onRefreshAll 
}) => {
  return (
    <div className="filter-panel">
      <div className="filter-section">
        <label htmlFor="department-filter">Filter by Department:</label>
        <select 
          id="department-filter"
          value={selectedDepartment} 
          onChange={(e) => setSelectedDepartment(e.target.value)}
          className="filter-select"
        >
          {departments.map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label htmlFor="sort-filter">Sort by:</label>
        <select 
          id="sort-filter"
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          className="filter-select"
        >
          <option value="overall">Overall Ranking</option>
          <option value="name">Name</option>
          <option value="department">Department</option>
          <option value="hackerrank">HackerRank Problems</option>
          <option value="leetcode">LeetCode Problems</option>
          <option value="geeksforgeeks">GeeksforGeeks Problems</option>
        </select>
      </div>

      {onRefreshAll && (
        <div className="filter-section">
          <button className="refresh-all-button" onClick={onRefreshAll}>
            <span className="refresh-icon">🔄</span>
            Sync All Students
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;
