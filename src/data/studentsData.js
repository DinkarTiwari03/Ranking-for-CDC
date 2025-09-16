// Mock database for student information and coding platform data
export const studentsData = [
  {
    id: 1,
    name: "Alice Johnson",
    department: "Computer Science",
    profileLinks: {
      hackerrank: "https://www.hackerrank.com/alice_johnson",
      leetcode: "https://leetcode.com/alice_johnson/",
      geeksforgeeks: "https://auth.geeksforgeeks.org/user/alice_johnson"
    },
    problemsSolved: {
      hackerrank: 145,
      leetcode: 89,
      geeksforgeeks: 67
    },
    totalProblems: 301,
    overallRank: 1
  },
  {
    id: 2,
    name: "Bob Smith",
    department: "Information Technology",
    profileLinks: {
      hackerrank: "https://www.hackerrank.com/bob_smith",
      leetcode: "https://leetcode.com/bob_smith/",
      geeksforgeeks: "https://auth.geeksforgeeks.org/user/bob_smith"
    },
    problemsSolved: {
      hackerrank: 120,
      leetcode: 75,
      geeksforgeeks: 55
    },
    totalProblems: 250,
    overallRank: 2
  },
  {
    id: 3,
    name: "Carol Davis",
    department: "Computer Science",
    profileLinks: {
      hackerrank: "https://www.hackerrank.com/carol_davis",
      leetcode: "https://leetcode.com/carol_davis/",
      geeksforgeeks: "https://auth.geeksforgeeks.org/user/carol_davis"
    },
    problemsSolved: {
      hackerrank: 98,
      leetcode: 102,
      geeksforgeeks: 43
    },
    totalProblems: 243,
    overallRank: 3
  },
  {
    id: 4,
    name: "David Wilson",
    department: "Electronics Engineering",
    profileLinks: {
      hackerrank: "https://www.hackerrank.com/david_wilson",
      leetcode: "https://leetcode.com/david_wilson/",
      geeksforgeeks: "https://auth.geeksforgeeks.org/user/david_wilson"
    },
    problemsSolved: {
      hackerrank: 87,
      leetcode: 65,
      geeksforgeeks: 78
    },
    totalProblems: 230,
    overallRank: 4
  },
  {
    id: 5,
    name: "Emma Brown",
    department: "Information Technology",
    profileLinks: {
      hackerrank: "https://www.hackerrank.com/emma_brown",
      leetcode: "https://leetcode.com/emma_brown/",
      geeksforgeeks: "https://auth.geeksforgeeks.org/user/emma_brown"
    },
    problemsSolved: {
      hackerrank: 76,
      leetcode: 58,
      geeksforgeeks: 89
    },
    totalProblems: 223,
    overallRank: 5
  },
  {
    id: 6,
    name: "Frank Miller",
    department: "Computer Science",
    profileLinks: {
      hackerrank: "https://www.hackerrank.com/frank_miller",
      leetcode: "https://leetcode.com/frank_miller/",
      geeksforgeeks: "https://auth.geeksforgeeks.org/user/frank_miller"
    },
    problemsSolved: {
      hackerrank: 65,
      leetcode: 72,
      geeksforgeeks: 45
    },
    totalProblems: 182,
    overallRank: 6
  },
  {
    id: 7,
    name: "Dinkar Tiwari",
    department: "Computer Science Engineering",
    profileLinks: {
      hackerrank: "https://www.hackerrank.com/dinkar_tiwari",
      leetcode: "https://leetcode.com/u/Dinkar_Tiwari/",
      geeksforgeeks: "https://auth.geeksforgeeks.org/user/dinkar_tiwari"
    },
    problemsSolved: {
      hackerrank: 0,
      leetcode: 27, // Updated to current count
      geeksforgeeks: 0
    },
    totalProblems: 27,
    overallRank: 7
  }
];

// Store for persisted student data
let persistedStudentData = [...studentsData];

// Function to update persisted data
export const updatePersistedStudentData = (updatedStudent) => {
  const index = persistedStudentData.findIndex(s => s.id === updatedStudent.id);
  if (index !== -1) {
    persistedStudentData[index] = {
      ...persistedStudentData[index],
      problemsSolved: updatedStudent.problemsSolved,
      totalProblems: updatedStudent.totalProblems
    };
  }
};

// Function to get current persisted data
export const getPersistedStudentData = () => {
  return [...persistedStudentData];
};

// Function to fetch current problem counts from profiles
export const fetchCurrentProblemCounts = async (student) => {
  try {
    // Get the persisted data for this student
    const persistedStudent = persistedStudentData.find(s => s.id === student.id);
    
    if (persistedStudent) {
      return persistedStudent;
    }
    
    // Fallback to original data
    return student;
  } catch (error) {
    console.error('Error fetching current counts:', error);
    return student;
  }
};

// Function to initialize students with current data
export const initializeStudentsData = async () => {
  const updatedStudents = await Promise.all(
    studentsData.map(student => fetchCurrentProblemCounts(student))
  );
  
  return calculateRanking(updatedStudents);
};

// Function to calculate overall ranking based on total problems solved
export const calculateRanking = (students) => {
  return students
    .map(student => ({
      ...student,
      totalProblems: student.problemsSolved.hackerrank + 
                    student.problemsSolved.leetcode + 
                    student.problemsSolved.geeksforgeeks
    }))
    .sort((a, b) => b.totalProblems - a.totalProblems)
    .map((student, index) => ({
      ...student,
      overallRank: index + 1
    }));
};

// Function to get department-wise rankings
export const getDepartmentRanking = (students, department) => {
  const departmentStudents = students.filter(student => student.department === department);
  return calculateRanking(departmentStudents);
};
