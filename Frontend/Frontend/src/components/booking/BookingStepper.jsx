import { Card } from "react-bootstrap";

const steps = [
  { number: 1, title: "Select Dates" },
  { number: 2, title: "Review" },
  { number: 3, title: "Confirm" }
];

export default function BookingStepper({ currentStep }) {
  return (
    <Card className="mb-4">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center">
          {steps.map((step, index) => (
            <div key={step.number} className="text-center flex-fill">
              <div 
                className={`rounded-circle d-inline-flex align-items-center justify-content-center mb-2 ${
                  currentStep >= step.number 
                    ? "bg-primary text-white" 
                    : "bg-light text-muted"
                }`}
                style={{ width: "40px", height: "40px" }}
              >
                {currentStep > step.number ? "✓" : step.number}
              </div>
              <div className={currentStep >= step.number ? "text-primary" : "text-muted"}>
                {step.title}
              </div>
              {index < steps.length - 1 && (
                <div 
                  className={`position-absolute ${currentStep > step.number ? "bg-primary" : "bg-light"}`}
                  style={{ 
                    height: "2px", 
                    width: "calc(100% - 80px)", 
                    left: "calc(50% + 20px)", 
                    top: "20px",
                    zIndex: -1 
                  }} 
                />
              )}
            </div>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
}