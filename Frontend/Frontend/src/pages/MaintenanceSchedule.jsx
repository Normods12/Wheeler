import { useState, useEffect } from "react";
import { Container, Row, Col, Table, Button, Badge, Spinner, Alert, Form, Card } from "react-bootstrap";
import { getAllVehicles, createMaintenance, getMaintenanceRecords } from "../services/AdminService";

export default function MaintenanceSchedule() {
  const [vehicles, setVehicles] = useState([]);
  const [maintenance, setMaintenance] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    scheduledDate: "",
    type: "ROUTINE",
    description: "",
    estimatedHours: 1,
    cost: 0
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [vehiclesData] = await Promise.all([
        getAllVehicles()
      ]);
      setVehicles(vehiclesData);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleVehicleSelect = async (vehicleId) => {
    setSelectedVehicle(vehicleId);
    setShowForm(true);
    try {
      const records = await getMaintenanceRecords(vehicleId);
      setMaintenance(prev => ({ ...prev, [vehicleId]: records }));
    } catch (err) {
      console.error("Failed to fetch maintenance records:", err);
    }
  };

  const handleSchedule = async (e) => {
    e.preventDefault();
    if (!selectedVehicle) return;

    setActionLoading(true);
    try {
      await createMaintenance(selectedVehicle, formData);
      alert("Maintenance scheduled successfully");
      setShowForm(false);
      setFormData({
        scheduledDate: "",
        type: "ROUTINE",
        description: "",
        estimatedHours: 1,
        cost: 0
      });
      await handleVehicleSelect(selectedVehicle);
    } catch (err) {
      alert(err.message || "Failed to schedule maintenance");
    } finally {
      setActionLoading(false);
    }
  };

  const maintenanceTypes = {
    ROUTINE: { variant: "info", text: "Routine" },
    REPAIR: { variant: "warning", text: "Repair" },
    INSPECTION: { variant: "primary", text: "Inspection" }
  };

  const statusColors = {
    AVAILABLE: "success",
    BOOKED: "warning",
    MAINTENANCE: "danger",
    OUT_OF_SERVICE: "secondary"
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
      <h2 className="mb-4">Maintenance Schedule</h2>

      {error && <Alert variant="danger" className="mb-4">{error}</Alert>}

      <Row>
        <Col md={4}>
          <Card>
            <Card.Header>Vehicles</Card.Header>
            <Card.Body style={{ maxHeight: "600px", overflowY: "auto" }}>
              {vehicles.map(vehicle => (
                <div
                  key={vehicle.id}
                  className={`p-2 mb-2 rounded cursor-pointer ${selectedVehicle === vehicle.id ? "bg-primary text-white" : "bg-light"}`}
                  onClick={() => handleVehicleSelect(vehicle.id)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="fw-bold">{vehicle.registrationNumber}</div>
                  <div className="small">{vehicle.brand} {vehicle.model}</div>
                  <Badge bg={statusColors[vehicle.status]} className="small">
                    {vehicle.status}
                  </Badge>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          {selectedVehicle ? (
            <>
              {showForm && (
                <Card className="mb-4">
                  <Card.Header>Schedule Maintenance</Card.Header>
                  <Card.Body>
                    <Form onSubmit={handleSchedule}>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Scheduled Date</Form.Label>
                            <Form.Control
                              type="datetime-local"
                              value={formData.scheduledDate}
                              onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                              required
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Type</Form.Label>
                            <Form.Select
                              value={formData.type}
                              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            >
                              <option value="ROUTINE">Routine</option>
                              <option value="REPAIR">Repair</option>
                              <option value="INSPECTION">Inspection</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col md={8}>
                          <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                              as="textarea"
                              rows={2}
                              value={formData.description}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                          </Form.Group>
                        </Col>
                        <Col md={4}>
                          <Form.Group className="mb-3">
                            <Form.Label>Est. Hours</Form.Label>
                            <Form.Control
                              type="number"
                              value={formData.estimatedHours}
                              onChange={(e) => setFormData({ ...formData, estimatedHours: parseInt(e.target.value) })}
                              min={1}
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Button type="submit" variant="primary" disabled={actionLoading}>
                        {actionLoading ? "Scheduling..." : "Schedule Maintenance"}
                      </Button>
                    </Form>
                  </Card.Body>
                </Card>
              )}

              <Card>
                <Card.Header>Maintenance History</Card.Header>
                <Card.Body>
                  <Table responsive striped hover>
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Description</th>
                        <th>Est. Hours</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(maintenance[selectedVehicle] || []).map(record => (
                        <tr key={record.id}>
                          <td>{formatDate(record.scheduledDate)}</td>
                          <td>
                            <Badge bg={maintenanceTypes[record.type]?.variant}>
                              {maintenanceTypes[record.type]?.text || record.type}
                            </Badge>
                          </td>
                          <td>{record.description || "-"}</td>
                          <td>{record.estimatedHours}</td>
                          <td>{record.status || "SCHEDULED"}</td>
                        </tr>
                      ))}
                      {(maintenance[selectedVehicle] || []).length === 0 && (
                        <tr>
                          <td colSpan={5} className="text-center text-muted">
                            No maintenance records
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                </Card.Body>
              </Card>
            </>
          ) : (
            <Alert variant="info">Select a vehicle from the list to view or schedule maintenance.</Alert>
          )}
        </Col>
      </Row>
    </Container>
  );
}