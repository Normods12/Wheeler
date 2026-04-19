package com.wheeler.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.time.LocalDateTime;

public class ValidDateRangeValidator implements ConstraintValidator<ValidDateRange, Object> {

    @Override
    public boolean isValid(Object value, ConstraintValidatorContext context) {
        if (value == null) {
            return true;
        }

        try {
            java.lang.reflect.Method startDateMethod = value.getClass().getMethod("getStartDate");
            java.lang.reflect.Method endDateMethod = value.getClass().getMethod("getEndDate");

            Object startDateValue = startDateMethod.invoke(value);
            Object endDateValue = endDateMethod.invoke(value);

            if (startDateValue == null || endDateValue == null) {
                return true;
            }

            LocalDateTime startDate = (LocalDateTime) startDateValue;
            LocalDateTime endDate = (LocalDateTime) endDateValue;

            return endDate.isAfter(startDate);

        } catch (Exception e) {
            return true;
        }
    }
}