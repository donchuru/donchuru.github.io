(function($) {
  "use strict"; // Start of use strict

  // Smooth scrolling using jQuery easing
  $('a.js-scroll-trigger[href*="#"]:not([href="#"])').click(function() {
    if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
      var target = $(this.hash);
      target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
      if (target.length) {
        $('html, body').animate({
          scrollTop: (target.offset().top)
        }, 1000, "easeInOutExpo");
        return false;
      }
    }
  });

  // Closes responsive menu when a scroll trigger link is clicked
  $('.js-scroll-trigger').click(function() {
    $('.navbar-collapse').collapse('hide');
  });

  // Activate scrollspy to add active class to navbar items on scroll
  $('body').scrollspy({
    target: '#sideNav'
  });

})(jQuery); // End of use strict

// extra functionality
// copy email to clipboard
function copyText() {
  /* Copy selected text into clipboard */
  if (navigator.clipboard){
    navigator.clipboard.writeText("davidochako@gmail.com");
  }
  else{
    alert("Cannot copy to clipboard");
  }
}

// dark mode
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  if (!document.body.classList.contains('dark'))
      document.body.className += ' dark';
}