package com.ems.ems_backend.controller;

import com.ems.ems_backend.entity.Attendance;
import com.ems.ems_backend.service.AttendanceService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "http://localhost:3000")
public class AttendanceController {

    private final AttendanceService service;

    public AttendanceController(AttendanceService service) {
        this.service = service;
    }

    @PostMapping("/checkin/{employeeId}")
    public Attendance checkIn(@PathVariable Long employeeId) {
        return service.checkIn(employeeId);
    }

    @PostMapping("/checkout/{employeeId}")
    public Attendance checkOut(@PathVariable Long employeeId) {
        return service.checkOut(employeeId);
    }

    @GetMapping
    public List<Attendance> getAll() {
        return service.getAll();
    }
}