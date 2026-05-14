/**
 * Level – Travel Website | main.js
 */

$(function () {

  /* -----------------------------------------------
     1. STICKY NAVBAR ON SCROLL
  ------------------------------------------------ */
  $(window).on('scroll', function () {
    var navbar = $('.level-navbar');
    if ($(this).scrollTop() > 60) {
      navbar.addClass('scrolled');
    } else {
      navbar.removeClass('scrolled');
    }
  });

  /* -----------------------------------------------
     2. SMOOTH SCROLL for nav links
  ------------------------------------------------ */
  $('.nav-link[href^="#"]').on('click', function (e) {
    var target = $(this).attr('href');
    if ($(target).length) {
      e.preventDefault();
      var offset = $(target).offset().top - 60;
      $('html, body').animate({ scrollTop: offset }, 600, 'swing');
      // Close mobile menu
      $('.navbar-collapse').collapse('hide');
    }
  });

  /* -----------------------------------------------
     3. ACTIVE NAV LINK on scroll (spy)
  ------------------------------------------------ */
  var sections = ['#home', '#portfolio', '#blog', '#contact'];
  $(window).on('scroll', function () {
    var scrollPos = $(this).scrollTop() + 80;
    sections.forEach(function (sec) {
      if ($(sec).length) {
        var top    = $(sec).offset().top;
        var bottom = top + $(sec).outerHeight();
        if (scrollPos >= top && scrollPos < bottom) {
          $('.nav-item').removeClass('active');
          $('.nav-item .nav-link[href="' + sec + '"]').closest('.nav-item').addClass('active');
        }
      }
    });
  });

 /* -----------------------------------------------
   PORTFOLIO CAROUSEL
------------------------------------------------ */
var $sliderRow = $('.porfolio-cards .row');
var $cols      = $('.card-displacer');
var totalCols  = $cols.length;
var visible    = 2;
var pIdx       = 0;

function maxIdx() {
  return totalCols - visible;
}

function getCardWidth() {
  return $cols.first().outerWidth(true);
}

function showPortfolioCards(index) {
  if (index < 0)        index = 0;
  if (index > maxIdx()) index = maxIdx();
  pIdx = index;

  var offset = pIdx * getCardWidth();
  $sliderRow.css('transform', 'translateX(-' + offset + 'px)');

  $('.p-carousel-dots .dot').removeClass('active');
  $('.p-carousel-dots .dot[data-slide="' + pIdx + '"]').addClass('active');
}

function portfolioNext() {
  var next = pIdx + 1;
  if (next > maxIdx()) next = 0;
  showPortfolioCards(next);
}

function initSlider() {
  // Inline style overrides the media query position:absolute on card 1
  // so it stays in the flex flow — your CSS rule is untouched
  $cols.css('position', 'relative');

  // Hide dots beyond last valid position
  $('.p-carousel-dots .dot').each(function () {
    $(this).toggle(parseInt($(this).data('slide')) <= maxIdx());
  });

  showPortfolioCards(pIdx);
}

initSlider();

$(window).on('resize', function () {
  showPortfolioCards(pIdx);
});

$('.p-carousel-dots .dot').on('click', function () {
  showPortfolioCards(parseInt($(this).data('slide')));
});

var pTimer = setInterval(portfolioNext, 4000);
$('.porfolio-cards')
  .on('mouseenter', function () { clearInterval(pTimer); })
  .on('mouseleave', function () { pTimer = setInterval(portfolioNext, 4000); });
  
  /* -----------------------------------------------
     5. VIDEO MODAL
  ------------------------------------------------ */
  var $modal    = $('#videoModal');
  var $video    = $('#modalVideo')[0];
  var $playBtn  = $('#playVideoBtn');
  var $closeBtn = $('#closeVideoModal');

  $playBtn.on('click', function () {
    $modal.addClass('active');
    $video.play();
    $('body').css('overflow', 'hidden');
  });

  $closeBtn.on('click', function () {
    closeVideoModal();
  });

  $modal.on('click', function (e) {
    if ($(e.target).is($modal)) {
      closeVideoModal();
    }
  });

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') { closeVideoModal(); }
  });

  function closeVideoModal() {
    $modal.removeClass('active');
    $video.pause();
    $video.currentTime = 0;
    $('body').css('overflow', '');
  }

  /* -----------------------------------------------
     6. SEARCH FORM — date pickers (simple toggling)
  ------------------------------------------------ */
  // Basic placeholder improvement: highlight border on focus
  $('.sf-field input, .sf-field select').on('focus', function () {
    $(this).closest('.sf-field').css('border-color', 'var(--primary)');
  }).on('blur', function () {
    $(this).closest('.sf-field').css('border-color', '');
  });

  /* -----------------------------------------------
     7. CONTACT FORM — basic validation & feedback
  ------------------------------------------------ */
  $('.btn-send').on('click', function (e) {
    e.preventDefault();
    var $btn = $(this);
    var $form = $btn.closest('.contact-form-wrap');
    var name    = $form.find('input[placeholder="Name"]').val().trim();
    var email   = $form.find('input[placeholder="Email"]').val().trim();
    var subject = $form.find('input[placeholder="Subject"]').val().trim();
    var message = $form.find('textarea').val().trim();

    if (!name || !email || !subject || !message) {
      $btn.text('Please fill all fields').css('background', '#888');
      setTimeout(function () {
        $btn.text('Send Message Now').css('background', '');
      }, 2500);
      return;
    }

    // Simulate sending
    $btn.text('Sending...').css('background', '#444');
    setTimeout(function () {
      $btn.text('Message Sent! ✓').css('background', '#27ae60');
      $form.find('.form-ctrl').val('');
      setTimeout(function () {
        $btn.text('Send Message Now').css('background', '');
      }, 3000);
    }, 1200);
  });

  /* -----------------------------------------------
     8. SUBSCRIBE BUTTON feedback
  ------------------------------------------------ */
  $('.btn-subscribe').on('click', function () {
    var $btn = $(this);
    $btn.text('Thank you! ✓').css({ background: 'rgba(255,255,255,0.2)', color: '#fff' });
    setTimeout(function () {
      $btn.text('Subscribe Newsletters').css({ background: '', color: '' });
    }, 3000);
  });

  /* -----------------------------------------------
     9. CHECK AVAILABILITY button feedback
  ------------------------------------------------ */
  $('.btn-check-avail').on('click', function (e) {
    e.preventDefault();
    var $btn = $(this);
    $btn.text('Searching...');
    setTimeout(function () {
      $btn.text('Check Availability');
    }, 2000);
  });

});
