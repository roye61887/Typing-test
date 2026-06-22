const PASSWORD = "TIT@2026";

const loginBtn = document.getElementById("adminLoginBtn");
const adminPanel = document.getElementById("adminPanel");
const adminLogin = document.getElementById("adminLogin");
const resultTable = document.getElementById("resultTable");

let results = JSON.parse(localStorage.getItem("results")) || [];

// Admin Login
if (loginBtn) {
    loginBtn.addEventListener("click", () => {

        const pass = document.getElementById("adminPassword").value;

        if (pass === PASSWORD) {

            adminLogin.style.display = "none";
            adminPanel.style.display = "block";

            loadDashboard();
            loadResults();

        } else {
            alert("Wrong Password");
        }

    });
}

// Dashboard Cards
function loadDashboard() {

    document.getElementById("totalUsers").textContent = results.length;
    document.getElementById("totalTests").textContent = results.length;

    let avgSpeed = 0;

    if (results.length > 0) {
        avgSpeed = results.reduce((sum, r) =>
            sum + Number(r.speed), 0) / results.length;
    }

    document.getElementById("avgSpeed").textContent =
        Math.round(avgSpeed);

    let bestAcc = 0;

    results.forEach(r => {
        if (Number(r.accuracy) > bestAcc) {
            bestAcc = Number(r.accuracy);
        }
    });

    document.getElementById("bestAccuracy").textContent =
        bestAcc + "%";
}

// Load Results Table
function loadResults(data = results) {

    resultTable.innerHTML = "";

    data.forEach((item, index) => {

        resultTable.innerHTML += `
        <tr>
            <td>${item.date}</td>
            <td>${item.name}</td>
            <td>${item.mobile}</td>
            <td>${item.time}</td>
            <td>${item.speed}</td>
            <td>${item.accuracy}%</td>
            <td>${item.mistakes}</td>
            <td>
                <button
                    class="delete-btn"
                    onclick="deleteResult(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;

    });

}

// Delete Result
function deleteResult(index) {

    if (confirm("Delete this result?")) {

        results.splice(index, 1);

        localStorage.setItem(
            "results",
            JSON.stringify(results)
        );

        loadDashboard();
        loadResults();
    }
}

// Search Function
const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const filtered = results.filter(item =>
            item.name.toLowerCase().includes(value) ||
            item.mobile.includes(value)
        );

        loadResults(filtered);

    });

}

// Filter Function
const filterSelect = document.getElementById("filterSelect");

if (filterSelect) {

    filterSelect.addEventListener("change", function () {

        let temp = [...results];

        if (this.value === "speed") {

            temp.sort((a, b) =>
                Number(b.speed) - Number(a.speed)
            );

        }

        if (this.value === "accuracy") {

            temp.sort((a, b) =>
                Number(b.accuracy) - Number(a.accuracy)
            );

        }

        if (this.value === "latest") {

            temp.reverse();

        }

        loadResults(temp);

    });

}

// Export CSV
const exportBtn = document.getElementById("exportBtn");

if (exportBtn) {
    exportBtn.addEventListener("click", exportCSV);
}

function exportCSV() {

    let csv =
        "Date,Name,Mobile,Time,Speed,Accuracy,Mistakes\n";

    results.forEach(item => {

        csv += `${item.date},${item.name},${item.mobile},${item.time},${item.speed},${item.accuracy},${item.mistakes}\n`;

    });

    const blob = new Blob(
        [csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "typing_results.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

}