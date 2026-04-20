import { Container, Row, Col, Card, Badge, Spinner, Alert, Button } from "react-bootstrap";
import { useNotifications } from "../hooks/useNotifications";
import { useAuth } from "../context/authContext";

export default function Notifications() {
  const auth = useAuth();
  const user = auth?.user;
  const { notifications, loading, error, refreshNotifications, markAsRead } = useNotifications(user?.userId);

  const handleMarkAsRead = async (notificationId) => {
    await markAsRead(notificationId);
    await refreshNotifications();
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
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
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Notifications</h2>
        <Button variant="outline-primary" onClick={refreshNotifications}>
          Refresh
        </Button>
      </div>

      {error && <Alert variant="danger" className="mb-4">{error}</Alert>}

      {notifications.length === 0 ? (
        <Alert variant="info">No notifications yet. Your notifications will appear here.</Alert>
      ) : (
        <Row>
          <Col>
            {notifications.map((notification) => (
              <Card
                key={notification.id}
                className={`mb-2 ${notification.status !== "READ" ? "border-primary" : ""}`}
                onClick={() => handleMarkAsRead(notification.id)}
                style={{ cursor: "pointer" }}
              >
                <Card.Body className="py-2">
                  <div className="d-flex justify-content-between align-items-start">
                    <div className="flex-grow-1">
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <Badge bg={notification.status !== "READ" ? "primary" : "secondary"}>
                          {notification.type || "INFO"}
                        </Badge>
                        <small className="text-muted">{formatDate(notification.createdAt)}</small>
                      </div>
                      <p className="mb-0">{notification.content}</p>
                    </div>
                    {notification.status !== "READ" && (
                      <Badge bg="primary">New</Badge>
                    )}
                  </div>
                </Card.Body>
              </Card>
            ))}
          </Col>
        </Row>
      )}
    </Container>
  );
}