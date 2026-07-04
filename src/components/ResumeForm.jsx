import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ResumeForm({ setResumeData }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '',
    skills: '', summary: '', projects: '', education: '', address: ''
  });

 const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setResumeData(formData); 
    navigate('/resume');     
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-2xl font-bold text-gray-800 text-center mb-8">Create Your Professional Resume</h1>
      
      <form onSubmit={handleSubmit} className="bg-indigo-50 p-8 rounded-xl shadow-md space-y-6">
        
        {/* 1. Personal Information */} 
        <div >
          <h2 className="text-xl font-semibold text-indigo-600 mb-4">Personal Information 🧑‍🎓</h2>
          <div className="grid grid-cols-3 gap-4">
            <input type="text" name="name" placeholder="Full Name Suhail khan" onChange={handleChange} className="p-3  border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
            <input type="email" name="email" placeholder="Email Address 📩" onChange={handleChange} className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
            <input type="tal" name="phone" placeholder="Phone Number 📞" onChange={handleChange} className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
          </div>
         
        </div>
              <hr className='border-t-2 border-indigo-600'/>
        {/* 2.Summary  */}
        <div>
          <h2 className="text-xl font-semibold text-indigo-600 mb-2">Summary 😎</h2>
          <p className="text-xs text-gray-800 mb-3"> Describe your professional background.</p>
          <textarea name="summary" rows="3" placeholder="Briefly describe your professional background and key achievements." onChange={handleChange} className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500" required></textarea>
        </div>

        {/* 3. Technical Skills */}
        <div>
          <h2 className="text-xl font-semibold text-indigo-600 mb-2">Technical Skills 💻📚</h2>
          <p className="text-xs text-gray-800 mb-3">Example: React, Node.js, MongoDB, Tailwind CSS, Python, Flask</p>
          <textarea name="skills" rows="3" placeholder="React, Node.js, MongoDB, Tailwind CSS, Python, Flask" onChange={handleChange} className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500" required></textarea>
        </div>

        {/* 4. Projects */}
        <div >
          <h2 className="text-xl font-semibold text-indigo-600 mb-2">Projects 🚀📚</h2>
          <p className="text-xs text-gray-800 mb-3"> Your top projects, tech stack used.</p>
          <textarea name="projects" rows="3" placeholder="Resume Builder App (MERN Stack)&#10;• My-animation-Portfolio using React and Tailwind CSS..." onChange={handleChange} className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500" required></textarea>
        </div>

        {/* 5. Education */}
        <div>
          <h2 className="text-xl font-semibold text-indigo-600 mb-2">Education 📚🎓</h2>
          <p className="text-xs text-gray-800 mb-3">College/university, year, and scores.</p>
          <textarea name="education" rows="3" placeholder="Bachelor of Computer Applications (BCA)&#10;IIMT Aligarh (Graduated: 2026)&#10;Result: First Division" onChange={handleChange} className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500" required></textarea>
        </div>
        
         {/* 6.Address */}
        <div className="border-b pb-4">
          <h2 className="text-xl font-semibold text-indigo-600 mb-2">Address 📍📍</h2>
          <p className="text-xs text-gray-800 mb-3">Your full address.</p>
          <textarea name="address" rows="4" placeholder="Street no. 2&#10; Dhorra Mafi, Aligarh (202002)&#10; Utter Predesh" onChange={handleChange} className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500" required></textarea>
        </div>


        {/* Submit Button */}
        <button type="submit" className="w-full bg-indigo-600 hover:bg-red-800 text-white font-bold py-3 px-6 rounded-lg transition duration-200 shadow-lg text-lg">
          Generate Professional Resume ✨
        </button>
      </form>
    </div>
  );
}