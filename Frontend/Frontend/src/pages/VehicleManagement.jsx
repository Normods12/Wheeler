import { useState } from "react";
import { Container, Row, Col, Table, Button, Badge, Spinner, Alert, Modal } from "react-bootstrap";
import { useVehicleManagement } from "../hooks/useVehicleManagement";
import VehicleForm from "../components/admin/VehicleForm";

export default function VehicleManagement() {
  const { vehicles, loading, error, refreshVehicles, createVehicle, updateVehicle, deleteVehicle } = useVehicleManagement();
  const [showForm, setShowForm] = useState(false);
  const [editVehicle, setEditVehicle] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const statusColors = {
    AVAILABLE: "success",
    BOOKED: "warning",
    MAINTENANCE: "danger",
    OUT_OF_SERVICE: "secondary"
  };

  const handleCreate = async (data) => {
    setActionLoading(true);
    try {
      await createVehicle(data);
      setShowForm(false);
    } catch (err) {
      alert(err.message || "Failed to create vehicle");
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdate = async (data) => {
    setActionLoading(true);
    try {
      await updateVehicle(editVehicle.id, data);
      setEditVehicle(null);
      setShowForm(false);
    } catch (err) {
      alert(err.message || "Failed to update vehicle");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this vehicle?")) return;
    
    setActionLoading(true);
    try {
      await deleteVehicle(id);
    } catch (err) {
      alert(err.message || "Failed to delete vehicle");
    } finally {
      setActionLoading(false);
    }
  };

  const handleEdit = (vehicle) => {
    setEditVehicle(vehicle);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditVehicle(null);
  };

  if (loading && vehicles.length === 0) {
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
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Vehicle Management</h2>
        <Button variant="primary" onClick={() => setShowForm(true)} disabled={showForm}>
          Add Vehicle
        </Button>
      </div>

      {error && <Alert variant="danger" className="mb-4">{error}</Alert>}

      <Row>
        <Col>
          {showForm && (
            <div className="mb-4">
              <VehicleForm
                vehicle={editVehicle}
                onSave={editVehicle ? handleUpdate : handleCreate}
                onCancel={handleCancel}
                loading={actionLoading}
              />
            </div>
          )}

          <Table responsive striped hover>
            <thead>
              <tr>
                <th>Reg. Number</th>
                <th>Brand</th>
                <th>Model</th>
                <th>Category</th>
                <th>Year</th>
                <th>Status</th>
                <th>Location</th>
                <th>Daily Rate</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map(vehicle => (
                <tr key={vehicle.id}>
                  <td>{vehicle.registrationNumber}</td>
                  <td>{vehicle.brand}</td>
                  <td>{vehicle.model}</td>
                  <td>{vehicle.category}</td>
                  <td>{vehicle.year}</td>
                  <td>
                    <Badge bg={statusColors[vehicle.status]}>{vehicle.status}</Badge>
                  </td>
                  <td>{vehicle.location || "-"}</td>
                  <td>₹{vehicle.pricing?.dailyRate || 0}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={() => handleEdit(vehicle)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(vehicle.id)}
                        disabled={vehicle.status === "BOOKED"}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          {vehicles.length === 0 && (
            <Alert variant="info">No vehicles found. Click "Add Vehicle" to create one.</Alert>
          )}
        </Col>
      </Row>
    </Container>
  );
}