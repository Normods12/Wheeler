import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Container, Row, Col, Card, Button, Alert, Spinner, Badge } from "react-bootstrap";
import { useBookingDetails } from "../hooks/useBookings";
import BookingStatusBadge from "../components/bookings/BookingStatusBadge";

export default function BookingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { booking, loading, error, refreshBooking, cancelBooking, extendBooking } = useBookingDetails(parseInt(id));
  const [showExtendModal, setShowExtendModal] = useState(false);
  const [newEndDate, setNewEndDate] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const handleCancel = async () => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;
    
    setActionLoading(true);
    try {
      await cancelBooking();
      alert("Booking cancelled successfully");
    } catch (err) {
      alert(err.message || "Failed to cancel booking");
    } finally {
      setActionLoading(false);
    }
  };

  const handleExtend = async () => {
    if (!newEndDate) {
      alert("Please select a new end date");
      return;
    }

    setActionLoading(true);
    try {
      await extendBooking(newEndDate);
      alert("Booking extended successfully");
      setShowExtendModal(false);
    } catch (err) {
      alert(err.message || "Failed to extend booking");
    } finally {
      setActionLoading(false);
    }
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

  if (error) {
    return <Container className="my-5"><Alert variant="danger">{error}</Alert></Container>;
  }

  if (!booking) {
    return <Container className="my-5"><Alert variant="warning">Booking not found</Alert></Container>;
  }

  const isActive = booking.status === "ACTIVE";
  const isCancellable = ["CONFIRMED", "ACTIVE"].includes(booking.status);

  return (
    <Container className="my-5">
      <Link to="/my-bookings" className="mb-3 d-inline-block">← Back to My Bookings</Link>
      
      <Row>
        <Col md={8}>
          <Card className="mb-4">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4 className="mb-0">Booking #{booking.id}</h4>
              <BookingStatusBadge status={booking.status} />
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <h5>Vehicle</h5>
                  <p><strong>{booking.vehicle?.brand} {booking.vehicle?.model}</strong></p>
                  <p className="text-muted">{booking.vehicle?.registrationNumber}</p>
                  {booking.vehicle?.imageUrl && (
                    <img 
                      src={booking.vehicle.imageUrl} 
                      alt={booking.vehicle.model}
                      className="img-fluid rounded"
                      style={{ maxHeight: "200px" }}
                    />
                  )}
                </Col>
                <Col md={6}>
                  <h5>Rental Period</h5>
                  <p><strong>Pickup:</strong><br />{formatDate(booking.startDate)}</p>
                  <p><strong>Return:</strong><br />{formatDate(booking.endDate)}</p>
                  
                  <h5 className="mt-4">Pricing</h5>
                  <p><strong>Total Amount:</strong> ₹{booking.totalAmount}</p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="mb-3">
            <Card.Header>Actions</Card.Header>
            <Card.Body className="d-flex flex-column gap-2">
              {isActive && (
                <Button 
                  variant="warning" 
                  onClick={() => setShowExtendModal(true)}
                >
                  Extend Rental
                </Button>
              )}
              {isCancellable && (
                <Button 
                  variant="danger" 
                  onClick={handleCancel}
                  disabled={actionLoading}
                >
                  {actionLoading ? "Cancelling..." : "Cancel Booking"}
                </Button>
              )}
              <Button 
                variant="outline-secondary" 
                onClick={() => navigate("/vehicles")}
              >
                Book Another
              </Button>
            </Card.Body>
          </Card>

          {showExtendModal && (
            <Card className="mb-3">
              <Card.Header>Extend Booking</Card.Header>
              <Card.Body>
                <Alert variant="info">
                  Current return: {formatDate(booking.endDate)}
                </Alert>
                <input
                  type="datetime-local"
                  className="form-control mb-3"
                  value={newEndDate}
                  onChange={(e) => setNewEndDate(e.target.value)}
                />
                <div className="d-flex gap-2">
                  <Button 
                    variant="primary" 
                    onClick={handleExtend}
                    disabled={actionLoading}
                  >
                    {actionLoading ? "Extending..." : "Confirm Extension"}
                  </Button>
                  <Button 
                    variant="outline-secondary" 
                    onClick={() => setShowExtendModal(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>
    </Container>
  );
}