package com.wheeler.service;

import com.wheeler.dto.EmailRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    public void sendEmail(EmailRequest request) {
        try {
            logger.info("Email would be sent to {}: Subject: {}", request.getTo(), request.getSubject());
            logger.info("Email body: {}", request.getBody());
        } catch (Exception e) {
            logger.error("Failed to send email to {}: {}", request.getTo(), e.getMessage());
        }
    }

    public void sendBookingConfirmation(String email, String userName, String vehicleName, String bookingId,
                                    String startDate, String endDate, String totalAmount) {
        String subject = "Booking Confirmed - " + bookingId;
        String body = String.format(
                "Hi %s,\n\nYour booking for %s is confirmed.\n\nBooking Details:\n- Booking ID: %s\n- Pickup: %s\n- Return: %s\n- Total: Rs.%s\n\nThank you for choosing SariSa!",
                userName, vehicleName, bookingId, startDate, endDate, totalAmount
        );

        sendEmail(new EmailRequest(email, subject, body));
    }
}