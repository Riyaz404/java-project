package com.ems.ems_backend.service;

import com.ems.ems_backend.entity.Attendance;
import com.ems.ems_backend.repository.AttendanceRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository repository;

    public AttendanceService(AttendanceRepository repository) {
        this.repository = repository;
    }

    public Attendance checkIn(Long employeeId) {
        Attendance attendance = Attendance.builder()
                .employeeId(employeeId)
                .checkIn(LocalDateTime.now())
                .build();

        return repository.save(attendance);
    }

    public Attendance checkOut(Long employeeId) {
        Attendance attendance = repository
                .findTopByEmployeeIdOrderByCheckInDesc(employeeId)
                .orElseThrow(() -> new RuntimeException("No check-in found"));

        attendance.setCheckOut(LocalDateTime.now());
        return repository.save(attendance);
    }

    public List<Attendance> getAll() {
        return repository.findAll();
    }
}