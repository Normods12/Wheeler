import { Form, Row, Col } from "react-bootstrap";

export default function VehicleFilters({ filters, onFilterChange }) {
  return (
    <Row className="mb-3">
      <Col md={3}>
        <Form.Group>
          <Form.Label>Category</Form.Label>
          <Form.Select
            value={filters.category || ""}
            onChange={(e) => onFilterChange("category", e.target.value || null)}
          >
            <option value="">All Categories</option>
            <option value="SCOOTER">Scooter</option>
            <option value="MOTORCYCLE">Motorcycle</option>
            <option value="EV">Electric Vehicle</option>
          </Form.Select>
        </Form.Group>
      </Col>
      <Col md={3}>
        <Form.Group>
          <Form.Label>Status</Form.Label>
          <Form.Select
            value={filters.status || ""}
            onChange={(e) => onFilterChange("status", e.target.value || null)}
          >
            <option value="">All Statuses</option>
            <option value="AVAILABLE">Available</option>
            <option value="BOOKED">Booked</option>
            <option value="MAINTENANCE">Maintenance</option>
          </Form.Select>
        </Form.Group>
      </Col>
    </Row>
  );
}