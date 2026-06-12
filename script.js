
const map = L.map('map').setView([51.505, -0.09], 13); 

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19
}).addTo(map);

let items = [
  { name: "Key", icon: "🔑", lat: 51.505, lng: -0.09, status: "Available", marker: null },
  { name: "Bag", icon: "🎒", lat: 51.51, lng: -0.1, status: "Missing", marker: null },
  { name: "Wallet", icon: "💼", lat: 51.508, lng: -0.08, status: "Available", marker: null }
];

const findySound = document.getElementById('findySound');

function displayItems() {
  const container = document.getElementById('itemsContainer');
  container.innerHTML = "";

  items.forEach((item, index) => {
    
    const itemDiv = document.createElement('div');
    itemDiv.className = 'item';
    itemDiv.innerHTML = `
      <div class="item-info">
        <span class="item-icon">${item.icon}</span>
        <span class="item-name">${item.name}</span>
        <span class="item-status ${item.status === "Available" ? "available" : "missing"}">${item.status}</span>
      </div>
      <div class="item-buttons">
        <button class="track-btn" onclick="trackItem(${index})">Track</button>
        <button class="report-btn" onclick="reportItem(${index})">Report</button>
        <button class="track-btn" onclick="playSound()">Sound</button>
      </div>
    `;
    container.appendChild(itemDiv);

    if(item.marker){
      map.removeLayer(item.marker);
    }
    item.marker = L.marker([item.lat, item.lng]).addTo(map)
      .bindPopup(`${item.name} - ${item.status}`);
  });
}

function trackItem(index) {
  items[index].lat += (Math.random() - 0.5) * 0.01;
  items[index].lng += (Math.random() - 0.5) * 0.01;
  items[index].status = Math.random() > 0.3 ? "Available" : "Missing";
  displayItems();
  map.setView([items[index].lat, items[index].lng], 15); 
}

function reportItem(index) {
  alert(`You reported "${items[index].name}" as missing.`);
  items[index].status = "Missing";
  displayItems();
}

function addItem() {
  const name = document.getElementById('newItemName').value.trim();
  const icon = document.getElementById('newItemIcon').value;
  if(name === "") {
    alert("Please enter an item name.");
    return;
  }
  const lat = 51.505 + (Math.random() - 0.5) * 0.02;
  const lng = -0.09 + (Math.random() - 0.5) * 0.02;
  items.push({ name, icon, lat, lng, status: "Missing", marker: null });
  document.getElementById('newItemName').value = "";
  displayItems();
}

function playSound() {
  findySound.currentTime = 0;
  findySound.play();
}

displayItems();