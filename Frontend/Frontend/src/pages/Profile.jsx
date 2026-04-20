import { useState, useEffect } from "react";
import { Container, Row, Col, Spinner, Alert, Card, Badge } from "react-bootstrap";
import { useProfile } from "../hooks/useProfile";
import { useDocumentUpload } from "../hooks/useDocumentUpload";
import ProfileForm from "../components/profile/ProfileForm";
import DocumentUpload from "../components/profile/DocumentUpload";
import VerificationStatus from "../components/profile/VerificationStatus";
import LoyaltyWidget from "../components/loyalty/LoyaltyWidget";

export default function Profile() {
  const { profile, loading, error, saveProfile, refreshProfile } = useProfile();
  const { fetchDocuments } = useDocumentUpload();
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    loadDocuments();
  }, [profile]);

  const loadDocuments = async () => {
    try {
      const docs = await fetchDocuments();
      setDocuments(docs || []);
    } catch (err) {
      console.error("Failed to load documents:", err);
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

  return (
    <Container className="my-5">
      <h2 className="mb-4">
        My Profile
        {profile?.isVerified !== undefined && (
          <VerificationStatus status={profile.isVerified ? "VERIFIED" : "PENDING"} />
        )}
      </h2>

      <Row>
        <Col md={8}>
          <ProfileForm
            profile={profile}
            onSave={saveProfile}
            loading={loading}
          />
        </Col>
        <Col md={4}>
          <Card className="mb-3">
            <Card.Header>Account Status</Card.Header>
            <Card.Body>
              <p><strong>Email:</strong> {profile?.email}</p>
              <p><strong>Role:</strong> {profile?.role}</p>
              <p><strong>Verification:</strong> 
                <Badge bg={profile?.isVerified ? "success" : "warning"}>
                  {profile?.isVerified ? "Verified" : "Pending"}
                </Badge>
              </p>
            </Card.Body>
          </Card>
          <LoyaltyWidget />
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <DocumentUpload
            documents={documents}
            onRefresh={loadDocuments}
          />
        </Col>
      </Row>
    </Container>
  );
}