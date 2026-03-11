// ============================================================
// partnerHub — Global App Utilities
// ============================================================

$(function () {

  // ── Tooltips ──────────────────────────────────────────────
  const initTooltips = () => {
    $('[data-bs-toggle="tooltip"], [title]').each(function () {
      if (!$(this).data('bs-toggle')) $(this).attr('data-bs-toggle', 'tooltip');
      const t = bootstrap.Tooltip.getInstance(this);
      if (t) t.dispose();
      new bootstrap.Tooltip(this, { trigger: 'hover', boundary: 'window' });
    });
  };
  initTooltips();
  $(document).on('ph:refresh-tooltips', initTooltips);

  // ── Sidebar Toggle ─────────────────────────────────────────
  $('#sidebarToggle').on('click', function () {
    const $wrap = $('#appWrapper');
    $wrap.toggleClass('sidebar-collapsed');
    localStorage.setItem('ph_sidebar', $wrap.hasClass('sidebar-collapsed') ? '1' : '0');
  });
  if (localStorage.getItem('ph_sidebar') === '1') $('#appWrapper').addClass('sidebar-collapsed');

  // ── Active Nav Link ────────────────────────────────────────
  const page = location.pathname.split('/').pop() || 'index.html';
  $('.ph-nav-link').each(function () {
    const href = $(this).attr('href');
    if (href && href.includes(page)) $(this).addClass('active');
  });

  // ── Toast System ───────────────────────────────────────────
  if (!$('#ph-toast-container').length) {
    $('body').append('<div id="ph-toast-container" aria-live="polite" aria-atomic="true"></div>');
  }

  window.phToast = (msg, type = 'success', duration = 4000) => {
    const icons = { success: 'bi-check-circle-fill', error: 'bi-x-circle-fill', warning: 'bi-exclamation-triangle-fill', info: 'bi-info-circle-fill' };
    const colors = { success: '#10B981', error: '#EF4444', warning: '#F59E0B', info: '#0EA5E9' };
    const id = 'toast-' + Date.now();
    const html = `
      <div id="${id}" class="ph-toast ph-toast-${type}" role="alert">
        <i class="bi ${icons[type] || icons.info} me-2" style="color:${colors[type]};font-size:1.1rem;"></i>
        <span class="toast-msg">${msg}</span>
        <button class="ph-toast-close" onclick="$('#${id}').remove()"><i class="bi bi-x"></i></button>
      </div>`;
    $('#ph-toast-container').append(html);
    const $t = $('#' + id);
    requestAnimationFrame(() => $t.addClass('show'));
    setTimeout(() => { $t.removeClass('show'); setTimeout(() => $t.remove(), 300); }, duration);
  };

  // ── Confirm Dialog ─────────────────────────────────────────
  window.phConfirm = (msg, title = 'Confirm Action') => {
    return new Promise(resolve => {
      const id = 'confirm-' + Date.now();
      const html = `
        <div class="modal fade" id="${id}" tabindex="-1">
          <div class="modal-dialog modal-dialog-centered modal-sm">
            <div class="modal-content ph-confirm-modal">
              <div class="modal-body text-center p-4">
                <div class="confirm-icon mb-3"><i class="bi bi-question-circle"></i></div>
                <h6 class="fw-700 mb-2">${title}</h6>
                <p class="text-muted small mb-0">${msg}</p>
              </div>
              <div class="modal-footer border-0 justify-content-center gap-2 pb-4 pt-0">
                <button class="btn btn-outline-secondary btn-sm px-4" data-bs-dismiss="modal">Cancel</button>
                <button class="btn btn-danger btn-sm px-4" id="${id}-ok">Yes, Proceed</button>
              </div>
            </div>
          </div>
        </div>`;
      $('body').append(html);
      const modal = new bootstrap.Modal($('#' + id)[0]);
      modal.show();
      $('#' + id + '-ok').on('click', () => { modal.hide(); resolve(true); });
      $('#' + id).on('hidden.bs.modal', function () { $(this).remove(); resolve(false); });
    });
  };

  // ── Global Search Shortcut ─────────────────────────────────
  $(document).on('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      $('#globalSearch').focus();
    }
  });

  // ── Page Loader ────────────────────────────────────────────
  $(window).on('load', function () {
    setTimeout(() => {
      $('#pageLoader').fadeOut(300);
      $('.ph-page-content').addClass('page-loaded');
    }, 250);
  });

  // ── Animated counters ──────────────────────────────────────
  window.animateCounter = ($el, end, duration = 1200) => {
    let start = 0;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { clearInterval(timer); $el.text(end.toLocaleString()); return; }
      $el.text(start.toLocaleString());
    }, 16);
  };

  // ── Format helpers ─────────────────────────────────────────
  window.phDate = (str) => {
    if (!str) return '—';
    const d = new Date(str);
    return d.toLocaleDateString('en-AE', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  window.phStatusBadge = (status) => {
    const cfg = PH.statusConfig[status];
    if (!cfg) return `<span class="ph-badge">${status}</span>`;
    return `<span class="ph-badge ${cfg.cls}"><i class="bi ${cfg.icon} me-1"></i>${cfg.label}</span>`;
  };

  // ── Cart badge count ───────────────────────────────────────
  window.updateCartBadge = () => {
    const count = PH.cart.reduce((s, i) => s + i.qty, 0);
    $('.cart-badge').text(count).toggle(count > 0);
  };
  updateCartBadge();

  // ── Export to CSV ──────────────────────────────────────────
  window.exportCSV = (data, filename) => {
    if (!data.length) { phToast('No data to export', 'warning'); return; }
    const cols = Object.keys(data[0]);
    const rows = [cols.join(','), ...data.map(r => cols.map(c => `"${(r[c]||'').toString().replace(/"/g,'""')}"`).join(','))];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
    phToast(`Exported ${data.length} records to ${filename}`, 'success');
  };

  // ── Debounce ───────────────────────────────────────────────
  window.phDebounce = (fn, delay = 300) => {
    let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
  };

});
