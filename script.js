
// Select the form and table
const form = document.getElementById("trademarkForm");
const trademarkList = document.getElementById("trademarkList");

// Load saved trademark data
let trademarks = JSON.parse(
    localStorage.getItem("trademarks") || "[]"
);

// Save trademark data
function saveTrademarks() {
    localStorage.setItem("trademarks", JSON.stringify(trademarks));
}

// Calculate remaining days
function calculateDday(deadline) {
    const today = new Date();
    const targetDate = new Date(deadline + "T00:00:00");

    const todayUTC = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const targetUTC = Date.UTC(
        targetDate.getFullYear(),
        targetDate.getMonth(),
        targetDate.getDate()
    );

    return (targetUTC - todayUTC) / (1000 * 60 * 60 * 24);
}

// Determine deadline status
function getStatus(days) {
    if (days <= 7) {
        return "urgent";
    } else if (days <= 30) {
        return "warning";
    } else {
        return "normal";
    }
}

// Format the D-Day label
function formatDday(days) {
    if (days === 0) {
        return "D-Day";
    } else if (days < 0) {
        return "Overdue (" + Math.abs(days) + " days)";
    } else {
        return "D-" + days;
    }
}

// Display trademark records
function renderTrademarks() {
    trademarkList.innerHTML = "";

    // Sort records by deadline
    trademarks.sort(function(a, b) {
        return a.deadline.localeCompare(b.deadline);
    });

    trademarks.forEach(function(item, index) {
        const days = calculateDday(item.deadline);
        const row = document.createElement("tr");

        [
            item.trademark,
            item.country,
            item.deadline,
            formatDday(days)
        ].forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        row.cells[3].className = getStatus(days);

        // Create a delete button
        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            trademarks.splice(index, 1);
            saveTrademarks();
            renderTrademarks();
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);
        trademarkList.appendChild(row);
    });
}

// Add a new trademark
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const trademark = document.getElementById("trademark").value.trim();
    const country = document.getElementById("country").value.trim();
    const deadline = document.getElementById("deadline").value;

    if (!trademark || !country || !deadline) {
        return;
    }

    trademarks.push({
        trademark: trademark,
        country: country,
        deadline: deadline
    });

    saveTrademarks();
    renderTrademarks();
    form.reset();
});

// Display saved records when the page loads
renderTrademarks();
