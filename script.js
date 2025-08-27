 var swiper = new Swiper('.swiper-container', {
    slidesPerView: 3,       
    spaceBetween: 30,       
    loop: true,             
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      0: { slidesPerView: 1 }, 
      768: { slidesPerView: 2 },   
      1024: { slidesPerView: 3 } 
    }
  });

  document.querySelectorAll('.navbar-nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      let target = document.querySelector(this.getAttribute('href'));
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: 'smooth'
      });
    });
  });

  window.addEventListener("load", function(){
  setTimeout(function(){ // extra delay before hiding
    document.getElementById("preloader").style.opacity = "0"; // fade-out
    setTimeout(function(){
      document.getElementById("preloader").style.display = "none"; // remove after fade
    }, 500); // match transition time in CSS
  }, 2000); // 2 seconds extra delay after page load
});