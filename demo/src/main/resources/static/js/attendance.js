const EMPLOYEE_API = "http://localhost:8080/api/employees";
const ATTENDANCE_API = "http://localhost:8080/api/attendance";

async function loadEmployees() {
    try {
        const response = await fetch(EMPLOYEE_API);
        const employees = await response.json();
        const dropdown = document.getElementById("employeeSelect");

        if (!dropdown) return;

        dropdown.innerHTML = `<option value="">Select Employee</option>`;

        employees.forEach(emp => {
            dropdown.innerHTML += `
                <option value="${emp.id}">
                    ${emp.firstName || ""} ${emp.lastName || ""}
                </option>
            `;
        });
    } catch (error) {
        console.log(error);
    }
}

async function loadAttendance() {
    try {
        const response = await fetch(ATTENDANCE_API);
        const data = await response.json();
        const table = document.getElementById("attendanceTable");

        if (!table) return;

        table.innerHTML = "";

        data.forEach(item => {
            table.innerHTML += `
                <tr>
                    <td>${item.employee?.firstName || ""} ${item.employee?.lastName || ""}</td>
                    <td>${item.date || ""}</td>
                    <td>${item.status || ""}</td>
                </tr>
            `;
        });
    } catch (error) {
        console.log(error);
    }
}

const form = document.getElementById("attendanceForm");

if (form) {
    form.addEventListener("submit", async function(e) {
        e.preventDefault();

        const attendance = {
            empId: Number(document.getElementById("employeeSelect").value),
            date: document.getElementById("attendanceDate").value,
            status: document.getElementById("attendanceStatus").value
        };

        if (!attendance.empId || !attendance.date || !attendance.status) {
            alert("Please fill all attendance fields");
            return;
        }

        try {
            await fetch(ATTENDANCE_API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(attendance)
            });

            form.reset();
            loadAttendance();
        } catch (error) {
            console.log(error);
        }
    });
}

window.onload = function() {
    loadEmployees();
    loadAttendance();
};
