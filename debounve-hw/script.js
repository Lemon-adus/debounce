const input = document.querySelector('.slider_input');
const image = document.querySelector('.slider_image');

function debounce(fn, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn.apply(this, args), delay);
  };
}

function resizeImage(value) {
  image.style.width = value + '%';
}

const debouncedResize = debounce((e) => {
  resizeImage(e.target.value);
}, 100);

input.addEventListener('input', debouncedResize);

