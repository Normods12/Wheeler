import { Card } from "react-bootstrap";

export function VehicleCardSkeleton() {
  return (
    <Card className="h-100">
      <div 
        className="bg-light" 
        style={{ height: "200px", animation: "pulse 1.5s infinite" }} 
      />
      <Card.Body>
        <div className="bg-light rounded mb-2" style={{ height: "24px", width: "60%" }} />
        <div className="bg-light rounded mb-2" style={{ height: "16px", width: "80%" }} />
        <div className="bg-light rounded mb-2" style={{ height: "16px", width: "40%" }} />
        <div className="bg-light rounded" style={{ height: "20px", width: "80px" }} />
      </Card.Body>
      <Card.Footer>
        <div className="bg-light rounded" style={{ height: "38px" }} />
      </Card.Footer>
    </Card>
  );
}

export function VehicleListSkeleton({ count = 6 }) {
  return (
    <div className="row g-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="col-md-6 col-lg-4">
          <VehicleCardSkeleton />
        </div>
      ))}
    </div>
  );
}

export function VehicleDetailsSkeleton() {
  return (
    <div>
      <div className="bg-light rounded mb-4" style={{ height: "400px" }} />
      <div className="row">
        <div className="col-md-6">
          <div className="bg-light rounded" style={{ height: "300px" }} />
        </div>
        <div className="col-md-6">
          <div className="bg-light rounded mb-3" style={{ height: "40px" }} />
          <div className="bg-light rounded mb-3" style={{ height: "24px", width: "60%" }} />
          <div className="bg-light rounded mb-3" style={{ height: "80px" }} />
          <div className="bg-light rounded" style={{ height: "120px" }} />
        </div>
      </div>
    </div>
  );
}