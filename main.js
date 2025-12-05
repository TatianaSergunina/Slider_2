
const swiper = new Swiper(".swiper", {
  slidesPerView: 1,
  spaceBetween: 30,

  // Настройка точек-индикаторов
  pagination: {
    el: ".swiper-pagination",
    clickable: true, // Точки можно нажимать
    dynamicBullets: true, // Динамические точки (удобно для большого количества слайдов)
  },

  // Настройка кнопок навигации
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  // Поддержка свайпов
  grabCursor: true, // Курсор-рука при наведении
});