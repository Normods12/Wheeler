package com.wheeler.service;

import com.wheeler.dto.SmsRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class SmsService {

    private static final Logger logger = LoggerFactory.getLogger(SmsService.class);

    public void sendSms(SmsRequest request) {
        try {
            logger.info("SMS would be sent to {}: {}", request.getPhoneNumber(), request.getMessage());
        } catch (Exception e) {
            logger.error("Failed to send SMS to {}: {}", request.getPhoneNumber(), e.getMessage());
        }
    }

    public void sendBookingOtp(String phoneNumber, String otp, String bookingId) {
        String message = String.format(
                "Your OTP for vehicle pickup (Booking: %s) is %s. Valid for 15 minutes.",
                bookingId, otp
        );
        sendSms(new SmsRequest(phoneNumber, message));
    }

    public void sendOverdueAlert(String phoneNumber, String userName, String vehicleName, String bookingId) {
        String message = String.format(
                "Hi %s, your booking (ID: %s) for %s is overdue. Please return the vehicle immediately.",
                userName, bookingId, vehicleName
        );
        sendSms(new SmsRequest(phoneNumber, message));
    }
}