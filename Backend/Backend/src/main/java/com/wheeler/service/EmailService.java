package com.wheeler.service;

import com.wheeler.dto.EmailRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    @Autowired
    private JavaMailSender emailSender;

    @Value("${spring.mail.username:noreply@sarisa.com}")
    private String fromEmail;

    public void sendEmail(EmailRequest request) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(request.getTo());
            message.setSubject(request.getSubject());
            message.setText(request.getBody());

            emailSender.send(message);
            logger.info("Email sent successfully to {}", request.getTo());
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