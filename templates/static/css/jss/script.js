```javascript
// Display Current Date
const dateElement = document.getElementById("currentDate");

if (dateElement) {
    dateElement.textContent = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}

// Get chart data from Flask API
fetch("/api/chart-data")
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to load chart data");
        }
        return response.json();
    })
    .then(data => {

        // Monthly Revenue Trend
        new Chart(document.getElementById("revenueChart"), {
            type: "line",
            data: {
                labels: data.monthly_labels,
                datasets: [{
                    label: "Monthly Revenue (₹)",
                    data: data.monthly_values,
                    borderColor: "#60a5fa",
                    backgroundColor: "rgba(96, 165, 250, 0.25)",
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        // Category-wise Revenue
        new Chart(document.getElementById("categoryChart"), {
            type: "doughnut",
            data: {
                labels: data.category_labels,
                datasets: [{
                    data: data.category_values,
                    backgroundColor: [
                        "#3b82f6",
                        "#8b5cf6",
                        "#a78bfa",
                        "#06b6d4"
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        // Top Performing Products
        new Chart(document.getElementById("productChart"), {
            type: "bar",
            data: {
                labels: data.product_labels,
                datasets: [{
                    label: "Product Revenue (₹)",
                    data: data.product_values,
                    backgroundColor: [
                        "#3b82f6",
                        "#6366f1",
                        "#8b5cf6",
                        "#a78bfa",
                        "#06b6d4"
                    ],
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

    })
    .catch(error => {
        console.error("Chart loading error:", error);
    });
```