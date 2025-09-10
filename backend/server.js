require("dotenv").config();
const express = require("express");
const fetch = require("node-fetch");
const ical = require("ical");

const app = express();
const PORT = 3000;

// Replace with your private Google Calendar .ics URLs
const CALENDARS = Object.keys(process.env)
    .filter((k) => k.startsWith("ICS_URL_"))
    .map((k) => process.env[k]);

async function fetchCalendars() {
    let events = [];
    for (let url of CALENDARS) {
        try {
            const res = await fetch(url);
            const text = await res.text();
            const data = ical.parseICS(text);
            for (let k in data) {
                const ev = data[k];
                if (ev.type === "VEVENT") {
                    events.push({
                        id: ev.uid,
                        title: ev.summary,
                        start: ev.start,
                        end: ev.end,
                        location: ev.location || "",
                    });
                }
            }
        } catch (err) {
            console.error("Error fetching", url, err);
        }
    }
    return events;
}

app.get("/api/events", async (req, res) => {
    res.set("Cache-Control", "no-store"); // disables caching
    const events = await fetchCalendars();
    res.json(events);
});

app.use(express.static("public")); // serve Vue build

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
