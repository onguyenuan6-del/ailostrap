document.addEventListener('DOMContentLoaded', () => {
  const toastEl = document.getElementById('toast');
  const copyButtons = document.querySelectorAll('.copy-btn');
  const downloadTriggers = document.querySelectorAll('.download-trigger');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3200);
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const hash = btn.dataset.hash || '';
      try {
        await navigator.clipboard.writeText(hash);
        btn.textContent = 'Đã sao chép';
        showToast('Đã sao chép mã SHA-256 vào bộ nhớ tạm.');
        setTimeout(() => {
          btn.textContent = 'Sao chép';
        }, 2000);
      } catch {
        showToast('Không thể tự động sao chép, vui lòng chọn mã thủ công.');
      }
    });
  });

  downloadTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const label = btn.dataset.label || 'tệp tin';
      showToast(`Đang bắt đầu tải xuống ${label}...`);
    });
  });
});
