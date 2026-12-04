import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Form from "react-bootstrap/Form";
import { BellFill, PersonFill } from "react-bootstrap-icons";
import "./netflix-layout.css";

import { useState } from "react";

function Header({ onSearch, onHome }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // evita il ricaricamento della pagina
    onSearch(text.trim());
  }

  function handleHome(e) {
    e.preventDefault();
    setText("");
    onHome();
  }
  return (
    <Navbar variant="dark" expand="lg" className="nf-header px-4">
      <Navbar.Brand href="#" onClick={handleHome} className="nf-logo">
        NETFLIX
      </Navbar.Brand>

      <Navbar.Toggle aria-controls="nf-navbar" />
      <Navbar.Collapse id="nf-navbar">
        <Nav className="me-auto">
          <Nav.Link href="#" onClick={handleHome}>
            Home
          </Nav.Link>
          <Nav.Link href="#" className="active">
            TV Shows
          </Nav.Link>
          <Nav.Link href="#">Movies</Nav.Link>
          <Nav.Link href="#">Recently Added</Nav.Link>
          <Nav.Link href="#">My List</Nav.Link>
        </Nav>

        <div className="d-flex align-items-center gap-3">
          <Form onSubmit={handleSubmit}>
            <Form.Control
              type="search"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Cerca e premi Invio"
            />
          </Form>
          <a href="#" className="nf-header-link">
            KIDS
          </a>
          <a href="#" className="nf-header-link">
            <BellFill size={18} />
          </a>
          <a href="#" className="nf-header-link">
            <PersonFill size={22} />
          </a>
        </div>
      </Navbar.Collapse>
    </Navbar>
  );
}

export default Header;
