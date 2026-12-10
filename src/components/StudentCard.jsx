import React from 'react'
import { Link } from 'react-router-dom'
import { Card, Badge, Button } from 'react-bootstrap'
import avatar from '../assets/smile.png'

function StudentCard({ id, name, major, gpa }) {
    return (
        <Card className="h-100 shadow-sm">
            <Card.Body className="d-flex flex-column gap-3">
                <div className="d-flex align-items-center gap-3">
                    <img
                        src={avatar}
                        alt={name}
                        style={{
                            width: '64px',
                            height: '64px',
                            objectFit: 'contain',
                            flexShrink: 0,
                            backgroundColor: '#f8f9fa',
                            borderRadius: '8px',
                            padding: '4px'
                        }}
                    />
                    <div className="flex-grow-1 min-w-0">
                        <div className="text-muted" style={{ fontSize: '13px' }}>
                            {id}
                        </div>
                        <div className="fw-semibold text-truncate" style={{ fontSize: '15px' }}>
                            {name}
                        </div>
                        <div className="d-flex align-items-center justify-content-between mt-1">
                            <Badge bg="primary">{major}</Badge>
                            <span className="fw-semibold" style={{ fontSize: '14px' }}>
                                GPA: {gpa.toFixed(2)}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="d-flex gap-2 mt-auto">
                    <Button
                        as={Link}
                        to={`/students/${id}`}
                        variant="outline-primary"
                        size="sm"
                        className="flex-grow-1"
                    >
                        Details
                    </Button>
                    <Button variant="outline-warning" size="sm" className="flex-grow-1">
                        Favorite
                    </Button>
                </div>
            </Card.Body>
        </Card>
    )
}

export default StudentCard