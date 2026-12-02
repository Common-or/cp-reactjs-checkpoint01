import { Badge, Button, Card, Col, Container, Row } from "react-bootstrap";
import "./App.css";
import Description from "./components/Description";
import Image from "./components/Image";
import Name from "./components/Name";
import Price from "./components/Price";

// Provide your first name here. Set it to "" to see the "Hello, there!" fallback.
const firstName = "Sarah";
const hasFirstName = firstName.trim().length > 0;

function App() {
  return (
    <div className="app">
      <Container className="app-content">
        <header className="masthead d-flex align-items-center justify-content-between">
          <a className="brand" href="#top" aria-label="Aurora Audio — back to top">
            <span className="brand-mark" aria-hidden="true">
              A
            </span>
            <span className="brand-name">Aurora Audio</span>
          </a>
          <Badge className="edition-badge" pill>
            React checkpoint · 01
          </Badge>
        </header>

        <main id="top">
          <section className="intro">
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              The quiet collection
            </span>
            <h1>
              Sound that makes the <em>world</em> disappear.
            </h1>
            <p>
              One pair of headphones. Forty hours of battery. A little more
              room to think.
            </p>
          </section>

          <Row className="justify-content-center">
            <Col xs={12} lg={11} xl={10}>
              <Card className="product-card border-0">
                <Row className="g-0 align-items-stretch">
                  <Col md={5} className="product-visual">
                    <div className="visual-orbit" aria-hidden="true" />
                    <div
                      className="visual-orbit visual-orbit--inner"
                      aria-hidden="true"
                    />
                    <Badge className="new-badge" pill>
                      New arrival
                    </Badge>
                    <Image />
                    <span className="visual-caption">
                      Aurora One · Midnight Sand
                    </span>
                  </Col>

                  <Col md={7} className="product-details">
                    <Card.Body>
                      <div className="details-topline">
                        <span>Over-ear · Wireless</span>
                        <span className="rating" aria-label="Rated 4.9 out of 5">
                          <span aria-hidden="true">★★★★★</span>
                          <span className="rating-value">4.9</span>
                        </span>
                      </div>

                      <Name />
                      <Price />
                      <Description />

                      <ul className="feature-list" aria-label="Key features">
                        <li>Adaptive ANC</li>
                        <li>40-hour battery</li>
                        <li>Spatial audio</li>
                      </ul>

                      <div className="cta-row">
                        <Button className="btn-buy">
                          Add to bag
                          <span className="btn-arrow" aria-hidden="true">
                            →
                          </span>
                        </Button>
                        <Button variant="outline-dark" className="btn-details">
                          Explore details
                        </Button>
                      </div>

                      <p className="shipping-note">
                        Free carbon-neutral shipping · 30-day returns
                      </p>
                    </Card.Body>
                  </Col>
                </Row>
              </Card>

              <section className="greeting" aria-label="Greeting">
                {hasFirstName && (
                  <img
                    className="greeting-avatar"
                    src="/images/avatar.svg"
                    alt={`Illustrated portrait of ${firstName}`}
                  />
                )}

                <div className="greeting-copy">
                  <h2>
                    {hasFirstName ? `Hello, ${firstName}!` : "Hello, there!"}
                  </h2>
                  <p>
                    A small hello from Aurora Audio. Enjoy free shipping on
                    your first order — the world can wait.
                  </p>
                </div>

                <div className="equalizer" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </section>
            </Col>
          </Row>
        </main>

        <footer className="app-footer">
          <span>Built with React &amp; React-Bootstrap</span>
          <span>© 2026 Aurora Audio</span>
        </footer>
      </Container>
    </div>
  );
}

export default App;
