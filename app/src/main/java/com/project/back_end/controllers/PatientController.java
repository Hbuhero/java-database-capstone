package com.project.back_end.controllers;

import com.project.back_end.DTO.Login;
import com.project.back_end.models.Patient;
import com.project.back_end.services.PatientService;
import com.project.back_end.services.Service;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("${api.path}patient")
public class PatientController {

    private final PatientService patientService;
    private final Service service;

    public PatientController(PatientService patientService, Service service) {
        this.patientService = patientService;
        this.service = service;
    }

    @GetMapping("/{token}")
    public ResponseEntity<Map<String, Object>> getPatient(@PathVariable String token) {
        ResponseEntity<Map<String, Object>> validation = service.validateToken(token, "patient");
        if (validation != null) return validation;
        return patientService.getPatientDetails(token);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> createPatient(@Valid @RequestBody Patient patient) {
        Map<String, Object> response = new HashMap<>();
        if (!service.validatePatient(patient.getEmail(), patient.getPhone())) {
            response.put("message", "Patient with this email or phone already exists");
            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
        }
        int result = patientService.createPatient(patient);
        if (result == 1) {
            response.put("message", "Patient registered successfully");
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        }
        response.put("message", "Failed to register patient");
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Login login) {
        return service.validatePatientLogin(login.getEmail(), login.getPassword());
    }

    @GetMapping("/appointments/{patientId}/{token}/{role}")
    public ResponseEntity<Map<String, Object>> getPatientAppointment(
            @PathVariable Long patientId,
            @PathVariable String token,
            @PathVariable String role) {
        ResponseEntity<Map<String, Object>> validation = service.validateToken(token, role);
        if (validation != null) return validation;
        return patientService.getPatientAppointment(patientId);
    }

    @GetMapping("/filter/{patientId}/{condition}/{name}/{token}")
    public ResponseEntity<Map<String, Object>> filterPatientAppointment(
            @PathVariable Long patientId,
            @PathVariable String condition,
            @PathVariable String name,
            @PathVariable String token) {
        ResponseEntity<Map<String, Object>> validation = service.validateToken(token, "patient");
        if (validation != null) return validation;
        return service.filterPatient(patientId, condition, name, token);
    }
}
