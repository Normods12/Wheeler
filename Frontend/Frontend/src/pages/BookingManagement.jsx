import { useState, useEffect } from "react";
import { Container, Row, Col, Table, Button, Badge, Spinner, Alert, Form, InputGroup } from "react-bootstrap";
import { getAllBookings, updateBookingStatus } from "../services/AdminService";
import BookingStatusBadge from "../components/bookings/BookingStatusBadge";

export default function BookingManagement() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const data = await getAllBookings();
      setBookings(data);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = async (bookingId, newStatus) => {
    setActionLoading(bookingId);
    try {
      await updateBookingStatus(bookingId, newStatus);
      await fetchBookings();
    } catch (err) {
      alert(err.message || "Failed to update status");
    } finally {
      setActionLoading(null);
    }
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesStatus = statusFilter === "ALL" || booking.status === statusFilter;
    const matchesSearch = !search || 
      booking.id.toString().includes(search) ||
      booking.vehicle?.brand?.toLowerCase().includes(search.toLowerCase()) ||
      booking.vehicle?.model?.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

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
      <h2 className="mb-4">Booking Management</h2>

      {error && <Alert variant="danger" className="mb-4">{error}</Alert>}

      <Row className="mb-4">
        <Col md={6}>
          <InputGroup>
            <Form.Control
              placeholder="Search by ID, vehicle..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button variant="outline-secondary" onClick={fetchBookings}>
              Refresh
            </Button>
          </InputGroup>
        </Col>
        <Col md={3}>
          <Form.Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Statuses</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="ACTIVE">Active</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </Form.Select>
        </Col>
      </Row>

      <Table responsive striped hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Vehicle</th>
            <th>User</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredBookings.map(booking => (
            <tr key={booking.id}>
              <td>#{booking.id}</td>
              <td>{booking.vehicle?.brand} {booking.vehicle?.model}</td>
              <td>{booking.user?.email || `User #${booking.userId}`}</td>
              <td>{formatDate(booking.startDate)}</td>
              <td>{formatDate(booking.endDate)}</td>
              <td>₹{booking.totalAmount}</td>
              <td><BookingStatusBadge status={booking.status} /></td>
              <td>
                {(!booking.status || booking.status === "PENDING") && (
                  <Button
                    variant="outline-success"
                    size="sm"
                    onClick={() => handleStatusChange(booking.id, "CONFIRM")}
                    disabled={actionLoading === booking.id}
                  >
                    Confirm
                  </Button>
                )}
                {booking.status === "CONFIRMED" && (
                  <Button
                    variant="outline-info"
                    size="sm"
                    onClick={() => handleStatusChange(booking.id, "ACTIVATE")}
                    disabled={actionLoading === booking.id}
                  >
                    Activate
                  </Button>
                )}
                {booking.status === "ACTIVE" && (
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => handleStatusChange(booking.id, "COMPLETE")}
                    disabled={actionLoading === booking.id}
                  >
                    Complete
                  </Button>
                )}
                {(!booking.status || ["PENDING", "CONFIRMED", "ACTIVE"].includes(booking.status)) && (
                  <Button
                    variant="outline-danger"
                    size="sm"
                    className="ms-1"
                    onClick={() => handleStatusChange(booking.id, "CANCEL")}
                    disabled={actionLoading === booking.id}
                  >
                    Cancel
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {filteredBookings.length === 0 && (
        <Alert variant="info">No bookings found.</Alert>
      )}
    </Container>
  );
}