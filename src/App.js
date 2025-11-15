import React from "react";
import {
  Navbar,
  Nav,
  Container,
  Button,
  Row,
  Col,
  Card,
} from "react-bootstrap";
import "./App.css";
import logo from "./assets/pn-logo.jpg";

function App() {
  // Smooth scrolling helper
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* --- NAVBAR --- */}
      <Navbar expand="lg" bg="light" fixed="top" className="shadow-sm py-3">
        <Container>
          <Navbar.Brand
            onClick={() => scrollToSection("home")}
            style={{ cursor: "pointer", fontWeight: "700" }}
          >
            <img
              src={logo}
              alt="PneuRelief Logo"
              style={{
                height: "60px",
                width: "60px",
                objectFit: "cover",
                borderRadius: "8px",
                marginRight: 10
              }}
            />
            PneuRelief
          </Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto">
              <Nav.Link onClick={() => scrollToSection("home")}>Home</Nav.Link>
              <Nav.Link onClick={() => scrollToSection("about")}>
                About
              </Nav.Link>
              <Nav.Link onClick={() => scrollToSection("tech")}>
                Technology
              </Nav.Link>
              <Nav.Link onClick={() => scrollToSection("contact")}>
                Contact
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* --- HERO SECTION --- */}
      <section id="home" className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="display-4 fw-bold">
                A Pressure-Relief System for Preventing Ulcers
              </h1>
              <p className="lead mt-3">
                Pneurelief is developing an innovative, sensor-integrated
                pressure-relief technology designed to help diabetic patients
                prevent foot ulcers—before they begin.
              </p>
              <Button
                size="lg"
                className="mt-3"
                onClick={() => scrollToSection("about")}
              >
                Learn More
              </Button>
            </Col>

            <Col md={6} className="text-center">
              {/* Replace with your hero image later */}
              <img
                src={logo}
                alt="hero"
                className="img-fluid rounded shadow"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-5 bg-light">
        <Container>
          <h2 className="section-title">About Pneurelief</h2>
          <Row className="mt-4">
            <Col md={6}>
              <p className="lead">
                Diabetic foot ulcers affect millions every year and can lead to
                severe complications. Our project aims to reduce ulcer formation
                through real-time pressure monitoring and automated air-pump
                redistribution.
              </p>
            </Col>

            <Col md={6}>
              <img
                src="https://via.placeholder.com/500x350?text=Medical+Research"
                alt="about"
                className="img-fluid rounded shadow"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* --- TECHNOLOGY SECTION --- */}
      <section id="tech" className="py-5">
        <Container>
          <h2 className="section-title">Our Technology</h2>

          <Row className="mt-4 g-4">
            <Col md={4}>
              <Card className="h-100 shadow-sm tech-card">
                <Card.Img
                  variant="top"
                  src="https://via.placeholder.com/400x250?text=Sensors"
                />
                <Card.Body>
                  <Card.Title>Pressure Sensing</Card.Title>
                  <Card.Text>
                    Embedded sensors detect high-pressure zones in real time,
                    ensuring risks are flagged early.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 shadow-sm tech-card">
                <Card.Img
                  variant="top"
                  src="https://via.placeholder.com/400x250?text=Air+Pump"
                />
                <Card.Body>
                  <Card.Title>Automated Air Pump</Card.Title>
                  <Card.Text>
                    Dynamic air inflation redistributes pressure based on sensor
                    data for optimal relief.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 shadow-sm tech-card">
                <Card.Img
                  variant="top"
                  src="https://via.placeholder.com/400x250?text=Mobile+App"
                />
                <Card.Body>
                  <Card.Title>Mobile App Integration</Card.Title>
                  <Card.Text>
                    User-friendly tracking and alerts for patients, caregivers,
                    and healthcare professionals.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-5 bg-light">
        <Container>
          <h2 className="section-title">Contact Us</h2>
          <p className="text-center mt-3">
            For collaborations or more information, reach out to our research
            team.
          </p>

          <div className="text-center mt-4">
            <Button size="lg" variant="primary">
              Email Us
            </Button>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <footer className="py-4 text-center">
        <p className="mb-0">
          © {new Date().getFullYear()} Pneurelief. All rights reserved.
        </p>
      </footer>
    </>
  );
}

export default App;
