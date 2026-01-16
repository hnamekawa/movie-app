import React from "react";

interface Props {
  currentPage: number;         // current page number
  totalPages: number;          // total page number
  onChange: (page: number) => void; // change page
}

const Pagination: React.FC<Props> = ({
  currentPage,
  totalPages,
  onChange,
}) => {
  return (
    <div>
      {/* previous button */}
      <button
        disabled={currentPage === 1}
        onClick={() => onChange(currentPage - 1)}
      >
        Prev
      </button>

      {/* display page number*/}
      <span>{currentPage} / {totalPages}</span>

      {/* next button */}
      <button
        disabled={currentPage === totalPages}
        onClick={() => onChange(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
