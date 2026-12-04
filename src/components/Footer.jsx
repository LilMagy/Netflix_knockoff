import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import { Facebook, Instagram, Twitter, Youtube } from "react-bootstrap-icons";
import "./netflix-layout.css";

const links = [
  "Audio and Subtitles",
  "Audio Description",
  "Help Center",
  "Gift Cards",
  "Media Center",
  "Investor Relations",
  "Jobs",
  "Terms of Use",
  "Privacy",
  "Legal Notices",
  "Cookie Preferences",
  "Corporate Information",
  "Contact us",
];

function Footer() {
  return (
    <footer className="nf-footer">
      <Container className="nf-footer-inner">
        <div className="nf-socials d-flex gap-3 mb-3">
          <a href="#">
            <Facebook size={22} />
          </a>
          <a href="#">
            <Instagram size={22} />
          </a>
          <a href="#">
            <Twitter size={22} />
          </a>
          <a href="#">
            <Youtube size={22} />
          </a>
        </div>

        <Row xs={2} md={4} className="g-2">
          {links.map((label) => (
            <Col key={label}>
              <a href="#" className="nf-footer-link">
                {label}
              </a>
            </Col>
          ))}
        </Row>

        <Button variant="outline-secondary" size="sm" className="nf-service-code mt-4">
          Service Code
        </Button>

        <p className="nf-copyright mt-3">&copy; 1997-2026 Netflix, Inc.</p>
      </Container>
    </footer>
  );
}

export default Footer;
