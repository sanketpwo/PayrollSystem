package com.example.demo.repository;

import com.example.demo.model.Payroll;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PayrollRepository
        extends JpaRepository<Payroll, Long> {
}