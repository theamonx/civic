// Initialize map
const map = L.map('map').setView([28.6139, 77.2090], 13); // Default: New Delhi

// Load tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Sample data (would come from backend)
const issues = [
  { id: 1, type: "pothole", title: "Huge pothole", lat: 28.61, lng: 77.20, status: "In-Progress" },
  { id: 2, type: "streetlight", title: "Broken streetlight", lat: 28.62, lng: 77.21, status: "Acknowledged" },
  { id: 3, type: "trash", title: "Overflowing trash bin", lat: 28.615, lng: 77.218, status: "Submitted" },
];

let markers = [];

// Function to render markers
function renderMarkers(filterType = "all") {
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  issues.filter(issue => filterType === "all" || issue.type === filterType)
    .forEach(issue => {
      const marker = L.marker([issue.lat, issue.lng]).addTo(map);

      marker.bindPopup(`
        <div class="p-2 text-sm">
          <h3 class="font-bold text-green-700">${issue.title}</h3>
          <p class="text-gray-600">Type: ${issue.type}</p>
          <p class="text-gray-600">Status: <b>${issue.status}</b></p>
          <button onclick="upvote(${issue.id})" class="btn-green text-xs mt-1">👍 Upvote</button>
          <button onclick="subscribe(${issue.id})" class="btn-red text-xs mt-1">🔔 Subscribe</button>
        </div>
      `);

      markers.push(marker);
    });
}

// Upvote & Subscribe (demo only)
function upvote(id) {
  alert(`You upvoted issue #${id}`);
}
function subscribe(id) {
  alert(`Subscribed to updates for issue #${id}`);
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMarkers(btn.dataset.type);
  });
});

// First render
renderMarkers();
