import { Badge } from "react-bootstrap";

export default function VerificationStatus({ status }) {
  const statusConfig = {
    PENDING: { variant: "warning", text: "Pending Verification" },
    VERIFIED: { variant: "success", text: "Verified" },
    REJECTED: { variant: "danger", text: "Rejected" }
  };

  const config = statusConfig[status] || { variant: "secondary", text: status || "Unknown" };

  return (
    <Badge bg={config.variant} className="ms-2">
      {config.text}
    </Badge>
  );
}