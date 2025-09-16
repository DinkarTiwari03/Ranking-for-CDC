# Student Coding Rankings Dashboard

A modern React.js application that displays student information with their coding platform rankings based on problems solved across HackerRank, LeetCode, and GeeksforGeeks.

## Features

- **Student Rankings**: View students ranked by total problems solved across all platforms
- **Department Filtering**: Filter students by their department
- **Multiple Sorting Options**: Sort by overall ranking, name, department, or platform-specific performance
- **Interactive Profile Links**: Click on platform stats to open student profiles
- **Responsive Design**: Modern, mobile-friendly UI with gradient backgrounds and glass-morphism effects
- **Visual Progress Indicators**: Color-coded progress bars showing contribution from each platform

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── Header.js & Header.css
│   ├── FilterPanel.js & FilterPanel.css
│   └── StudentCard.js & StudentCard.css
├── data/
│   └── studentsData.js
├── App.js & App.css
├── index.js & index.css
└── ...
```

## Data Structure

The application uses mock data with the following structure for each student:

```javascript
{
  id: 1,
  name: "Student Name",
  department: "Department Name",
  profileLinks: {
    hackerrank: "profile_url",
    leetcode: "profile_url", 
    geeksforgeeks: "profile_url"
  },
  problemsSolved: {
    hackerrank: 145,
    leetcode: 89,
    geeksforgeeks: 67
  }
}
```

## Customization

- **Add New Students**: Edit `src/data/studentsData.js`
- **Modify Styling**: Update the respective CSS files
- **Add New Platforms**: Extend the data structure and update components accordingly

## Technologies Used

- React 18
- CSS3 with modern features (backdrop-filter, gradients)
- Responsive Grid Layout
- Glass-morphism Design Pattern
