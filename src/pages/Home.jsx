import React from 'react'
import { Link } from 'react-router-dom'
import students from '../data/student'
import { Button, Card, Col, Container, Row } from 'react-bootstrap'
import './Home.css'

function Home() {
    const totalStudents = students.length;
    const totalSE = students.filter((student) => student.major === "SE").length;
    const totalBA = students.filter((student) => student.major === "BA").length;
    const totalMC = students.filter((student) => student.major === "MC").length;

    const stats = [
        { label: "Total Students", value: totalStudents },
        { label: "SE", value: totalSE },
        { label: "BA", value: totalBA },
        { label: "MC", value: totalMC },
    ];

    return (
        <div className="home-page">
            <Container className="pb-4">
                <div className="home-hero">
                    <h1>Student Management System</h1>
                    <p className="text-muted">
                        Manage and explore student information easily.
                    </p>
                </div>

                <Row className="g-3 mb-4">
                    {stats.map((item) => (
                        <Col key={item.label} xs={12} sm={6} md={3}>
                            <Card className="stat-card text-center">
                                <Card.Body>
                                    <div className="stat-label">{item.label}</div>
                                    <p className="stat-value">{item.value}</p>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

                <div className="text-center">
                    <Button as={Link} to="/students" variant="primary">
                        View Student List
                    </Button>
                </div>
            </Container>
        </div>
    )
}

export default Home