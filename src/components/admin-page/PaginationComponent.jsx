'use client';
import React from 'react';

const PaginationComponent = ({ totalPages, currentPage, onPageChange }) => {
  return (
    <div className="flex justify-center items-center mt-4">
      <button
        onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
        className="p-2"
      >
        {"<"}
      </button>
      {[...Array(totalPages).keys()].map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page + 1)}
          className={`p-2 mx-1 ${
            currentPage === page + 1
              ? "bg-[#0193bd] text-white font-bold"
              : "bg-white text-gray-700"
          } rounded-full`}
        >
          {page + 1}
        </button>
      ))}
      <button
        onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
        className="p-2"
      >
        {">"}
      </button>
    </div>
  );
};

export default PaginationComponent;
