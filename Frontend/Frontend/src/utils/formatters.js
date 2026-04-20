export const formatPrice = (price) => {
  if (price === null || price === undefined) return "N/A";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  }).format(price);
};

export const formatDate = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
};

export const formatDateTime = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

export const formatStatus = (status) => {
  const statusMap = {
    AVAILABLE: "Available",
    BOOKED: "Booked",
    MAINTENANCE: "Under Maintenance",
    OUT_OF_SERVICE: "Out of Service",
    PENDING: "Pending",
    CONFIRMED: "Confirmed",
    ACTIVE: "Active",
    COMPLETED: "Completed",
    CANCELLED: "Cancelled"
  };
  return statusMap[status] || status;
};