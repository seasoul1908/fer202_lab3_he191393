import React from 'react'
import { Pagination as BootstrapPagination } from 'react-bootstrap'

function Pagination({ currentPage, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;

    const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

    return (
        <BootstrapPagination className="justify-content-center mt-4">
            {currentPage > 1 && (
                <BootstrapPagination.Prev onClick={() => onPageChange(currentPage - 1)} />
            )}

            {pages.map((page) => (
                <BootstrapPagination.Item
                    key={page}
                    active={page === currentPage}
                    onClick={() => onPageChange(page)}
                >
                    {page}
                </BootstrapPagination.Item>
            ))}

            {currentPage < totalPages && (
                <BootstrapPagination.Next onClick={() => onPageChange(currentPage + 1)} />
            )}
        </BootstrapPagination>
    )
}

export default Pagination
