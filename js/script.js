/* script.js */
/* Small interactive behaviors:
   - Sidebar toggle (mobile)
   - Color selection swaps main image
   - Add to cart increments cart counter (global)
   - Quantity controls
   - Add mini product buttons add 1 to cart
*/

(() => {
  const sidebar = document.getElementById('sidebar');
  const hamburger = document.getElementById('hamburger');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const colorDots = document.querySelectorAll('.color-dot');
  const mainImg = document.getElementById('mainProductImg');
  const addToCartBtn = document.getElementById('addToCart');
  const buyNowBtn = document.getElementById('buyNow');
  const cartCountEl = document.getElementById('cartCount');
  const qtyInput = document.getElementById('qtyInput');
  const decreaseBtn = document.querySelector('.decrease');
  const increaseBtn = document.querySelector('.increase');
  const addMiniBtns = document.querySelectorAll('.add-mini');

  let cartCount = 0;

  // Sidebar toggle for mobile
  hamburger && hamburger.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });
  sidebarToggle && sidebarToggle.addEventListener('click', () => {
    // collapse sidebar to icons-only by toggling a class on body
    document.body.classList.toggle('sidebar-collapsed');
    // rotate arrow
    sidebarToggle.querySelector('i').classList.toggle('bx-chevron-right');
  });

  // Color selection -> swap image
  colorDots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      colorDots.forEach(d => d.classList.remove('selected'));
      dot.classList.add('selected');
      const img = dot.dataset.img;
      if (img && mainImg) mainImg.src = img;
    });
  });

  // Quantity controls
  decreaseBtn.addEventListener('click', () => {
    qtyInput.value = Math.max(1, Number(qtyInput.value) - 1);
  });
  increaseBtn.addEventListener('click', () => {
    qtyInput.value = Math.max(1, Number(qtyInput.value) + 1);
  });

  // Add to cart
  function addToCart(n = 1) {
    cartCount = cartCount + n;
    cartCountEl.textContent = cartCount;
    // little feedback
    addToCartBtn.textContent = 'Added ✓';
    setTimeout(()=> addToCartBtn.textContent = 'Add to cart', 1000);
  }

  addToCartBtn.addEventListener('click', () => {
    const n = Math.max(1, Number(qtyInput.value) || 1);
    addToCart(n);
  });

  buyNowBtn.addEventListener('click', () => {
    const n = Math.max(1, Number(qtyInput.value) || 1);
    addToCart(n);
    alert('Proceeding to checkout with ' + n + ' item(s). (Demo only)');
  });

  addMiniBtns.forEach(b => {
    b.addEventListener('click', () => addToCart(1));
  });

  // Close sidebar when clicking outside on mobile
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 600) {
      if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    }
  });
})();
