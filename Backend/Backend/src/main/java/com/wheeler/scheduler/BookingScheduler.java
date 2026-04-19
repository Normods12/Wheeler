package com.wheeler.scheduler;

import com.wheeler.entity.Booking.BookingStatus;
import com.wheeler.entity.MaintenanceRecord;
import com.wheeler.entity.Notification;
import com.wheeler.entity.Notification.NotificationChannel;
import com.wheeler.entity.Notification.NotificationType;
import com.wheeler.entity.Users;
import com.wheeler.repository.BookingRepository;
import com.wheeler.repository.MaintenanceRecordRepository;
import com.wheeler.repository.UserRepo;
import com.wheeler.service.NotificationService;
import com.wheeler.service.SmsService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Component
public class BookingScheduler {

    private static final Logger logger = LoggerFactory.getLogger(BookingScheduler.class);

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private UserRepo userRepository;

    @Autowired
    private MaintenanceRecordRepository maintenanceRecordRepository;

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private SmsService smsService;

    @Scheduled(fixedRate = 3600000)
    public void checkOverdueReturns() {
        logger.info("Running overdue booking check...");

        LocalDateTime threshold = LocalDateTime.now().minusHours(2);

        List<com.wheeler.entity.Booking> overdueBookings = bookingRepository.findAll().stream()
                .filter(b -> b.getStatus() == BookingStatus.CONFIRMED || b.getStatus() == BookingStatus.ACTIVE)
                .filter(b -> b.getEndDate().isBefore(threshold))
                .collect(java.util.stream.Collectors.toList());

        for (com.wheeler.entity.Booking booking : overdueBookings) {
            Users user = userRepository.findById(booking.getUserId()).orElse(null);
            if (user != null && user.getPhoneNumber() != null) {
                smsService.sendOverdueAlert(
                        user.getPhoneNumber(),
                        user.getFirstName(),
                        "vehicle",
                        booking.getId().toString()
                );

                notificationService.createNotification(
                        user.getId(),
                        NotificationType.OVERDUE_ALERT,
                        NotificationChannel.SMS,
                        "Your booking #" + booking.getId() + " is overdue"
                );

                logger.info("Overdue alert sent for booking #{}", booking.getId());
            }
        }

        logger.info("Overdue check complete. Found {} overdue bookings", overdueBookings.size());
    }

    @Scheduled(cron = "0 0 9 * * *")
    public void sendMaintenanceReminders() {
        logger.info("Running maintenance reminder check...");

        LocalDate tomorrow = LocalDate.now().plusDays(1);
        LocalDate tomorrowEnd = tomorrow.plusDays(1);

        List<MaintenanceRecord> upcomingMaintenance = maintenanceRecordRepository.findAll().stream()
                .filter(m -> !m.getIsCompleted())
                .filter(m -> m.getScheduledDate().isAfter(tomorrow) && m.getScheduledDate().isBefore(tomorrowEnd))
                .collect(java.util.stream.Collectors.toList());

        for (MaintenanceRecord record : upcomingMaintenance) {
            logger.info("Maintenance reminder for vehicle {}", record.getVehicleId());
        }

        logger.info("Maintenance check complete. Found {} for tomorrow", upcomingMaintenance.size());
    }
}