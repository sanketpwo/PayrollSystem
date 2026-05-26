window.onload = function () {
    loadDashboard();
};

async function loadDashboard() {
    try {
        const empRes = await fetch("/api/employees");
        const employees = await empRes.json();

        document.getElementById("totalEmployees").innerText = employees.length;

        let totalSalary = 0;
        const recentTable = document.getElementById("recentEmployees");

        if (recentTable) {
            recentTable.innerHTML = "";
        }

        employees.forEach(e => {
            totalSalary += Number(e.annualSalary || 0);

            if (recentTable) {
                recentTable.innerHTML += `
                    <tr>
                        <td>${e.firstName || ""} ${e.lastName || ""}</td>
                        <td>${e.department || ""}</td>
                        <td>${e.status || ""}</td>
                    </tr>
                `;
            }
        });

        document.getElementById("totalSalary").innerText = "Rs. " + totalSalary;

        const attRes = await fetch("/api/attendance");
        const attendance = await attRes.json();

        let present = 0;
        let absent = 0;

        attendance.forEach(a => {
            if (a.status === "Present") present++;
            else if (a.status === "Absent") absent++;
        });

        const attendancePercent = attendance.length
            ? Math.round((present / attendance.length) * 100)
            : 0;

        document.getElementById("totalAttendance").innerText = attendancePercent + "%";
    } catch (error) {
        console.log(error);
    }
}
