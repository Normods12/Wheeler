#!/bin/bash

# Setup colors/vars
BASE_URL="http://localhost:8080"
LOG_FILE="test_results_final.txt"
> $LOG_FILE

RANDOM_NUM=$RANDOM
C_EMAIL="customer${RANDOM_NUM}@sarisa.com"
A_EMAIL="admin${RANDOM_NUM}@sarisa.com"
REG_NUM="KA01${RANDOM_NUM}"

log_test() {
  API_NAME=$1
  RESPONSE=$2
  echo "---" >> $LOG_FILE
  echo "API: $API_NAME" >> $LOG_FILE
  echo "RESPONSE: $RESPONSE" >> $LOG_FILE
}

# 1. Register Customer
RES=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "$BASE_URL/api/auth/register" -H "Content-Type: application/json" -d "{\"email\": \"$C_EMAIL\", \"password\": \"Pass@123\", \"firstName\": \"John\", \"lastName\": \"Doe\", \"phoneNumber\": \"+919876543210\", \"role\": \"CUSTOMER\"}")
log_test "POST /api/auth/register (Customer)" "$RES"

# 2. Login Customer
RES=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "$BASE_URL/api/auth/login" -H "Content-Type: application/json" -d "{\"email\": \"$C_EMAIL\", \"password\": \"Pass@123\"}")
C_TOKEN=$(echo "$RES" | grep -o '"token":"[^"]*' | cut -d'"' -f4)
log_test "POST /api/auth/login (Customer)" "$RES"

# 3. Register Admin
RES=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "$BASE_URL/api/auth/register" -H "Content-Type: application/json" -d "{\"email\": \"$A_EMAIL\", \"password\": \"Pass@123\", \"firstName\": \"Admin\", \"lastName\": \"User\", \"phoneNumber\": \"+919876543210\", \"role\": \"ADMIN\"}")
log_test "POST /api/auth/register (Admin)" "$RES"

# 4. Login Admin
RES=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "$BASE_URL/api/auth/login" -H "Content-Type: application/json" -d "{\"email\": \"$A_EMAIL\", \"password\": \"Pass@123\"}")
A_TOKEN=$(echo "$RES" | grep -o '"token":"[^"]*' | cut -d'"' -f4)
log_test "POST /api/auth/login (Admin)" "$RES"

# 5. Add Vehicle (Admin)
RES=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "$BASE_URL/api/vehicles" -H "Authorization: Bearer $A_TOKEN" -H "Content-Type: application/json" -d "{\"registrationNumber\": \"$REG_NUM\", \"brand\": \"Honda\", \"model\": \"Activa 6G\", \"year\": 2023, \"category\": \"SCOOTER\", \"hourlyRate\": 50.00, \"dailyRate\": 400.00, \"weeklyRate\": 2500.00, \"status\": \"AVAILABLE\"}")
V_ID=$(echo "$RES" | grep -o '"id":[0-9]*' | cut -d':' -f2 | head -1)
log_test "POST /api/vehicles" "$RES"

# 6. Set Pricing for Vehicle (Admin)
RES=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "$BASE_URL/api/vehicles/$V_ID/pricing" -H "Authorization: Bearer $A_TOKEN" -H "Content-Type: application/json" -d "{\"hourlyRate\": 50.00, \"dailyRate\": 400.00, \"weeklyRate\": 2500.00}")
log_test "POST /api/vehicles/{id}/pricing" "$RES"

# 7. Create Booking (Customer)
RES=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "$BASE_URL/api/bookings" -H "Authorization: Bearer $C_TOKEN" -H "Content-Type: application/json" -d "{\"vehicleId\": $V_ID, \"startDate\": \"2026-05-01T10:00:00\", \"endDate\": \"2026-05-03T18:00:00\", \"paymentMethod\": \"UPI\"}")
B_ID=$(echo "$RES" | grep -o '"id":[0-9]*' | cut -d':' -f2 | head -1)
log_test "POST /api/bookings" "$RES"

# 8. Confirm Booking (Admin)
RES=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X PUT "$BASE_URL/api/bookings/$B_ID/confirm" -H "Authorization: Bearer $A_TOKEN")
log_test "PUT /api/bookings/{id}/confirm" "$RES"

# 9. Add Maintenance (Admin)
RES=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "$BASE_URL/api/vehicles/$V_ID/maintenance" -H "Authorization: Bearer $A_TOKEN" -H "Content-Type: application/json" -d "{\"scheduledDate\": \"2026-05-10\", \"type\": \"ROUTINE_SERVICE\", \"notes\": \"Routine checkup\"}")
M_ID=$(echo "$RES" | grep -o '"id":[0-9]*' | cut -d':' -f2 | head -1)
log_test "POST /api/vehicles/{id}/maintenance" "$RES"

# 10. Complete Maintenance (Admin)
RES=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X PUT "$BASE_URL/api/vehicles/$V_ID/maintenance/$M_ID/complete" -H "Authorization: Bearer $A_TOKEN")
log_test "PUT /api/vehicles/{id}/maintenance/{recordId}/complete" "$RES"

# 11. Rental History
RES=$(curl -s -w "\nHTTP_CODE:%{http_code}" "$BASE_URL/api/analytics/rental-history?userId=$(echo "$C_TOKEN" | cut -d. -f2 | base64 -d 2>/dev/null | grep -o '"userId":[0-9]*' | cut -d: -f2)" -H "Authorization: Bearer $A_TOKEN")
# Note: Above parsing is a bit brittle, I will hardcode userId if needed but lets try. 
# Better: use the userId from login response.
log_test "GET /api/analytics/rental-history" "$RES"

