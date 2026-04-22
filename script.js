// Small random floating effect
const boxes = document.querySelectorAll('.payment-box, .users-box');

boxes.forEach(box => {
  setInterval(() => {
    box.style.transform = `translateY(${Math.random() * 10}px)`;
  }, 3000);
});
