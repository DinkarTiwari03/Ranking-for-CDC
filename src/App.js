import React, { useState, useEffect } from 'react';
import './App.css';
import { initializeStudentsData, calculateRanking, getDepartmentRanking, updatePersistedStudentData } from './data/studentsData';
import { studentAPI } from './services/apiService';
import StudentCard from './components/StudentCard';
import Header from './components/Header';
import FilterPanel from './components/FilterPanel';

function App() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [sortBy, setSortBy] = useState('overall');
  const [isAutoSyncing, setIsAutoSyncing] = useState(false);
  const [lastAutoSync, setLastAutoSync] = useState(null);

  useEffect(() => {
    // Initialize students with current problem counts
    const initializeData = async () => {
      const currentStudentsData = await initializeStudentsData();
      setStudents(currentStudentsData);
      setFilteredStudents(currentStudentsData);
    };
    
    initializeData();
  }, []);

  // Auto-sync functionality - runs every 5 minutes
  useEffect(() => {
    const autoSyncInterval = setInterval(async () => {
      console.log('Auto-syncing all students...');
      setIsAutoSyncing(true);
      
      try {
        // Sync all students
        const updatedStudents = await Promise.all(
          students.map(async (student) => {
            try {
              const refreshResult = await studentAPI.mockRefreshStudentData(student.id, student);
              
              if (refreshResult.hasChanges) {
                const updatedStudent = {
                  ...student,
                  problemsSolved: refreshResult.problemsSolved,
                  totalProblems: refreshResult.problemsSolved.hackerrank + 
                                refreshResult.problemsSolved.leetcode + 
                                refreshResult.problemsSolved.geeksforgeeks
                };
                
                // Update persisted data for auto-sync changes too
                updatePersistedStudentData(updatedStudent);
                return updatedStudent;
              }
              return student;
            } catch (error) {
              console.error(`Failed to sync student ${student.name}:`, error);
              return student;
            }
          })
        );
        
        // Update students with new rankings
        const rankedStudents = calculateRanking(updatedStudents);
        setStudents(rankedStudents);
        setLastAutoSync(new Date());
        
        console.log('Auto-sync completed successfully');
      } catch (error) {
        console.error('Auto-sync failed:', error);
      } finally {
        setIsAutoSyncing(false);
      }
    }, 5 * 60 * 1000); // 5 minutes in milliseconds

    // Cleanup interval on component unmount
    return () => clearInterval(autoSyncInterval);
  }, [students]); // Re-run when students change

  useEffect(() => {
    // Filter and sort students based on selected criteria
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

  // Handle individual student updates
  const handleStudentUpdate = (updatedStudent) => {
    // Update the persisted data so it survives page refresh
    updatePersistedStudentData(updatedStudent);
    
    setStudents(prevStudents => {
      const updated = prevStudents.map(student => 
        student.id === updatedStudent.id ? updatedStudent : student
      );
      return calculateRanking(updated);
    });
  };

  // Handle refresh all students
  const handleRefreshAllStudents = async () => {
    // This would trigger a refresh for all students
    // For now, just a placeholder - in real implementation, 
    // this would call the API to refresh all student data
    console.log('Refreshing all students...');
  };

  const departments = ['All', ...new Set(students.map(student => student.department))];

  return (
    <div className="App">
      <Header isAutoSyncing={isAutoSyncing} lastAutoSync={lastAutoSync} />
      <FilterPanel 
        departments={departments}
        selectedDepartment={selectedDepartment}
        setSelectedDepartment={setSelectedDepartment}
        sortBy={sortBy}
        setSortBy={setSortBy}
        onRefreshAll={handleRefreshAllStudents}
      />
      <div className="students-container">
        <div className="students-grid">
          {filteredStudents.map((student) => (
            <StudentCard 
              key={student.id} 
              student={student} 
              onStudentUpdate={handleStudentUpdate}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
