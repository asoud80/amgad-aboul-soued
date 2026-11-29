// serach icon

function toggleSearch() {
    var searchInput = document.getElementById('search');
    var closeIcon = document.getElementById('close-icon');
    if (searchInput.classList.contains('d-none')) {
        searchInput.classList.remove('d-none');
        searchInput.classList.add('show');
        closeIcon.classList.remove('d-none');
        searchInput.focus();
    } else {
        searchInput.classList.add('d-none');
        searchInput.classList.remove('show');
        closeIcon.classList.add('d-none');
    }
}

function closeSearch() {
    var searchInput = document.getElementById('search');
    var closeIcon = document.getElementById('close-icon');
    searchInput.classList.add('d-none');
    searchInput.classList.remove('show');
    closeIcon.classList.add('d-none');
}
// ==============================================
/* function to transfer the border to black background when scrolling */
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('search-wrapper');
    if (window.scrollY > 10) { // Adjust 10 to your desired scroll threshold
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

   /* function to remove the border when scrolling */
  window.addEventListener('scroll', function () {
    const navbar = document.getElementById('search-wrapper');
    if (window.scrollY > 50) { // Adjust 50 to your desired scroll threshold
      navbar.classList.add('no-border');
    } else {
      navbar.classList.remove('no-border');
    }
  });

//   ===============================================================================

// Initialize the carousel with custom options
const carousel = new bootstrap.Carousel('#carouselCircles', {
  interval: 3000, // Change slide every 3 seconds
  wrap: true, // Enable looping
  pause: false // Disable pausing on hover
});
// =====================================


const carouselInner = document.querySelector('.carousel-inner');
const carouselItems = document.querySelectorAll('.carousel-item');
let currentIndex = 0;

function showNextSlide() {
  // Remove the 'active' class from the current slide
  carouselItems[currentIndex].classList.remove('active');

  // Move to the next slide
  currentIndex = (currentIndex + 1) % carouselItems.length;

  // Add the 'active' class to the next slide
  carouselItems[currentIndex].classList.add('active');

  // Slide the carousel to the left
  carouselInner.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// Set the first slide as active initially
carouselItems[currentIndex].classList.add('active');

// Set an interval to automatically transition between slides
setInterval(showNextSlide, 3000); // Change 3000 to adjust the delay between slides