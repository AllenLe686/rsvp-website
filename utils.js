const API_BASE_URL = "https://q8womf8p5d.execute-api.us-east-1.amazonaws.com/";

function formatDate(dateString) {
    if (!dateString) return "Date TBA";
    return new Date(dateString).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

function formatTime(dateString) {
    if (!dateString) return 'Time TBA';
    return new Date(dateString).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
    });
}

function closeModal() {
    document.getElementById("eventModal").style.display = "none";
}

window.onclick = function (event) {
    const modal = document.getElementById("eventModal");
    if (event.target === modal) {
        closeModal();
    }
}

async function apiCall(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
        const data = await response.json();

        if(!response.ok) {
            //Use the backend's error message if available, otherwise use a generic error message
            const errorMessage = data.message || `API error: ${response.status}`;
            throw new Error(errorMessage);
        }
        return data;
    } catch (error) {
        console.error("API call failed:", error);
        throw error;
    }
}