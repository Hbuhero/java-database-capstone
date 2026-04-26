package com.project.back_end.services;

import com.project.back_end.models.Admin;
import com.project.back_end.models.Doctor;
import com.project.back_end.models.Patient;
import com.project.back_end.repo.AdminRepository;
import com.project.back_end.repo.DoctorRepository;
import com.project.back_end.repo.PatientRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@org.springframework.stereotype.Service
public class Service {

    private final TokenService tokenService;
    private final AdminRepository adminRepository;
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;
    private final DoctorService doctorService;
    private final PatientService patientService;

    public Service(TokenService tokenService,
                   AdminRepository adminRepository,
                   DoctorRepository doctorRepository,
                   PatientRepository patientRepository,
                   DoctorService doctorService,
                   PatientService patientService) {
        this.tokenService = tokenService;
        this.adminRepository = adminRepository;
        this.doctorRepository = doctorRepository;
        this.patientRepository = patientRepository;
        this.doctorService = doctorService;
        this.patientService = patientService;
    }

    public ResponseEntity<Map<String, Object>> validateToken(String token, String role) {
        Map<String, Object> response = new HashMap<>();
        if (!tokenService.validateToken(token, role)) {
            response.put("message", "Invalid or expired token");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }
        return null; // null = valid
    }

    public ResponseEntity<Map<String, Object>> validateAdmin(Admin admin) {
        Map<String, Object> response = new HashMap<>();
        try {
            Admin found = adminRepository.findByUsername(admin.getUsername());
            if (found == null) {
                response.put("message", "Admin not found");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            }
            if (!found.getPassword().equals(admin.getPassword())) {
                response.put("message", "Invalid password");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            }
            String token = tokenService.generateToken(admin.getUsername());
            response.put("token", token);
            response.put("message", "Login successful");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    public ResponseEntity<Map<String, Object>> filterDoctor(String name, String time, String specialty) {
        Map<String, Object> response = new HashMap<>();
        try {
            List<Doctor> doctors;
            boolean hasName = name != null && !name.isBlank() && !name.equals("null");
            boolean hasTime = time != null && !time.isBlank() && !time.equals("null");
            boolean hasSpecialty = specialty != null && !specialty.isBlank() && !specialty.equals("null");

            if (hasName && hasTime && hasSpecialty) {
                doctors = doctorService.filterDoctorsByNameSpecilityandTime(name, specialty, time);
            } else if (hasName && hasTime) {
                doctors = doctorService.filterDoctorByNameAndTime(name, time);
            } else if (hasName && hasSpecialty) {
                doctors = doctorService.filterDoctorByNameAndSpecility(name, specialty);
            } else if (hasTime && hasSpecialty) {
                doctors = doctorService.filterDoctorByTimeAndSpecility(specialty, time);
            } else if (hasName) {
                doctors = doctorService.findDoctorByName(name);
            } else if (hasTime) {
                doctors = doctorService.filterDoctorsByTime(time);
            } else if (hasSpecialty) {
                doctors = doctorService.filterDoctorBySpecility(specialty);
            } else {
                doctors = doctorService.getDoctors();
            }
            response.put("doctors", doctors);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    public int validateAppointment(Long doctorId, String appointmentTime) {
        try {
            Doctor doctor = doctorRepository.findById(doctorId).orElse(null);
            if (doctor == null) return -1;
            for (String slot : doctor.getAvailableTimes()) {
                String slotStart = slot.split("-")[0].trim();
                if (appointmentTime.contains(slotStart)) return 1;
            }
            return 0;
        } catch (Exception e) {
            return -1;
        }
    }

    public boolean validatePatient(String email, String phone) {
        Patient existing = patientRepository.findByEmailOrPhone(email, phone);
        return existing == null;
    }

    public ResponseEntity<Map<String, Object>> validatePatientLogin(String email, String password) {
        Map<String, Object> response = new HashMap<>();
        try {
            Patient patient = patientRepository.findByEmail(email);
            if (patient == null) {
                response.put("message", "Patient not found");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            }
            if (!patient.getPassword().equals(password)) {
                response.put("message", "Invalid password");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            }
            String token = tokenService.generateToken(email);
            response.put("token", token);
            response.put("patientId", patient.getId());
            response.put("message", "Login successful");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    public ResponseEntity<Map<String, Object>> filterPatient(Long patientId, String condition, String doctorName, String token) {
        boolean hasCondition = condition != null && !condition.isBlank() && !condition.equals("null");
        boolean hasDoctor = doctorName != null && !doctorName.isBlank() && !doctorName.equals("null");

        if (hasCondition && hasDoctor) {
            return patientService.filterByDoctorAndCondition(patientId, doctorName, condition);
        } else if (hasCondition) {
            return patientService.filterByCondition(patientId, condition);
        } else if (hasDoctor) {
            return patientService.filterByDoctor(patientId, doctorName);
        } else {
            return patientService.getPatientAppointment(patientId);
        }
    }
}
