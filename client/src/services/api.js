const BASE_URL = "http://localhost:3000";

export async function apiRequest(endpoint, { method = "GET", body = null } = {}) {
    const options = {
        method,
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
    };

    if (body) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, options);

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "משהו השתבש בבקשה מול השרת");
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

