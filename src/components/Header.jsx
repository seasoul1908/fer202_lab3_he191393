import React from 'react';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Header({ favourites = 0 }) {
    return (
        <Navbar bg="dark" variant="dark" expand="lg" sticky='top'>
            <Container>
                <Navbar.Brand as={Link} to="/" className="text-decoration-none">
                    Student Management System
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/" className="text-decoration-none">
                            Home
                        </Nav.Link>
                        <Nav.Link as={Link} to="/students" className="text-decoration-none">
                            Students
                        </Nav.Link>
                    </Nav>
                    <Nav>
                        <Nav.Link href="#mytickets" className="text-decoration-none">
                            <Badge bg="warning" text="dark">
                                Favorites:{' '}
                                {favourites}
                            </Badge>
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Header;
