
var map = L.map('map').setView([16.4130, 120.5945], 15);

L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
  attribution: 'Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ',
  maxZoom: 19
}).addTo(map);

var places = {
  burnham: {
    name: "Burnham Park",
    location: [16.4119, 120.5930],
    description: "A famous park in Baguio City where people can enjoy the nature, ride the boats and chill.",
    image: "burnham.jpg"
  },

  session: {
    name: "Session Road",
    location: [16.4145, 120.5935],
    description: "A street in Baguio City that has various shops, restaurants and even night markets.",
    image: "session.jpg"
  },

  cathedral: {
    name: "Baguio Cathedral",
    location: [16.4141, 120.5960],
    description: "A popular church in Baguio that has great architectural structure.",
    image: "cathedral.png"
  },

  ili: {
    name: "Ili-Likha Artists Village",
    location: [16.4149, 120.5963],
    description: "A beautiful place known for viewing the artistic works and culture of Baguio.",
    image: "ili.jpg"
  },

  sm: {
    name: "SM City Baguio",
    location: [16.4106, 120.5937],
    description: "A popular mall in Baguio where people can hang out, shop and eat.",
    image: "sm.jpg"
  }
};

var markers = {};

Object.keys(places).forEach(function (key) {
  var place = places[key];

  markers[key] = L.marker(place.location).addTo(map);
  markers[key].bindPopup(place.name);
  markers[key].on('click', function () {
    showPlace(key);
  });
});

function showPlace(key) {
  var place = places[key];

  map.setView(place.location, 17);
  map.closePopup();
  markers[key].openPopup();

  document.getElementById("placeName").innerHTML = place.name;
  document.getElementById("description").innerHTML = place.description;
  document.getElementById("placeImage").src = place.image;
  document.getElementById("placeImage").alt = place.name;

  document.querySelectorAll('.place-button').forEach(function (button) {
    button.classList.toggle('active', button.dataset.place === key);
  });
}

var placeButtons = document.querySelectorAll('.place-button');
placeButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    showPlace(button.dataset.place);
  });
});
