let lastPosition = null;
let lastTime = null;

function startTracking() {

  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }

  navigator.geolocation.watchPosition(position => {

    let currentTime = new Date().getTime();

    if (lastPosition !== null) {

      let distance = getDistance(
        lastPosition.latitude,
        lastPosition.longitude,
        position.coords.latitude,
        position.coords.longitude
      );

      let timeDiff = (currentTime - lastTime) / 1000; // seconds

      let speed = (distance / timeDiff) * 3.6; // m/s to km/h

      document.getElementById("speed").innerText =
        "Speed: " + speed.toFixed(2) + " km/h";

      checkSpeed(speed);
    }

    lastPosition = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude
    };

    lastTime = currentTime;

  });

}

function checkSpeed(speed) {
  let limit = document.getElementById("limit").value;

  if (limit && speed > limit) {
    document.getElementById("warning").innerText =
      "⚠️ Slow Down! Overspeeding!";
  } else {
    document.getElementById("warning").innerText = "";
  }
}

function getDistance(lat1, lon1, lat2, lon2) {
  let R = 6371e3;
  let φ1 = lat1 * Math.PI/180;
  let φ2 = lat2 * Math.PI/180;
  let Δφ = (lat2-lat1) * Math.PI/180;
  let Δλ = (lon2-lon1) * Math.PI/180;

  let a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
          Math.cos(φ1) * Math.cos(φ2) *
          Math.sin(Δλ/2) * Math.sin(Δλ/2);

  let c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

  return R * c;
}