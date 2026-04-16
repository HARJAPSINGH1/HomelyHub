
async function forwardGeocode(location) {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}`;

    const response = await fetch(url, {
      headers: {
        "User-Agent": "my-app"
      }
    });

    const data = await response.json();

    if (!data || data.length === 0) {
      throw new Error("Location not found");
    }

    return {
      lat: data[0].lat,
      lng: data[0].lon
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const location = document.getElementById("location").value;

    try {
      const coords = await forwardGeocode(location);

      document.getElementById("lat").value = coords.lat;
      document.getElementById("lng").value = coords.lng;

      e.target.submit();
    } catch (err) {
      alert(err.message);
    }
}