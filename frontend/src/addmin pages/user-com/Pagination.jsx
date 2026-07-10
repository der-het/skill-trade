import React, { useState, useEffect } from "react";
import "./Pagination.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Pagination({
  currentPage,
  setCurrentPage,
  totalUsers,
  usersPerPage,
}) {
  const totalPages = Math.ceil(totalUsers / usersPerPage);
  const pagesPerGroup = 3;

  const [group, setGroup] = useState(0);

  useEffect(() => {
    setGroup(Math.floor((currentPage - 1) / pagesPerGroup));
  }, [currentPage]);

  const startPage = group * pagesPerGroup + 1;
  const endPage = Math.min(startPage + pagesPerGroup - 1, totalPages);

  const pages = [];

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  const prevGroup = () => {
    if (group > 0) {
      const newGroup = group - 1;
      setGroup(newGroup);
      setCurrentPage(newGroup * pagesPerGroup + 1);
    }
  };

  const nextGroup = () => {
    if (endPage < totalPages) {
      const newGroup = group + 1;
      setGroup(newGroup);
      setCurrentPage(newGroup * pagesPerGroup + 1);
    }
  };

  return (
    <div className="pagination-wrapper">
      <div className="pagination-info">
        Showing{" "}
        <strong>{(currentPage - 1) * usersPerPage + 1}</strong>
        {" - "}
        <strong>
          {Math.min(currentPage * usersPerPage, totalUsers)}
        </strong>
        {" of "}
        <strong>{totalUsers}</strong> users
      </div>

      <div className="pagination">
        <button
          className="page-btn"
          onClick={prevGroup}
          disabled={group === 0}
        >
          <FaChevronLeft />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            className={`page-number ${
              currentPage === page ? "active" : ""
            }`}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>
        ))}

        <button
          className="page-btn"
          onClick={nextGroup}
          disabled={endPage === totalPages}
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}