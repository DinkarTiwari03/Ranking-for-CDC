import React, { useState, useEffect } from 'react';
import './App.css';
import { studentAPI } from './services/apiService';
import { calculateRanking, getDepartmentRanking } from './data/studentsData';
import StudentCard from './components/StudentCard';
import Header from './components/Header';
import FilterPanel from './components/FilterPanel';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [sortBy, setSortBy] = useState('overall');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch students data from database
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const studentsData = await studentAPI.getAllStudents();
        
        // Calculate rankings
        const rankedStudents = calculateRanking(studentsData);
        setStudents(rankedStudents);
        setFilteredStudents(rankedStudents);
      } catch (err) {
        setError('Failed to load student data. Please try again later.');
        console.error('Error fetching students:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  // Filter and sort students
  useEffect(() => {
    let filtered = students;

    // Filter by department
    if (selectedDepartment !== 'All') {
      filtered = getDepartmentRanking(students, selectedDepartment);
    }

    // Sort by different criteria
    switch (sortBy) {
      case 'name':
        filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'department':
        filtered = [...filtered].sort((a, b) => a.department.localeCompare(b.department));
        break;
      case 'hackerrank':
        filtered = [...filtered].sort((a, b) => b.problemsSolved.hackerrank - a.problemsSolved.hackerrank);
        break;
      case 'leetcode':
        filtered = [...filtered].sort((a, b) => b.problemsSolved.leetcode - a.problemsSolved.leetcode);
        break;
      case 'geeksforgeeks':
        filtered = [...filtered].sort((a, b) => b.problemsSolved.geeksforgeeks - a.problemsSolved.geeksforgeeks);
        break;
      default:
        filtered = [...filtered].sort((a, b) => a.overallRank - b.overallRank);
    }

    setFilteredStudents(filtered);
  }, [students, selectedDepartment, sortBy]);

  // Refresh data function
  const handleRefreshData = async () => {
    try {
      setLoading(true);
      const studentsData = await studentAPI.getAllStudents();
      const rankedStudents = calculateRanking(studentsData);
      setStudents(rankedStudents);
    } catch (err) {
      setError('Failed to refresh data.');
    } finally {
      setLoading(false);
    }
  };

  const departments = ['All', ...new Set(students.map(student => student.department))];

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={handleRefreshData} />;
  }

  return (
    <div className="App">
      <Header />
      <FilterPanel 
        departments={departments}
        selectedDepartment={selectedDepartment}
        setSelectedDepartment={setSelectedDepartment}
        sortBy={sortBy}
        setSortBy={setSortBy}
        onRefresh={handleRefreshData}
      />
      <div className="students-container">
        <div className="students-grid">
          {filteredStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
