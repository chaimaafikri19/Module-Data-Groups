const images = [
  "./assets/cute-cat-a.png",
  "./assets/cute-cat-b.jpg",
  "./assets/cute-cat-c.jpg",
];

// Write your code here
const carouselImg = document.getElementById("carousel-img");
const backwardBtn = document.getElementById("backward-btn");
const forwardBtn = document.getElementById("forward-btn");

let currentIndex = 0;

function showImage() {
  carouselImg.src = images[currentIndex];
}

function goForward() {
  // % images.length makes it go back to 0 after the last image
  currentIndex = (currentIndex + 1) % images.length;
  showImage();
}

function goBackward() {
  // + images.length stops the number going below 0
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage();
}

// 1. show the first image when the page loads
showImage();

// 2. buttons
forwardBtn.addEventListener("click", goForward);
backwardBtn.addEventListener("click", goBackward);
