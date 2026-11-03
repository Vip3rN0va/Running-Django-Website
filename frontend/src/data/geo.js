// Single source of truth for the global footprint map.
// Coordinates are verified lat/lng for each city. Country totals are supplied
// country-level event totals (not city-level counts).
// NOTE: "Qatar City" was supplied under UAE; its real-world location is Doha, Qatar.
export const GEO_COUNTRIES = [
  {
    name: "United States",
    color: "#5B8DEF",
    topoName: "United States of America",
    total: 12,
    cities: [
      { name: "Nashville", lat: 36.1627, lng: -86.7816 },
      { name: "Las Vegas", lat: 36.1699, lng: -115.1398 },
      { name: "Chicago", lat: 41.8781, lng: -87.6298 },
      { name: "Miami", lat: 25.7617, lng: -80.1918 },
      { name: "Phoenix", lat: 33.4484, lng: -112.074 },
      { name: "New York", lat: 40.7128, lng: -74.006 },
    ],
  },
  {
    name: "Mexico",
    color: "#E09145",
    topoName: "Mexico",
    total: 1,
    cities: [{ name: "Mexico City", lat: 19.4326, lng: -99.1332 }],
  },
  {
    name: "Italy",
    color: "#6FBF8A",
    topoName: "Italy",
    total: 2,
    cities: [{ name: "Milan", lat: 45.4642, lng: 9.19 }],
  },
  {
    name: "Croatia",
    color: "#B48ADB",
    topoName: "Croatia",
    total: 1,
    cities: [
      { name: "Zagreb", lat: 45.815, lng: 15.9819 },
      { name: "Split", lat: 43.5081, lng: 16.4402 },
      { name: "Dubrovnik", lat: 42.6507, lng: 18.0944 },
    ],
  },
  {
    name: "United Arab Emirates",
    color: "#E50914",
    topoName: "United Arab Emirates",
    total: 28,
    cities: [
      { name: "Dubai", lat: 25.2048, lng: 55.2708 },
      { name: "Abu Dhabi", lat: 24.4539, lng: 54.3773 },
      { name: "Qatar City", lat: 25.2854, lng: 51.531 },
    ],
  },
  {
    name: "Sri Lanka",
    color: "#45C4B0",
    topoName: "Sri Lanka",
    total: 16,
    cities: [
      { name: "Colombo", lat: 6.9271, lng: 79.8612 },
      { name: "Weligama", lat: 5.973, lng: 80.429 },
      { name: "Galle", lat: 6.0535, lng: 80.221 },
    ],
  },
  {
    name: "Thailand",
    color: "#E0659A",
    topoName: "Thailand",
    total: 20,
    cities: [
      { name: "Bangkok", lat: 13.7563, lng: 100.5018 },
      { name: "Phuket", lat: 7.8804, lng: 98.3923 },
      { name: "Koh Samui", lat: 9.512, lng: 100.0136 },
    ],
  },
  {
    name: "Vietnam",
    color: "#D9C14E",
    topoName: "Vietnam",
    total: 2,
    cities: [{ name: "Ho Chi Minh City", lat: 10.8231, lng: 106.6297 }],
  },
  {
    name: "Singapore",
    color: "#5BC8E8",
    topoName: "Singapore",
    total: 2,
    cities: [{ name: "Singapore", lat: 1.3521, lng: 103.8198 }],
  },
  {
    name: "Australia",
    color: "#E07A5F",
    topoName: "Australia",
    total: 1,
    cities: [{ name: "Sydney", lat: -33.8688, lng: 151.2093 }],
  },
  {
    name: "India",
    color: "#A8E063",
    topoName: "India",
    total: 1000,
    cities: [
      { name: "Bombay / Mumbai", lat: 19.076, lng: 72.8777 },
      { name: "Chennai", lat: 13.0827, lng: 80.2707 },
      { name: "Goa", lat: 15.4909, lng: 73.8278 },
    ],
  },
];

export const GEO_TOTAL_EVENTS = GEO_COUNTRIES.reduce((s, c) => s + c.total, 0);
