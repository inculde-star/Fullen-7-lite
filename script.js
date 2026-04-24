// Swatch selector
document.querySelectorAll('.swatch').forEach(el => {
  el.addEventListener('click', () => {
    document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
    el.classList.add('active');
    el.querySelector('input').checked = true;
  });
});

// Form submit
function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  if (!form.checkValidity()) { form.reportValidity(); return; }
  alert('ขอบคุณค่ะ! ทีมงานจะโทรยืนยันภายใน 24 ชั่วโมง\nกรุณารอรับสาย 02-xxx-xxxx');
}
window.handleSubmit = handleSubmit;

// Stock countdown
(function () {
  const el = document.getElementById('stock');
  if (!el) return;
  let n = 47;
  setInterval(() => {
    if (Math.random() > 0.7 && n > 12) { n--; el.textContent = n; }
  }, 12000);
})();
