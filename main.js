(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;

  function onScroll() {
    if (window.scrollY > 500) {
      // Cố định header
      if (!header.classList.contains('site-header--fixed')) {
        header.classList.add('site-header--fixed');
        header.style.position = 'fixed';
        header.style.top = '0';
        header.style.left = '0';
        header.style.right = '0';
        header.style.zIndex = '9999';
        header.style.backgroundColor = '#000';
        header.style.padding = '0 168px';
        header.style.margin = '0px';

      }
    } else {
      // Bỏ cố định header
      if (header.classList.contains('site-header--fixed')) {
        header.classList.remove('site-header--fixed');
        header.style.position = '';
        header.style.top = '';
        header.style.left = '';
        header.style.right = '';
        header.style.zIndex = '';
        header.style.backgroundColor = '';
        header.style.padding = '';
        header.style.margin = '';

      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Kiểm tra trạng thái ban đầu
})();