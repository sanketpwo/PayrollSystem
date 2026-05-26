package com.example.demo.repository;

import com.example.demo.model.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AttendanceRepository
        extends JpaRepository<Attendance, Integer> {

    // FIND ATTENDANCE BY EMPLOYEE ID

    List<Attendance> findByEmployeeId(Long employeeId);

}
