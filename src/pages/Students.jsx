import React, { useState, useMemo } from 'react'
import students from '../data/student'
import StudentCard from '../components/StudentCard'
import Pagination from '../components/Pagination'
import { Container, Row, Col, Form } from 'react-bootstrap'

const ITEMS_PER_PAGE = 5;

function Students() {
    // search by name
    const [searchTerm, setSearchTerm] = useState("");
    // filter by major
    const [selectedMajor, setSelectedMajor] = useState("ALL");
    // sort by gpa
    const [sortOrder, setSortOrder] = useState("none");
    const [currentPage, setCurrentPage] = useState(1);

    const majors = useMemo(() => {
        return ["ALL", ...new Set(students.map((s) => s.major))];
    }, []);

    const filteredStudents = useMemo(() => {
        const keyword = searchTerm.trim().toLowerCase();

        const filtered = students.filter((student) => {
            const matchesName = student.name.toLowerCase().includes(keyword);
            const matchesMajor = selectedMajor === "ALL" || student.major === selectedMajor;
            return matchesName && matchesMajor;
        });

        if (sortOrder === "asc") {
            return [...filtered].sort((a, b) => a.gpa - b.gpa);
        }
        if (sortOrder === "desc") {
            return [...filtered].sort((a, b) => b.gpa - a.gpa);
        }
        return filtered;
    }, [searchTerm, selectedMajor, sortOrder]);

    const totalPages = Math.ceil(filteredStudents.length / ITEMS_PER_PAGE);
    const paginatedStudents = filteredStudents.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    return (
        <Container className="py-4">
            <Row className="g-3 mb-4">
                <Col md={5}>
                    <Form.Control
                        type="text"
                        placeholder="Search by name..."
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </Col>
                <Col md={4}>
                    <Form.Select
                        value={selectedMajor}
                        onChange={(e) => {
                            setSelectedMajor(e.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        {majors.map((major) => (
                            <option key={major} value={major}>
                                {major === "ALL" ? "All Majors" : major}
                            </option>
                        ))}
                    </Form.Select>
                </Col>
                <Col md={3}>
                    <Form.Select
                        value={sortOrder}
                        onChange={(e) => {
                            setSortOrder(e.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="none">Sort by GPA: Default</option>
                        <option value="asc">GPA: Low to High</option>
                        <option value="desc">GPA: High to Low</option>
                    </Form.Select>
                </Col>
            </Row>

            <Row xs={1} sm={2} md={3} lg={5} className="g-4">
                {paginatedStudents.map((student) => (
                    <Col key={student.id}>
                        <StudentCard
                            id={student.id}
                            name={student.name}
                            major={student.major}
                            gpa={student.gpa}
                        />
                    </Col>
                ))}
            </Row>

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
        </Container>
    )
}

export default Students