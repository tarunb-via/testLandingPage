import { Link } from 'react-router-dom'
import { Container, Row, Col, Button, Card } from 'react-bootstrap'

function Home() {
  const featuredItems = [
    {
      id: 1,
      name: 'Rustic Flower Vase',
      price: '$75',
      description: 'Hand-thrown stoneware vase with natural earthy tones. Perfect for fresh or dried flowers.',
      image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Ceramic Bowl Set',
      price: '$120',
      description: 'Set of four nesting bowls. Each piece is unique with wheel-thrown textures.',
      image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      name: 'Mug Collection',
      price: '$45 each',
      description: 'Comfortable handcrafted mugs that feel warm in your hands. Various glazes available.',
      image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      name: 'Artisan Plate',
      price: '$55',
      description: 'Decorative serving plate with intricate carved patterns. Food-safe and dishwasher safe.',
      image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400&h=300&fit=crop'
    },
    {
      id: 5,
      name: 'Tall Vessel',
      price: '$95',
      description: 'Elegant tall vessel for display or arrangement. Features a beautiful blue-green glaze.',
      image: 'https://images.unsplash.com/photo-1609902394064-79b3118a729b?w=400&h=300&fit=crop'
    },
    {
      id: 6,
      name: 'Sculptural Piece',
      price: '$150',
      description: 'One-of-a-kind sculptural ceramic art piece. A focal point for any room.',
      image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=300&fit=crop'
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section py-5">
        <Container>
          <Row className="align-items-center justify-content-center text-center">
            <Col xs={12} md={10} lg={8}>
              <h1 className="display-4 fw-bold mb-3">Pottery that feels homemade.</h1>
              <p className="lead mb-4 text-muted">
                Each piece tells a story. crafted with passion, fired with precision, 
                and made to bring warmth to your home.
              </p>
              <Button 
                as={Link} 
                to="/contact" 
                size="lg" 
                className="cta-button px-5"
              >
                Get In Touch
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Brand Introduction */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="align-items-center">
            <Col xs={12} md={6} className="mb-4 mb-md-0">
              <h2 className="display-5 fw-bold mb-3">About Earth &amp; Clay</h2>
              <p className="text-muted">
                Founded in a small studio, Earth &amp; Clay began with a simple belief: 
                that handmade objects carry a special energy. Every piece we create is 
                wheel-thrown and glazed by hand, making each item truly unique.
              </p>
              <p className="text-muted">
                We use locally-sourced clay and traditional techniques passed down 
                through generations, combined with modern glazing methods. Our pottery 
                is designed to be both beautiful and functional.
              </p>
            </Col>
            <Col xs={12} md={6}>
              <img 
                src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&h=400&fit=crop" 
                alt="Potter at work" 
                className="img-fluid rounded-3 shadow"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Featured Items */}
      <section className="py-5">
        <Container>
          <Row className="mb-5">
            <Col xs={12} className="text-center">
              <h2 className="display-5 fw-bold">Featured Collection</h2>
              <p className="text-muted">Explore our most loved handcrafted pieces</p>
            </Col>
          </Row>
          <Row>
            {featuredItems.map((item) => (
              <Col xs={12} sm={6} lg={4} key={item.id} className="mb-4">
                <Card className="h-100 border-0 shadow-sm product-card">
                  <div className="overflow-hidden">
                    <Card.Img 
                      variant="top" 
                      src={item.image} 
                      alt={item.name}
                      className="product-image"
                    />
                  </div>
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="fw-bold mb-2">{item.name}</Card.Title>
                    <Card.Text className="text-muted flex-grow-1">{item.description}</Card.Text>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="text-primary fw-bold fs-5">{item.price}</span>
                      <Button 
                        as={Link} 
                        to="/contact" 
                        variant="outline-primary"
                        size="sm"
                      >
                        Inquire
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
          <Row className="mt-5">
            <Col xs={12} className="text-center">
              <Button 
                as={Link} 
                to="/contact" 
                size="lg" 
                className="cta-button px-5"
              >
                View Full Collection
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5">
        <Container>
          <Row className="justify-content-center text-center">
            <Col xs={12} md={8} lg={6}>
              <h2 className="display-5 fw-bold mb-3">Ready to Find Your Perfect Piece?</h2>
              <p className="lead mb-4 text-muted">
                Whether you're looking for a gift, something special for your home, 
                or a custom commission, we'd love to hear from you.
              </p>
              <Button 
                as={Link} 
                to="/contact" 
                size="lg" 
                className="cta-button-light px-5"
              >
                Contact Us Today
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default Home