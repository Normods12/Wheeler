package com.wheeler.service;

import com.wheeler.dto.EmailRequest;
import com.wheeler.dto.SmsRequest;
import com.wheeler.entity.Notification;
import com.wheeler.entity.Notification.NotificationChannel;
import com.wheeler.entity.Notification.NotificationStatus;
import com.wheeler.entity.Notification.NotificationType;
import com.wheeler.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private SmsService smsService;

    public Notification createNotification(Long userId, NotificationType type,
                                               NotificationChannel channel, String content) {
        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setType(type);
        notification.setChannel(channel);
        notification.setContent(content);
        notification.setStatus(NotificationStatus.PENDING);

        return notificationRepository.save(notification);
    }

    public void sendNotification(Long userId, String email, String phoneNumber,
                                    NotificationType type, String content) {
        if (email != null && !email.isEmpty()) {
            createNotification(userId, type, NotificationChannel.EMAIL, content);
            emailService.sendEmail(new EmailRequest(email, type.name(), content));
        }

        if (phoneNumber != null && !phoneNumber.isEmpty()) {
            createNotification(userId, type, NotificationChannel.SMS, content);
            smsService.sendSms(new SmsRequest(phoneNumber, content));
        }
    }

    public List<Notification> getUserNotifications(Long userId) {
        return notificationRepository.findByUserId(userId);
    }

    public void markAsSent(Long notificationId) {
        Notification notification = notificationRepository.findById(notificationId).orElse(null);
        if (notification != null) {
            notification.setStatus(NotificationStatus.SENT);
            notification.setSentAt(LocalDateTime.now());
            notificationRepository.save(notification);
        }
    }
}