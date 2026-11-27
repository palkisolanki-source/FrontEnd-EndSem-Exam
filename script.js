
const tiles = document.querySelectorAll(".tile");

const lightbox = document.getElementById("lightbox");
const bigTile = document.getElementById("bigTile");
const close = document.getElementById("close");

// Loop through all gallery tiles
tiles.forEach(function(tile) {

    // Open lightbox when tile is clicked
    tile.addEventListener("click", function() {

        bigTile.textContent = tile.textContent;

        bigTile.style.background = tile.style.background;

        lightbox.classList.remove("hidden");

    });

});

// Close lightbox using close button
close.addEventListener("click", function() {
    lightbox.classList.add("hidden");
});

// Close when clicking dark background
lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        lightbox.classList.add("hidden");
    }

});

// Close using Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        lightbox.classList.add("hidden");
    }

});
