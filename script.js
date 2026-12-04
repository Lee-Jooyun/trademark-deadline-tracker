
// Select the form and table
const form = document.getElementById("trademarkForm");
const trademarkList = document.getElementById("trademarkList");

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

// Add a trademark to the table
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const trademark = document.getElementById("trademark").value.trim();
    const country = document.getElementById("country").value.trim();
    const deadline = document.getElementById("deadline").value;

    if (!trademark || !country || !deadline) {
        return;
    }

    const days = calculateDday(deadline);
    const status = getStatus(days);

    const row = document.createElement("tr");

    [trademark, country, deadline, formatDday(days)].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    row.cells[3].className = status;

    // Create a delete button
    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {
        row.remove();
    });

    actionCell.appendChild(deleteButton);
    row.appendChild(actionCell);

    trademarkList.appendChild(row);

    // Clear the input form
    form.reset();
});
