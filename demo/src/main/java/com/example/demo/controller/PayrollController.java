package com.example.demo.controller;

import com.example.demo.dto.PayrollRequest;
import com.example.demo.model.Attendance;
import com.example.demo.model.Employee;
import com.example.demo.model.Payroll;
import com.example.demo.repository.AttendanceRepository;
import com.example.demo.repository.EmployeeRepository;
import com.example.demo.repository.PayrollRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payroll")
@CrossOrigin("*")
public class PayrollController {

    @Autowired
    private PayrollRepository payrollRepo;

    @Autowired
    private EmployeeRepository employeeRepo;

    @Autowired
    private AttendanceRepository attendanceRepo;

    // GENERATE PAYROLL
    @PostMapping("/generate")
    public Payroll generatePayroll(@RequestBody PayrollRequest request) {

        Employee emp = employeeRepo.findById(request.getEmpId())
                .orElseThrow(() ->
                        new RuntimeException("Employee not found"));

        // GET ATTENDANCE
        List<Attendance> attendanceList =
                attendanceRepo.findByEmployeeId(emp.getId());

        int presentDays = 0;
        int absentDays = 0;

        for (Attendance a : attendanceList) {

            if (a.getStatus().equalsIgnoreCase("Present")) {
                presentDays++;
            } else {
                absentDays++;
            }
        }

        // SALARY CALCULATION
        double basicSalary = emp.getAnnualSalary();

        double hra = basicSalary * 0.10;

        // BONUS FROM EMPLOYEE TABLE
        double bonus = emp.getBonusAmount() != null
                ? emp.getBonusAmount()
                : 0;

        // DEDUCTIONS
        double deductions = absentDays * 500;

        // NET SALARY
        double netSalary =
                basicSalary + hra + bonus - deductions;

        // SAVE PAYROLL
        Payroll payroll = new Payroll();

        payroll.setEmployee(emp);

        payroll.setMonth(request.getMonth());

        payroll.setPresentDays(presentDays);

        payroll.setAbsentDays(absentDays);

        payroll.setBasicSalary(basicSalary);

        payroll.setHra(hra);

        payroll.setBonus(bonus);

        payroll.setBonusType(emp.getBonusType());

        payroll.setAllowances(0.0);

        payroll.setTax(0.0);

        payroll.setPf(0.0);

        payroll.setDeductions(deductions);

        payroll.setNetSalary(netSalary);

        return payrollRepo.save(payroll);
    }

    // GET ALL PAYROLLS
    @GetMapping
    public List<Payroll> getAllPayrolls() {
        return payrollRepo.findAll();
    }

    // DELETE PAYROLL
    @DeleteMapping("/{id}")
    public String deletePayroll(@PathVariable Long id) {

        payrollRepo.deleteById(id);

        return "Payroll Deleted Successfully";
    }
}
