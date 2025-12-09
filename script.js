// Small interactive behaviors: timers, search demo, cart demo, address demo
document.addEventListener('DOMContentLoaded', () => {
  // Deal timers (seconds)
  function startTimer(elId, seconds){
    const el = document.getElementById(elId);
    if(!el) return;
    let s = seconds;
    const interval = setInterval(() => {
      if(s <= 0){ el.textContent = 'Expired'; clearInterval(interval); return; }
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      const sec = s % 60;
      el.textContent = `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}:${sec.toString().padStart(2,'0')}`;
      s--;
    }, 1000);
  }

  startTimer('dealTimer1', 7200); // 2 hours
  startTimer('dealTimer2', 3600); // 1 hour

  // Demo cart behavior
  const addButtons = document.querySelectorAll('.add-to-cart');
  const cartCountEls = [document.getElementById('cart-count'), document.getElementById('floating-count')];
  let cartCount = 0;
  addButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      cartCount++;
      cartCountEls.forEach(el => { if(el) el.textContent = cartCount; });
      btn.textContent = 'Added';
      btn.disabled = true;
      btn.style.opacity = 0.9;
    });
  });

  // Floating cart click
  const floatingCart = document.getElementById('floatingCart');
  if(floatingCart) floatingCart.addEventListener('click', ()=> alert('Cart opened (demo).'));

  // Quick demo: search button
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  if(searchBtn){
    searchBtn.addEventListener('click', () => {
      const q = (searchInput && searchInput.value) ? searchInput.value.trim() : '';
      alert(q ? `Search for: ${q} (demo)` : 'Showing popular items (demo)');
    });
  }
});
