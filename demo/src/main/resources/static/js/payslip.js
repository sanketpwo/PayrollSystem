const API = "/api/payroll";

async function loadPayrolls() {
    const response = await fetch(API);
    const data = await response.json();
    const select = document.getElementById("payrollSelect");

    if (!select) return;

    select.innerHTML = `<option value="">Select Payroll</option>`;

    data.forEach(p => {
        select.innerHTML += `
            <option value="${p.id}">
                ${p.employee?.firstName || ""} ${p.employee?.lastName || ""} - ${p.month || ""}
            </option>
        `;
    });
}

async function loadPayslip() {
    const id = document.getElementById("payrollSelect").value;

    if (!id) {
        alert("Please select a payroll");
        return;
    }

    const response = await fetch("/api/payslip/" + id);
    const p = await response.json();

    document.getElementById("empName").innerText =
        (p.employee?.firstName || "") + " " + (p.employee?.lastName || "");
    document.getElementById("empDept").innerText = p.employee?.department || "";
    document.getElementById("empPosition").innerText = p.employee?.position || "";
    document.getElementById("payMonth").innerText = p.month || "";
    document.getElementById("presentDays").innerText = p.presentDays ?? 0;
    document.getElementById("absentDays").innerText = p.absentDays ?? 0;
    document.getElementById("basicSalary").innerText = "Rs. " + (p.basicSalary ?? 0);
    document.getElementById("hra").innerText = "Rs. " + (p.hra ?? 0);
    document.getElementById("bonus").innerText = "Rs. " + (p.bonus ?? 0);
    document.getElementById("bonusType").innerText = p.bonusType || "-";
    document.getElementById("bonusAmount").innerText = "Rs. " + (p.bonus ?? 0);
    document.getElementById("allowances").innerText = "Rs. " + (p.allowances ?? 0);
    document.getElementById("tax").innerText = "Rs. " + (p.tax ?? 0);
    document.getElementById("pf").innerText = "Rs. " + (p.pf ?? 0);
    document.getElementById("deductions").innerText = "Rs. " + (p.deductions ?? 0);
    document.getElementById("netSalary").innerText = "Rs. " + (p.netSalary ?? 0);
}

function logout() {
    window.location.href = "/login.html";
}

function downloadPDF() {
    document.title = "Payslip";
    window.print();
}

window.onload = () => {
    loadPayrolls();
};
