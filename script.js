// navbar
const openBtn = document.getElementById('menu-open-button');
const closeBtn = document.getElementById('menu-close-button');
const body = document.body;

openBtn.addEventListener('click', () => {
  body.classList.add('show-mobile-menu');
});

closeBtn.addEventListener('click', () => {
  body.classList.remove('show-mobile-menu');
});

// initializa swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
//   responsibe breakpoints
breakpoints: {
    0: {
        slidesPerView: 1
    },
    768: {
        slidesPerView: 2
    },
    1024:{
        slidesPerView: 3
    }
}
});

