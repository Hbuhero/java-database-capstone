package com.project.back_end.controllers;

import com.project.back_end.models.Appointment;
import com.project.back_end.services.AppointmentService;
import com.project.back_end.services.Service;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("${api.path}appointment")
public class AppointmentController {

    private final AppointmentService appointmentService;
    private final Service service;

    public AppointmentController(AppointmentService appointmentService, Service service) {
        this.appointmentService = appointmentService;
        this.service = service;
    }

    @GetMapping("/{doctorId}/{date}/{patientName}/{token}")
    public ResponseEntity<Map<String, Object>> getAppointments(
            @PathVariable Long doctorId,
            @PathVariable String date,
            @PathVariable String patientName,
            @PathVariable String token) {
        ResponseEntity<Map<String, Object>> validation = service.validateToken(token, "doctor");
        if (validation != null) return validation;
        return appointmentService.getAppointments(doctorId, date, patientName);
    }

    @PostMapping("/{token}")
    public ResponseEntity<Map<String, Object>> bookAppointment(
            @Valid @RequestBody Appointment appointment,
            @PathVariable String token) {
        Map<String, Object> response = new HashMap<>();
        ResponseEntity<Map<String, Object>> validation = service.validateToken(token, "patient");
        if (validation != null) return validation;

        int valid = service.validateAppointment(appointment.getDoctor().getId(), appointment.getAppointmentTime().toString());
        if (valid == -1) {
            response.put("message", "Invalid doctor ID");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        } else if (valid == 0) {
            response.put("message", "Selected time slot is not available");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }

        int result = appointmentService.bookAppointment(appointment);
        if (result == 1) {
            response.put("message", "Appointment booked successfully");
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        }
        response.put("message", "Failed to book appointment");
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
    }

    @PutMapping("/{token}")
    public ResponseEntity<Map<String, Object>> updateAppointment(
            @Valid @RequestBody Appointment appointment,
            @PathVariable String token) {
        ResponseEntity<Map<String, Object>> validation = service.validateToken(token, "patient");
        if (validation != null) return validation;
        return appointmentService.updateAppointment(appointment);
    }

    @DeleteMapping("/{id}/{token}")
    public ResponseEntity<Map<String, Object>> cancelAppointment(
            @PathVariable Long id,
            @PathVariable String token) {
        ResponseEntity<Map<String, Object>> validation = service.validateToken(token, "patient");
        if (validation != null) return validation;
        return appointmentService.cancelAppointment(id, null);
    }
}
