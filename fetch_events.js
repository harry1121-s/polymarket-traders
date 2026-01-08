async function fetchEvents() {
    const url = "https://gamma-api.polymarket.com/events?active=true&closed=false&limit=5";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const json = await response.json();
        console.log(JSON.stringify(json, null, 2));
    } catch (error) {
        console.error(error.message);
    }
}

fetchEvents();
