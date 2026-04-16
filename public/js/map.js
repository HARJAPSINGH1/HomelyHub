console.log("map.js loaded");

const mapDiv = document.getElementById("map");

// Stop if no map div
if (!mapDiv) {
    console.log("No map div found");
} else {

    // Default coords
    const defaultCoords = [30.8230, 75.1734];

    // Create map
    const map = L.map('map').setView(defaultCoords, 13);

    // Tile layer (MANDATORY)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
    }).addTo(map);

    console.log("Map created");

    // Try parsing listing (safe)
    try {
        if (mapDiv.dataset.listing) {
            const listing = JSON.parse(mapDiv.dataset.listing);

            if (listing.geometry && listing.geometry.coordinates) {
                const [lng, lat] = listing.geometry.coordinates;
                const coords = [lat, lng];

                map.setView(coords, 13);

                L.marker(coords)
                    .addTo(map)
                    .bindPopup(listing.title)
                    .openPopup();

                console.log("Marker added");
            } else {
                console.log("No geometry → default map only");
            }
        } else {
            console.log("No listing data → default map");
        }
    } catch (err) {
        console.error("JSON parse error:", err);
    }

    // Fix rendering
    setTimeout(() => {
        map.invalidateSize();
    }, 200);
}