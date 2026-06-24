(function () {
  var track = document.getElementById('bookTrack');
  if (!track) return;

  var pages = [
    './assets/images/book/page-1.png',
    './assets/images/book/page-2.png',
    './assets/images/book/page-3.png',
    './assets/images/book/page-4.png',
    './assets/images/book/page-5.png',
    './assets/images/book/page-6.png',
    './assets/images/book/page-7.png',
    './assets/images/book/page-8.png',
    './assets/images/book/page-9.png'
  ];

  var currentIndex = 0;
  var slides = [];
  var isAnimating = false;
  var isWide = window.matchMedia('(min-width: 701px)').matches;
  var animMs = 280;

  pages.forEach(function (src, i) {
    var slide = document.createElement('div');
    slide.className = 'book-carousel__slide';
    slide.innerHTML = '<img src="' + src + '" alt="Страница ' + (i + 1) + '">';
    track.appendChild(slide);
    slides.push(slide);
  });

  var prevBtn = document.getElementById('bookPrev');
  var nextBtn = document.getElementById('bookNext');

  function getPrevIndex() {
    return (currentIndex - 1 + pages.length) % pages.length;
  }

  function getNextIndex() {
    return (currentIndex + 1) % pages.length;
  }

  function clearAnimClasses(slide) {
    slide.classList.remove(
      'book-carousel__slide--out',
      'book-carousel__slide--out-prev',
      'book-carousel__slide--in',
      'book-carousel__slide--in-prev',
      'book-carousel__slide--in-visible'
    );
  }

  function updateSlides() {
    isWide = window.matchMedia('(min-width: 701px)').matches;

    var prevIdx = getPrevIndex();
    var nextIdx = getNextIndex();

    slides.forEach(function (slide, i) {
      if (slide.classList.contains('book-carousel__slide--active') &&
          (slide.classList.contains('book-carousel__slide--out') ||
           slide.classList.contains('book-carousel__slide--out-prev'))) {
        return;
      }

      clearAnimClasses(slide);
      slide.className = 'book-carousel__slide';

      if (i === currentIndex) {
        slide.classList.add('book-carousel__slide--active');
      } else if (isWide && i === prevIdx) {
        slide.classList.add('book-carousel__slide--prev');
      } else if (isWide && i === nextIdx) {
        slide.classList.add('book-carousel__slide--next');
      }
    });
  }

  function goTo(index, direction) {
    if (isAnimating) return;

    var nextIndex = ((index % pages.length) + pages.length) % pages.length;
    if (nextIndex === currentIndex) return;

    if (!isWide || !direction) {
      currentIndex = nextIndex;
      updateSlides();
      return;
    }

    isAnimating = true;
    var outgoing = slides[currentIndex];
    var isNext = direction === 1;

    outgoing.classList.add(isNext ? 'book-carousel__slide--out' : 'book-carousel__slide--out-prev');

    setTimeout(function () {
      clearAnimClasses(outgoing);
      outgoing.className = 'book-carousel__slide';

      currentIndex = nextIndex;
      updateSlides();

      var incoming = slides[currentIndex];
      incoming.classList.add(isNext ? 'book-carousel__slide--in' : 'book-carousel__slide--in-prev');
      void incoming.offsetWidth;
      incoming.classList.add('book-carousel__slide--in-visible');

      setTimeout(function () {
        clearAnimClasses(incoming);
        isAnimating = false;
      }, animMs);
    }, animMs);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      goTo(currentIndex - 1, -1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      goTo(currentIndex + 1, 1);
    });
  }

  window.addEventListener('resize', function () {
    if (!isAnimating) {
      slides.forEach(clearAnimClasses);
      updateSlides();
    }
  });

  updateSlides();
})();
