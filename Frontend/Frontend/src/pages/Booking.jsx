import { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Container, Card, Alert, Button } from "react-bootstrap";
import { getVehicleById } from "../services/VehicleService";
import { createBooking } from "../services/BookingService";
import BookingStepper from "../components/booking/BookingStepper";
import DateTimePicker from "../components/booking/DateTimePicker";
import PricingSummary from "../components/booking/PricingSummary";

export default function Booking() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();

  const [step, setStep] = useState(1);
  const [vehicle, setVehicle] = useState(null);
  const [pricing, setPricing] = useState(null);
  const [startDate, setStartDate] = useState(state?.startDate || "");
  const [endDate, setEndDate] = useState(state?.endDate || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (state?.vehicle) {
      setVehicle(state.vehicle);
      setPricing(state.vehicle.pricing);
    } else if (id) {
      loadVehicle();
    }
  }, [id, state]);

  const loadVehicle = async () => {
    try {
      setLoading(true);
      const data = await getVehicleById(id);
      setVehicle(data);
      setPricing(data.pricing || null);
    } catch (err) {
      setError(err.message || "Failed to load vehicle");
    } finally {
      setLoading(false);
    }
  };

  const calculatePricing = () => {
    if (!pricing || !startDate || !endDate) return null;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const hours = Math.ceil((end - start) / (1000 * 60 * 60));
    if (hours <= 0) return null;

    let totalAmount, rateType;
    if (hours < 24) {
      totalAmount = pricing.hourlyRate * hours;
      rateType = "hourly";
    } else if (hours < 168) {
      const days = Math.ceil(hours / 24);
      totalAmount = pricing.dailyRate * days;
      rateType = "daily";
    } else {
      const weeks = Math.ceil(hours / 168);
      totalAmount = pricing.weeklyRate * weeks;
      rateType = "weekly";
    }

    return {
      hours,
      days: Math.ceil(hours / 24),
      totalAmount: Math.round(totalAmount * 100) / 100,
      rateType,
      breakdown: `${rateType} rate`
    };
  };

  const pricing_ = calculatePricing();

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleConfirm = async () => {
    if (!vehicle || !pricing_) return;
    try {
      setLoading(true);
      setError(null);
      const bookingData = {
        vehicleId: vehicle.id,
        startDate,
        endDate,
        totalAmount: pricing_.totalAmount
      };
      const result = await createBooking(bookingData);
      navigate(`/dashboard?booking=${result.id}`);
    } catch (err) {
      setError(err.message || "Failed to create booking");
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { id: 1, name: "Rental Dates" },
    { id: 2, name: "Review & Confirm" },
    { id: 3, name: "Payment" }
  ];

  if (!vehicle && !loading) {
    return (
      <Container className="my-5">
        <Alert variant="warning">No vehicle selected. Please select a vehicle first.</Alert>
        <Button onClick={() => navigate("/vehicles")}>Browse Vehicles</Button>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <h2 className="mb-4">Book {vehicle?.brand} {vehicle?.model}</h2>
      
      <BookingStepper currentStep={step} steps={steps} />

      {error && <Alert variant="danger" className="mt-3">{error}</Alert>}

      <Card className="mt-4">
        <Card.Body>
          {step === 1 && (
            <div>
              <h5>Select Rental Period</h5>
              <DateTimePicker
                startDate={startDate}
                endDate={endDate}
                onStartDateChange={setStartDate}
                onEndDateChange={setEndDate}
              />
              {startDate && endDate && pricing_ && (
                <PricingSummary pricing={pricing} startDate={startDate} endDate={endDate} />
              )}
            </div>
          )}

          {step === 2 && (
            <div>
              <h5>Review Your Booking</h5>
              <div className="mb-3">
                <strong>Vehicle:</strong> {vehicle?.brand} {vehicle?.model}
              </div>
              <div className="mb-3">
                <strong>Pickup:</strong> {startDate ? new Date(startDate).toLocaleString() : "Not selected"}
              </div>
              <div className="mb-3">
                <strong>Return:</strong> {endDate ? new Date(endDate).toLocaleString() : "Not selected"}
              </div>
              {pricing_ && (
                <div className="mt-3 p-3 bg-light rounded">
                  <h6>Total: ₹{pricing_.totalAmount}</h6>
                  <small className="text-muted">{pricing_.breakdown}</small>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div>
              <h5>Payment</h5>
              <p className="text-muted">Payment integration coming soon. Confirm your booking now.</p>
              <Alert variant="info">You'll receive an invoice after confirmation.</Alert>
            </div>
          )}

          <div className="d-flex justify-between mt-4">
            <Button variant="outline-secondary" onClick={handleBack} disabled={step === 1}>
              Back
            </Button>
            {step < 3 ? (
              <Button onClick={handleNext} disabled={!startDate || !endDate || !pricing_}>
                Next
              </Button>
            ) : (
              <Button variant="success" onClick={handleConfirm} disabled={loading}>
                {loading ? "Confirming..." : "Confirm Booking"}
              </Button>
            )}
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}