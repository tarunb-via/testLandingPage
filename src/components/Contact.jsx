import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real app, this would send to an API
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    
    // Reset success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section className="contact-page py-5">
      <Container>
        <Row className="mb-5">
          <Col xs={12} className="text-center">
            <h1 className="display-4 fw-bold mb-3">Get in Touch</h1>
            <p className="lead text-muted">
              We'd love to hear from you. Send us a message!
            </p>
          </Col>
        </Row>

        {submitted && (
          <Row className="mb-4">
            <Col xs={12}>
              <Alert variant="success" dismissible onClose={() => setSubmitted(false)}>
                Thank you for your message! We'll get back to you soon.
              </Alert>
            </Col>
          </Row>
        )}

        <Row className="justify-content-center">
          <Col xs={12} md={10} lg={8}>
            <div className="contact-card p-4 p-md-5">
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-4" controlId="name">
                  <Form.Label className="fw-semibold">Your Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    size="lg"
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="email">
                  <Form.Label className="fw-semibold">Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    size="lg"
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="subject">
                  <Form.Label className="fw-semibold">Subject</Form.Label>
                  <Form.Select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    size="lg"
                  >
                    <option value="">Select a topic</option>
                    <option value="purchase">Purchase Inquiry</option>
                    <option value="custom">Custom Commission</option>
                    <option value="workshop">Workshop Information</option>
                    <option value="other">Other</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4" controlId="message">
                  <Form.Label className="fw-semibold">Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your request..."
                    rows={5}
                    required
                  />
                </Form.Group>

                <Button type="submit" variant="primary" size="lg" className="w-100 submit-button">
                  Send Message
                </Button>
              </Form>

              <hr className="my-5" />

              <div className="contact-info">
                <h4 className="mb-4 fw-bold">Other Ways to Reach Us</h4>
                <Row>
                  <Col xs={12} md={6} className="mb-4 mb-md-0">
                    <div className="info-item">
                      <h5 className="fw-semibold mb-2">Visit Our Studio</h5>
                      <p className="text-muted mb-0">
                        123 Artisan Lane<br />
                        Craft District<br />
                        Portland, OR 97201
                      </p>
                    </div>
                  </Col>
                  <Col xs={12} md={6}>
                    <div className="info-item">
                      <h5 className="fw-semibold mb-2">Contact Info</h5>
                      <p className="text-muted mb-0">
                        Email: hello@earthandclay.com<br />
                        Phone: (555) 123-4567<br />
                        Hours: Tue-Sat, 10am-6pm
                      </p>
                    </div>
                  </Col>
                </Row>
              </div>

              <div className="text-center mt-5">
                <Link to="/" className="btn btn-link">
                  ← Back to Home
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Contact