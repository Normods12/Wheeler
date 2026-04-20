import { useState, useEffect } from "react";
import { Container, Row, Col, Table, Badge, Spinner, Alert, Form, InputGroup, Button } from "react-bootstrap";
import { getAllUsers } from "../services/AdminService";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getAllUsers();
      setUsers(data);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user => {
    if (!search) return true;
    return (
      user.email?.toLowerCase().includes(search.toLowerCase()) ||
      user.firstName?.toLowerCase().includes(search.toLowerCase()) ||
      user.id?.toString().includes(search)
    );
  });

  const roleColors = {
    CUSTOMER: "primary",
    ADMIN: "danger",
    FLEET_MANAGER: "success"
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
      <h2 className="mb-4">User Management</h2>

      {error && <Alert variant="danger" className="mb-4">{error}</Alert>}

      <Row className="mb-4">
        <Col md={6}>
          <InputGroup>
            <Form.Control
              placeholder="Search by email, name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button variant="outline-secondary" onClick={fetchUsers}>
              Refresh
            </Button>
          </InputGroup>
        </Col>
      </Row>

      <Table responsive striped hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
            <th>Verified</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map(user => (
            <tr key={user.id}>
              <td>#{user.id}</td>
              <td>{user.firstName} {user.lastName}</td>
              <td>{user.email}</td>
              <td>{user.phoneNumber || "-"}</td>
              <td>
                <Badge bg={roleColors[user.role]}>{user.role}</Badge>
              </td>
              <td>
                <Badge bg={user.isVerified ? "success" : "warning"}>
                  {user.isVerified ? "Verified" : "Pending"}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {filteredUsers.length === 0 && (
        <Alert variant="info">No users found.</Alert>
      )}
    </Container>
  );
}