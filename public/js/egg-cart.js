(() => {
  const forms = [...document.querySelectorAll('.egg-add-form')];
  const toast = document.querySelector('[data-cart-toast]');
  const toastMessage = toast && toast.querySelector('[data-cart-toast-message]');
  const cartCount = document.querySelector('[data-cart-count]');

  if (!forms.length || !toast || !toastMessage || !cartCount) return;

  let pending = false;
  let toastTimer;
  let hideTimer;

  const hideToast = () => {
    toast.classList.remove('is-visible');
    window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      if (!toast.classList.contains('is-visible')) toast.hidden = true;
    }, 220);
  };

  const showToast = (message, isError = false) => {
    window.clearTimeout(toastTimer);
    window.clearTimeout(hideTimer);
    toast.hidden = false;
    toast.classList.toggle('is-error', isError);
    toastMessage.textContent = message;
    window.requestAnimationFrame(() => toast.classList.add('is-visible'));
    toastTimer = window.setTimeout(hideToast, isError ? 5500 : 3500);
  };

  toast.querySelector('[data-cart-toast-close]').addEventListener('click', hideToast);

  forms.forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      if (pending) {
        showToast('กำลังเพิ่มสินค้า กรุณารอสักครู่');
        return;
      }

      const button = form.querySelector('button[type="submit"]');
      if (!button || button.disabled) return;

      pending = true;
      const originalLabel = button.textContent;
      button.disabled = true;
      button.textContent = 'กำลังเพิ่ม...';

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new URLSearchParams(new FormData(form)),
        });
        const contentType = response.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          throw new Error('เซิร์ฟเวอร์ตอบกลับไม่ถูกต้อง กรุณาลองใหม่');
        }

        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'เพิ่มสินค้าไม่สำเร็จ');
        if (!Number.isInteger(result.cartCount) || result.cartCount < 0) {
          throw new Error('ไม่สามารถอัปเดตจำนวนสินค้าในตะกร้าได้');
        }

        cartCount.textContent = String(result.cartCount);
        cartCount.classList.remove('is-updated');
        void cartCount.offsetWidth;
        cartCount.classList.add('is-updated');
        showToast(`${form.dataset.productName} เพิ่มเข้าตะกร้าแล้ว`);
      } catch (error) {
        const message = error instanceof TypeError
          ? 'เชื่อมต่อไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง'
          : error.message || 'เพิ่มสินค้าไม่สำเร็จ กรุณาลองใหม่';
        showToast(message, true);
      } finally {
        button.disabled = false;
        button.textContent = originalLabel;
        pending = false;
      }
    });
  });
})();
