package com.example.demo.controller;

import com.example.demo.dto.AttendanceRequest;
import com.example.demo.model.Attendance;
import com.example.demo.model.Employee;
import com.example.demo.repository.AttendanceRepository;
import com.example.demo.repository.EmployeeRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin("*")
public class AttendanceController {

    @Autowired
    private AttendanceRepository attendanceRepo;

    @Autowired
    private EmployeeRepository employeeRepo;

    // ================= GET ALL =================

    @GetMapping
    public List<Attendance> getAttendance(){

        return attendanceRepo.findAll();
    }

    // ================= SAVE =================

    @PostMapping
    public Attendance saveAttendance(
            @RequestBody AttendanceRequest request){

        System.out.println(request.getEmpId());

        Employee employee =
                employeeRepo.findById(
                        request.getEmpId()
                ).orElseThrow();

        Attendance attendance =
                new Attendance();

        attendance.setEmployee(employee);

        attendance.setDate(
                request.getDate()
        );

        attendance.setStatus(
                request.getStatus()
        );

        return attendanceRepo.save(attendance);
    }
}