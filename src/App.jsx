import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import ResumeForm from './components/ResumeForm';
import ResumeTemplate from './components/ResumeTemp';

function App() {
  const [resumeData, setResumeData] = useState(null);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route 
            path="/" 
            element={<ResumeForm setResumeData={setResumeData} />} 
          />
          <Route 
            path="/resume" 
            element={<ResumeTemplate resumeData={resumeData} />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;