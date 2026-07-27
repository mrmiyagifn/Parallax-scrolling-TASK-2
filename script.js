$(document).ready(function () {
  // Parallax Scroll Effect
  $(window).on('scroll', function () {
    const scrollTop = $(this).scrollTop();

    $('.parallax-layer').each(function () {
      const speed = $(this).data('speed') || 0.2;
      const offset = $(this).offset().top;
      const distance = scrollTop - offset;

      // Apply subtle y-translation relative to scroll position
      if (Math.abs(distance) < $(window).height()) {
        $(this).css({
          transform: `translateY(${distance * speed}px)`,
        });
      }
    });
  });
});
