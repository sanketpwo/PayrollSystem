package com.example.demo.controller;

import com.example.demo.model.Payroll;
import com.example.demo.repository.PayrollRepository;

import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/payslip")
@CrossOrigin("*")
public class PayslipController {

    private final PayrollRepository payrollRepo;

    public PayslipController(
            PayrollRepository payrollRepo
    ) {
        this.payrollRepo = payrollRepo;
    }

    @GetMapping("/{id}")
    public Payroll getPayslip(
            @PathVariable Long id
    ) {

        Optional<Payroll> payroll =
                payrollRepo.findById(id);

        return payroll.orElse(null);
    }
}