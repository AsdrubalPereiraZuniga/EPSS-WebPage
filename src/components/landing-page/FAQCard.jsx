'use client'
import React, { useState } from 'react';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const FAQCard = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between"
        aria-expanded={isOpen}
      >
        <div className="flex items-center space-x-3">
          <KeyboardArrowDownIcon 
            style={{ 
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 300ms ease',
              color: isOpen ? '#ec4899' : '#076986', // pink-500 : custom blue
              fontSize: '24px'
            }}
          />
          <h3 className="text-lg font-semibold text-[#076986]">{question}</h3>
        </div>
      </button>
      
      <div
        className={`transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-96 mt-2' : 'max-h-0'
        }`}
      >
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-gray-700">{answer}</p>
        </div>
      </div>
    </div>
  );
};

export default FAQCard;