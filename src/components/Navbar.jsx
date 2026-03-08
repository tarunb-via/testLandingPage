import { Link } from 'react-router-dom'
import { Navbar as BSNavbar, Container, Nav } from 'react-bootstrap'

function Navbar() {
  return (
    <BSNavbar bg="dark" variant="dark" expand="md" className="shadow-sm">
      <Container>
        <BSNavbar.Brand as={Link} to="/" className="fw-bold">
          <span className="text-warning">E</span>arth &amp; <span className="text-warning">C</span>lay
        </BSNavbar.Brand>
        <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  )
}

export default Navbar