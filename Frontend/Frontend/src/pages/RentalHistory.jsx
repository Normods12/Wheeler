import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Badge, Spinner, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getRentalHistory } from "../services/AdminService";
import BookingStatusBadge from "../components/bookings/BookingStatusBadge";

export default function RentalHistory() {
  const navigate = useNavigate();
  const [history, setHistory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const userId = JSON.parse(localStorage.getItem("user"))?.userId;
      if (!userId) {
        throw new Error("User not found");
      }
      const data = await getRentalHistory(userId, 20);
      setHistory(data);
    } catch (err) {
      setError(err.message || "Failed to fetch rental history");
    } finally {
      setLoading(false);
    }
  };

  const handleRebook = (vehicle) => {
    navigate("/booking", { state: { vehicle, suggestedDates: true } });
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  if (loading) {
    return (
      <Container className="my-5 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <h2 className="mb-4">Rental History</h2>

      {error && <Alert variant="danger" className="mb-4">{error}</Alert>}

      {history?.recentBookings?.length === 0 && (
        <Alert variant="info">
          No rental history yet. <a href="/vehicles">Browse vehicles</a> to make your first booking!
        </Alert>
      )}

      {history && (
        <Row className="mb-4">
          <Col md={4}>
            <Card className="text-center">
              <Card.Body>
                <h3>{history.totalBookings || 0}</h3>
                <p className="text-muted mb-0">Total Bookings</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center">
              <Card.Body>
                <h3>{history.completedBookings || 0}</h3>
                <p className="text-muted mb-0">Completed</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center">
              <Card.Body>
                <h3>₹{Math.round(history.totalSpent || 0).toLocaleString()}</h3>
                <p className="text-muted mb-0">Total Spent</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {history?.recentBookings?.map((booking) => (
        <Card key={booking.id} className="mb-3">
          <Card.Body>
            <div className="d-flex justify-content-between align-items-start">
              <div className="flex-grow-1">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <h5 className="mb-0">{booking.vehicle?.brand} {booking.vehicle?.model}</h5>
                  <BookingStatusBadge status={booking.status} />
                </div>
                <p className="text-muted mb-1">
                  {formatDate(booking.startDate)} - {formatDate(booking.endDate)}
                </p>
                <p className="mb-0">
                  <strong>Total: </strong>₹{booking.totalAmount}
                </p>
              </div>
              <div>
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => handleRebook(booking.vehicle)}
                >
                  Rebook
                </Button>
              </div>
            </div>
          </Card.Body>
        </Card>
      ))}
    </Container>
  );
}