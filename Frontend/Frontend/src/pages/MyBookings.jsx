import { useState, useEffect, useContext } from "react";
import { Container, Row, Col, Spinner, Alert, Button, ButtonGroup } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import { AuthContext } from "../context/authContext";
import { useBookings } from "../hooks/useBookings";
import BookingCard from "../components/bookings/BookingCard";

export default function MyBookings() {
  const auth = useContext(AuthContext);
  const user = auth?.user;
  const [searchParams] = useSearchParams();
  const bookingParam = searchParams.get("booking");
  
  const [filter, setFilter] = useState("ALL");
  const { bookings, loading, error, refreshBookings, cancelBooking, extendBooking } = useBookings(user?.userId);

  useEffect(() => {
    if (bookingParam) {
      refreshBookings();
    }
  }, [bookingParam]);

  const filteredBookings = bookings.filter((booking) => {
    if (filter === "ALL") return true;
    if (filter === "ACTIVE") return booking.status === "ACTIVE";
    if (filter === "UPCOMING") return booking.status === "CONFIRMED" && new Date(booking.startDate) > new Date();
    if (filter === "COMPLETED") return booking.status === "COMPLETED";
    if (filter === "CANCELLED") return booking.status === "CANCELLED";
    return true;
  });

  const handleCancel = async (bookingId) => {
    try {
      await cancelBooking(bookingId);
      alert("Booking cancelled successfully");
    } catch (err) {
      alert(err.message || "Failed to cancel booking");
    }
  };

  const handleExtend = async (bookingId) => {
    const newDate = prompt("Enter new return date (YYYY-MM-DD):");
    if (!newDate) return;
    
    try {
      await extendBooking(bookingId, newDate);
      alert("Booking extended successfully");
    } catch (err) {
      alert(err.message || "Failed to extend booking");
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

  return (
    <Container className="my-5">
      <h2 className="mb-4">My Bookings</h2>

      {error && <Alert variant="danger" className="mb-4">{error}</Alert>}

      <ButtonGroup className="mb-4">
        {["ALL", "UPCOMING", "ACTIVE", "COMPLETED", "CANCELLED"].map((status) => (
          <Button
            key={status}
            variant={filter === status ? "primary" : "outline-primary"}
            onClick={() => setFilter(status)}
          >
            {status.charAt(0) + status.slice(1).toLowerCase()}
          </Button>
        ))}
      </ButtonGroup>

      {filteredBookings.length === 0 ? (
        <Alert variant="info">
          No bookings found. <a href="/vehicles">Browse vehicles</a> to make a booking.
        </Alert>
      ) : (
        <Row>
          <Col>
            {filteredBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onCancel={handleCancel}
                onExtend={handleExtend}
                onRefresh={refreshBookings}
              />
            ))}
          </Col>
        </Row>
      )}
    </Container>
  );
}