import React from 'react'

interface PaginacionProps {
  page: number;
  pageSize: number;
  jobsLength: number;
  handlePrevious: () => void;
  handleNext: () => void;
}

const Paginacion = ({page, pageSize, jobsLength, handleNext, handlePrevious}:PaginacionProps) => {
 const isFirstPage = page === 1;
  const isLastPage = jobsLength < pageSize;

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mt-10 gap-4 w-full max-w-full">
      <button
        onClick={handlePrevious}
        disabled={isFirstPage}
        className={`px-4 py-2 rounded-md border font-medium w-full sm:w-auto transition-colors duration-200
          ${
            isFirstPage
              ? "bg-gray-700 border-gray-500 cursor-not-allowed"
              : "bg-orange-400 border-orange-400 hover:bg-orange-200 text-black"
          }`}
      >
        ← Anterior
      </button>

      <span className="text-gray-100 text-sm font-semibold">
        Página {page}
      </span>

      <button
        onClick={handleNext}
        disabled={isLastPage}
        className={`px-4 py-2 rounded-md border font-medium w-full sm:w-auto transition-colors duration-200
          ${
            isLastPage
              ? "bg-gray-700 border-gray-500 cursor-not-allowed"
              : "bg-orange-400 border-orange-400 hover:bg-orange-200 text-black"
          }`}
      >
        Siguiente →
      </button>
    </div>
  );
};

export default Paginacion
