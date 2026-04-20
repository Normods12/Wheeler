import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Form, Button, Alert, ProgressBar } from "react-bootstrap";
import { useDocumentUpload } from "../../hooks/useDocumentUpload";

export default function DocumentUpload({ documents, onRefresh }) {
  const { upload, fetchDocuments, uploading, progress, error } = useDocumentUpload();
  const [localDocs, setLocalDocs] = useState(documents || []);

  useEffect(() => {
    setLocalDocs(documents);
  }, [documents]);

  const handleFileChange = async (e, documentType) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5MB");
      return;
    }

    const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];
    if (!allowedTypes.includes(file.type)) {
      alert("Only PDF, JPEG, and PNG files are allowed");
      return;
    }

    try {
      await upload(documentType, file);
      alert("Document uploaded successfully");
      const updatedDocs = await fetchDocuments();
      setLocalDocs(updatedDocs);
      if (onRefresh) onRefresh();
    } catch (err) {
      console.error("Upload failed:", err);
    }
  };

  const getDocByType = (type) => localDocs?.find(d => d.documentType === type);

  return (
    <Card className="mb-4">
      <Card.Header>Document Upload</Card.Header>
      <Card.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        
        <Form.Group className="mb-3">
          <Form.Label>ID Proof (Aadhar, Passport, etc.)</Form.Label>
          <Form.Control
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => handleFileChange(e, "ID_PROOF")}
            disabled={uploading}
          />
          {getDocByType("ID_PROOF") && (
            <Form.Text className="text-success">✓ Uploaded</Form.Text>
          )}
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Driving License</Form.Label>
          <Form.Control
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => handleFileChange(e, "DRIVING_LICENSE")}
            disabled={uploading}
          />
          {getDocByType("DRIVING_LICENSE") && (
            <Form.Text className="text-success">✓ Uploaded</Form.Text>
          )}
        </Form.Group>

        {uploading && (
          <ProgressBar now={progress} label={`${progress}%`} className="mb-3" />
        )}

        <Alert variant="info" className="small">
          Accepted formats: PDF, JPEG, PNG. Max file size: 5MB
        </Alert>
      </Card.Body>
    </Card>
  );
}