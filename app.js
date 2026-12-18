const searchBox = document.getElementById("searchBox");
const result = document.getElementById("result");

searchBox.addEventListener("input", function () {
  const text = searchBox.value.toLowerCase().trim();
  result.innerHTML = "";

  if (text === "") {
    return;
  }

  const matches = places.filter(function (place) {
    return (
      place.name.toLowerCase().includes(text) ||
      place.keywords.some(function (word) {
        return word.toLowerCase().includes(text);
      })
    );
  });

  if (matches.length === 0) {
    result.innerHTML = "<p>No place found. Try another word.</p>";
    return;
  }

  matches.forEach(function (place) {
    result.innerHTML +=
      '<div class="card">' +
      "<h2>" + place.name + "</h2>" +
      "<p><b>Floor:</b> " + place.floor + "</p>" +
      "<p><b>Landmark:</b> " + place.landmark + "</p>" +
      "<p><b>Steps:</b> " + place.steps + "</p>" +
      "</div>";
  });
});
