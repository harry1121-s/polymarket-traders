import axios from 'axios';
import fs from 'fs/promises';

async function fetchAllEvents() {
    //lists all events on Polymarket
    const url = "https://gamma-api.polymarket.com/events?active=true&closed=false&limit=1000";

    try {
        console.log("Fetching events from Polymarket...");
        const response = await axios.get(url);
        const json = response.data;

        await fs.writeFile('PolymarketEvents.json', JSON.stringify(json, null, 2));
        console.log("File 'PolymarketEvents.json' saved successfully.");
        console.log(json.length);
    } catch (error) {
        console.error("An error occurred:", error.message);
    }
}

async function fetchSports() {
    //lists all sports on Polymarket
    const url = "https://gamma-api.polymarket.com/sports";

    try {
        console.log("Fetching sports from Polymarket...");
        const response = await axios.get(url);
        const json = response.data;

        await fs.writeFile('PolymarketSports.json', JSON.stringify(json, null, 2));
        console.log("File 'PolymarketSports.json' saved successfully.");
        console.log(json.length);
    } catch (error) {
        console.error("An error occurred:", error.message);
    }
}

async function fetchTags() {
    //lists all tags on Polymarket
    const url = "https://gamma-api.polymarket.com/tags?limit=1000";

    try {
        console.log("Fetching tags from Polymarket...");
        const response = await axios.get(url);
        const json = response.data;

        await fs.writeFile('PolymarketTags.json', JSON.stringify(json, null, 2));
        console.log("File 'PolymarketTags.json' saved successfully.");
        console.log(json.length);
    } catch (error) {
        console.error("An error occurred:", error.message);
    }
}

async function main() {
    const result1 = await fetchAllEvents();
    const result2 = await fetchSports();
    const result3 = await fetchTags();

    //search particular sports via series_id
    const resp = await axios.get("https://gamma-api.polymarket.com/events?series_id=10345");
    const json = resp.data;
    await fs.writeFile('PolymarketIPL.json', JSON.stringify(json, null, 2));
}

main();
