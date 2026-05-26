const API = "/api/payroll";
const GENERATE_API = "/api/payroll/generate";
const EMP_API = "/api/employees";

async function loadEmployees() {
    const response = await fetch(EMP_API);
    const employees = await response.json();
    const select = document.getElementById("employeeSelect");

    if (!select) return;

    select.innerHTML = `<option value="">Select Employee</option>`;

    employees.forEach(emp => {
        select.innerHTML += `
            <option value="${emp.id}">
                ${emp.firstName || ""} ${emp.lastName || ""}
            </option>
        `;
    });
}

async function generatePayroll(event) {
    event.preventDefault();

    const payroll = {
        empId: Number(document.getElementById("employeeSelect").value),
        month: document.getElementById("month").value
    };

    if (!payroll.empId || !payroll.month) {
        alert("Please select employee and month");
        return;
    }

    const response = await fetch(GENERATE_API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payroll)
    });

    if (response.ok) {
        alert("Payroll Generated");
        loadPayroll();
    } else {
        alert("Error generating payroll");
    }
}

async function loadPayroll() {
    const response = await fetch(API);
    const data = await response.json();
    const table = document.getElementById("payrollTable");

    if (!table) return;

    table.innerHTML = "";

    data.forEach(p => {
        table.innerHTML += `
            <tr>
                <td>${p.employee?.firstName || ""} ${p.employee?.lastName || ""}</td>
                <td>${p.month || ""}</td>
                <td>Rs. ${p.basicSalary ?? 0}</td>
                <td>Rs. ${p.hra ?? 0}</td>
                <td>Rs. ${p.bonus ?? 0}</td>
                <td>Rs. ${p.deductions ?? 0}</td>
                <td><strong>Rs. ${p.netSalary ?? 0}</strong></td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="deletePayroll(${p.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

async function deletePayroll(id) {
    await fetch(API + "/" + id, {
        method: "DELETE"
    });

    loadPayroll();
}

function logout() {
    window.location.href = "/login.html";
}

window.onload = () => {
    loadEmployees();
    loadPayroll();
};
