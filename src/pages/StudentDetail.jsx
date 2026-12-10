import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { Container, Card, Button } from 'react-bootstrap'
import students from '../data/student'
import avatar from '../assets/smile.png'

function StudentDetail() {
    const { id } = useParams();
    const student = students.find((s) => s.id === id);

    if (!student) {
        return (
            <Container className="py-4 text-center">
                <h4>Student not found</h4>
                <Button as={Link} to="/students" variant="primary" className="mt-3">
                    Back to Students
                </Button>
            </Container>
        );
    }

    return (
        <Container className="py-4" style={{ maxWidth: '500px' }}>
            <Card>
                <Card.Body className="text-center">
                    <img
                        src={avatar}
                        alt={student.name}
                        width={96}
                        height={96}
                        className="mb-3"
                        style={{ objectFit: 'contain' }}
                    />
                    <div className="text-muted small">{student.id}</div>
                    <h4 className="fw-bold mt-1">{student.name}</h4>
                    <div className="mt-2">
                        <div>Major: <strong>{student.major}</strong></div>
                        <div>GPA: <strong>{student.gpa.toFixed(2)}</strong></div>
                    </div>
                    <Button as={Link} to="/students" variant="outline-primary" className="mt-4">
                        Back to Students
                    </Button>
                </Card.Body>
            </Card>
        </Container>
    );
}

export default StudentDetail
