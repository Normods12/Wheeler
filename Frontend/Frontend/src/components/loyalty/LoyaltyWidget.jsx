import { Card, ProgressBar, Spinner } from "react-bootstrap";
import { Trophy } from "lucide-react";
import { useLoyaltyPoints } from "../../hooks/useLoyaltyPoints";
import { useAuth } from "../../context/authContext";

export default function LoyaltyWidget() {
  const auth = useAuth();
  const user = auth?.user;
  const { loyalty, loading, getTierInfo } = useLoyaltyPoints(user?.userId);

  const tierConfig = {
    BRONZE: { color: "#cd7f32", bgClass: "bg-warning" },
    SILVER: { color: "#c0c0c0", bgClass: "bg-secondary" },
    GOLD: { color: "#ffd700", bgClass: "bg-warning" }
  };

  const tierInfo = getTierInfo();
  const config = tierConfig[tierInfo.tier] || tierConfig.BRONZE;

  const progress = loyalty
    ? Math.min(100, ((loyalty.points % 500) / 500) * 100)
    : 0;

  if (loading) {
    return (
      <Card className="mb-4">
        <Card.Body className="text-center">
          <Spinner animation="border" size="sm" />
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="mb-4">
      <Card.Body>
        <div className="d-flex align-items-center gap-3 mb-3">
          <div
            className="rounded-circle d-flex align-items-center justify-content-center"
            style={{
              width: "60px",
              height: "60px",
              backgroundColor: config.color,
              color: "white"
            }}
          >
            <Trophy size={28} />
          </div>
          <div>
            <h5 className="mb-0">{tierInfo.tier} Member</h5>
            <small className="text-muted">
              {loyalty?.points || 0} points • {tierInfo.discount}% discount
            </small>
          </div>
        </div>

        {tierInfo.nextTier && (
          <div>
            <small className="text-muted">
              {tierInfo.pointsToNext} points to {tierInfo.nextTier}
            </small>
            <ProgressBar
              now={progress}
              variant="warning"
              className="mt-1"
              style={{ height: "8px" }}
            />
          </div>
        )}

        {tierInfo.tier === "GOLD" && (
          <div className="mt-2">
            <small className="text-success">🎉 You've reached the highest tier!</small>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}