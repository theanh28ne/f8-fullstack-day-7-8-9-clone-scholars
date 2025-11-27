(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;

  // computed margin-top (so placeholder keeps same visual spacing)
  const computedMarginTop = parseFloat(getComputedStyle(header).marginTop) || 0;
  const originalInlineMarginTop = header.style.marginTop || '';
  const originalInlineBackground = header.style.backgroundColor || '';

  let placeholder = null;
  let threshold = header.getBoundingClientRect().top + window.scrollY;

  function createPlaceholder() {
    placeholder = document.createElement('div');
    // include element height + its computed margin-top so layout doesn't jump
    placeholder.style.height = `${header.offsetHeight + computedMarginTop}px`;
    placeholder.style.width = '100%';
    header.parentNode.insertBefore(placeholder, header.nextSibling);
  }

  function removePlaceholder() {
    if (placeholder && placeholder.parentNode) {
      placeholder.parentNode.removeChild(placeholder);
      placeholder = null;
    }
  }

  function fixHeader() {
    if (header.classList.contains('site-header--fixed')) return;
    header.classList.add('site-header--fixed');

    // apply fixed positioning via inline styles (we avoid changing existing CSS file)
    header.style.position = 'fixed';
    header.style.top = '0';
    header.style.left = '0';
    header.style.right = '0';
    header.style.zIndex = '9999';
    header.style.width = '100%';
    // remove margin so fixed header sits flush at top
    header.style.marginTop = '0';
    // add black background only while fixed
    header.style.backgroundColor = '#000';
    header.style.padding = '0 168px';
    createPlaceholder();
  }

  function unfixHeader() {
    if (!header.classList.contains('site-header--fixed')) return;
    header.classList.remove('site-header--fixed');

    // clear inline styles to fall back to original CSS
    header.style.position = '';
    header.style.top = '';
    header.style.left = '';
    header.style.right = '';
    header.style.zIndex = '';
    header.style.width = '';
    // restore previous inline marginTop (if none, CSS margin-top applies)
    header.style.marginTop = originalInlineMarginTop;
    // restore original background (remove the black background)
    header.style.backgroundColor = originalInlineBackground;
    header.style.padding = '';
    removePlaceholder();
  }

  function onScroll() {
    if (window.scrollY > threshold) {
      fixHeader();
    } else {
      unfixHeader();
    }
  }

  function onResize() {
    // recalc trigger point; when fixed, use placeholder position to compute threshold
    threshold = (placeholder ? placeholder.getBoundingClientRect().top : header.getBoundingClientRect().top) + window.scrollY;
    if (placeholder) {
      placeholder.style.height = `${header.offsetHeight + computedMarginTop}px`;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);

  // initial calculation and state
  onResize();
  onScroll();
})();