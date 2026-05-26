const API = "http://localhost:8080/api/employees";

async function loadEmployees() {
    const response = await fetch(API);
    const employees = await response.json();
    const table = document.getElementById("employeeTable");

    if (!table) return;

    table.innerHTML = "";

    employees.forEach(emp => {
        table.innerHTML += `
            <tr>
                <td>${emp.firstName || ""} ${emp.lastName || ""}</td>
                <td>${emp.email || ""}</td>
                <td>${emp.department || ""}</td>
                <td>${emp.position || ""}</td>
                <td>Rs. ${emp.annualSalary ?? 0}</td>
                <td>${emp.bonusType || "-"}<br>Rs. ${emp.bonusAmount ?? 0}</td>
                <td>${emp.status || ""}</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="deleteEmployee(${emp.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

async function deleteEmployee(id) {
    await fetch(API + "/" + id, {
        method: "DELETE"
    });

    loadEmployees();
}

window.onload = function () {
    loadEmployees();

    const form = document.getElementById("employeeForm");

    if (form) {
        form.addEventListener("submit", async function(e) {
            e.preventDefault();

            const employee = {
                firstName: document.getElementById("firstName").value,
                lastName: document.getElementById("lastName").value,
                email: document.getElementById("email").value,
                phone: document.getElementById("phone").value,
                department: document.getElementById("department").value,
                position: document.getElementById("position").value,
                joiningDate: document.getElementById("joiningDate").value,
                annualSalary: Number(document.getElementById("annualSalary").value),
                bonusType: document.getElementById("bonusType").value,
                bonusAmount: Number(document.getElementById("bonusAmount").value || 0),
                status: document.getElementById("status").value
            };

            await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(employee)
            });

            form.reset();
            loadEmployees();
        });
    }
};
