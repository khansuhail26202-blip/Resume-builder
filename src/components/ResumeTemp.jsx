import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ResumeTemplate({ resumeData }) {
  const componentRef = useRef();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 py-10 print:bg-white print:py-0">
  {/* Resume  */}
      <div 
        ref={componentRef} 
        className="max-w-[210mm] min-h-[297mm] mx-auto bg-sky-100 p-12 shadow-xl border border-gray-200 print:shadow-none print:border-none"
      >
        {/* Header Section */}
        <div className="text-center border-b-2 border-gray-800 pb-4 mb-6">
          <h1 className="text-4xl  font-bold text-gray-900 tracking-wide uppercase">{resumeData.name}</h1>
          <div className="text-sm text-gray-900 mt-2 space-x-3">
            <span>{resumeData.email  }📩</span>
            <span>   &</span>
            <span>{resumeData.phone}📞</span>
          </div>
           </div>


        {/* Summary Section */}
        <div className="mb-6">
          <h2 className="text-lg  bg-sky-200 font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
            Summary
          </h2>
          <div className="whitespace-pre-line text-gray-900 leading-relaxed">
            {resumeData.summary}
          </div>
        </div>


        {/* Technical Skills */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 uppercase bg-sky-200 tracking-wider border-b border-gray-300 pb-1 mb-2">
            Technical Skills
          </h2>
          <p className="text-gray-900 leading-relaxed">{resumeData.skills}</p>
        </div>

        

        {/* Projects Section */}
        <div className="mb-6">
          <h2 className="text-lg bg-sky-200 font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
            Projects
          </h2>
          <div className="whitespace-pre-line text-gray-900 leading-relaxed">
            {resumeData.projects}
          </div>
        </div>


        {/* Education Section */}
        <div>
          <h2 className="text-lg  bg-sky-200 font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
            Education
          </h2>
          <div className="whitespace-pre-line text-gray-900 leading-relaxed">
            {resumeData.education}
          </div>
        </div>


        {/* Address Section */}
        <div className="mb-6">
          <h2 className="text-lg bg-sky-200 font-bold text-gray-800 uppercase tracking-wider border-b border-gray-300 pb-1 mb-2">
            Address
          </h2>
          <div className="whitespace-pre-line text-gray-900 leading-relaxed">
            {resumeData.address}
          </div>
        </div>


         {/*signature*/}
         <div className="text-right mt-12" flax justify-end>
        
            <p className="text-gray-900 font-semibold italic">{resumeData.name}</p>
            <p className="text-gray-900 text-sm">Signature</p>
          </div>

  
      </div>
    </div>
  );
}