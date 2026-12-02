import { Badge, Button, Card, Col, Container, Navbar, Row } from "react-bootstrap";
import "./App.css";
import Description from "./components/Description";
import Image from "./components/Image";
import Name from "./components/Name";
import Price from "./components/Price";

// Change this to "" to see the "Hello, there!" message.
const firstName = "Sarah";
const hasFirstName = firstName.trim().length > 0;

function App() {
  return (
    <div className="app">
      <Navbar bg="white" className="border-bottom">
        <Container>
          <Navbar.Brand className="fw-bold mb-0">Aurora Store</Navbar.Brand>
          <Badge bg="primary">Checkpoint 01</Badge>
        </Container>
      </Navbar>

      <Container className="py-5">
        <div className="text-center mb-4">
          <h1 className="h3 fw-bold mb-2">Featured Product</h1>
          <p className="text-muted mb-0">
            A simple product card built with React and React-Bootstrap.
          </p>
        </div>

        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6}>
            <Card className="shadow-sm">
              <div className="position-relative">
                <Image />
                <Badge
                  bg="dark"
                  className="product-badge position-absolute top-0 start-0 m-3"
                >
                  New
                </Badge>
              </div>

              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start gap-3">
                  <Name />
                  <Price />
                </div>

                <Description />

                <Button variant="primary" className="w-100">
                  Add to cart
                </Button>
              </Card.Body>
            </Card>

            <div className="greeting-box d-flex align-items-center gap-3 mt-4 p-3">
              {hasFirstName && (
                <img
                  className="greeting-avatar"
                  src="/images/avatar.jpg"
                  alt={`Portrait of ${firstName}`}
                />
              )}

              <div>
                <h2 className="h5 mb-1">
                  {hasFirstName ? `Hello, ${firstName}!` : "Hello, there!"}
                </h2>
                <p className="text-muted small mb-0">
                  Thanks for visiting my product page.
                </p>
              </div>
            </div>
          </Col>
        </Row>

        <p className="text-center text-muted small mt-5 mb-0">
          Built with React &amp; React-Bootstrap
        </p>
      </Container>
    </div>
  );
}

export default App;
