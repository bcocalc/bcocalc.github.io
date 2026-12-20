// Keep the app mounted even when iOS standalone mode has no browser controls.
export async function openStackup(trigger, url, worker) {
  if (document.querySelector('dialog[data-stackup-reader]')) return;
  const file = new URL(url, document.baseURI);
  let current = Number(new URLSearchParams(file.hash.slice(1)).get('page') || 1);
  file.hash = '';
  const dialog = document.createElement('dialog');
  dialog.dataset.stackupReader = '';
  dialog.setAttribute('aria-label', 'Stack-up PDF');
  dialog.innerHTML = `
    <style>
      dialog[data-stackup-reader][open] {
        position:fixed; inset:0; margin:0; width:100%; height:100%; height:100dvh;
        max-width:none; max-height:none; padding:0; border:0; border-radius:0;
        display:flex; flex-direction:column; overflow:hidden;
        background:#101a29; color:white; font:16px system-ui,sans-serif;
      }
      [data-stackup-reader] header, [data-stackup-reader] nav {
        position:static; display:flex; align-items:center; justify-content:space-between;
        gap:6px; padding:8px max(10px,env(safe-area-inset-right)) 8px max(10px,env(safe-area-inset-left));
        background:#17263b; color:white; flex:none;
      }
      [data-stackup-reader] header {padding-top:calc(8px + env(safe-area-inset-top))}
      [data-stackup-reader] nav {padding-bottom:calc(8px + env(safe-area-inset-bottom))}
      [data-stackup-reader] strong {overflow:hidden; text-overflow:ellipsis; white-space:nowrap}
      [data-stackup-reader] button, [data-stackup-reader] input {
        box-sizing:border-box; flex:none; width:auto; min-width:44px; min-height:44px;
        border:1px solid #657995; border-radius:9px; background:#233957; color:white;
        padding:5px 9px; margin:0; font:600 16px system-ui,sans-serif;
      }
      [data-stackup-reader] button:first-child {background:white;color:#14253a}
      [data-stackup-reader] button:disabled {opacity:.45}
      [data-stackup-reader] input {width:58px; text-align:center; padding:2px; appearance:textfield}
      [data-stackup-reader] input::-webkit-inner-spin-button {appearance:none}
      [data-stackup-reader] form {display:flex; gap:5px; align-items:center; margin:0; white-space:nowrap}
      [data-stackup-reader] section {overflow:auto; overscroll-behavior:contain; flex:1; min-height:0; padding:0; margin:0}
      [data-stackup-reader] canvas {display:block; margin:auto; max-width:none; height:auto}
      [data-stackup-reader] output {display:block; text-align:center; padding:16px}
      [data-stackup-reader] output:empty {display:none}
    </style>
    <header><button type="button" autofocus>× Close</button><strong></strong></header>
    <section><output role="status">Loading PDF…</output></section>
    <nav aria-label="PDF controls">
      <button type="button" aria-label="Previous page" disabled>‹</button>
      <form><input type="number" min="1" inputmode="numeric" aria-label="Page number" disabled> / <span>…</span></form>
      <button type="button" aria-label="Next page" disabled>›</button>
      <button type="button" aria-label="Zoom out" disabled>−</button>
      <button type="button" aria-label="Zoom in" disabled>+</button>
    </nav>`;
  const [close, prev, next, smaller, larger] = dialog.querySelectorAll('button');
  const area = dialog.querySelector('section');
  const status = dialog.querySelector('output');
  const input = dialog.querySelector('input');
  dialog.querySelector('strong').textContent = decodeURIComponent(file.pathname.split('/').pop());
  document.body.append(dialog);
  const root = document.documentElement;
  const overflow = root.style.overflow;
  dialog.showModal();
  root.style.overflow = 'hidden';
  let loading, pdf, task, zoom = 1, sequence = 0;
  close.onclick = () => dialog.close();
  dialog.onclose = () => {
    sequence++;
    task?.cancel();
    loading?.destroy()?.catch(() => {});
    root.style.overflow = overflow;
    dialog.remove();
    trigger.focus({ preventScroll: true });
  };

  async function show(number) {
    if (!pdf || !dialog.open) return;
    if (!Number.isInteger(number) || number < 1 || number > pdf.numPages) {
      input.value = current;
      return;
    }
    const id = ++sequence;
    task?.cancel();
    current = number;
    input.value = number;
    prev.disabled = number === 1;
    next.disabled = number === pdf.numPages;
    smaller.disabled = zoom <= 1;
    larger.disabled = zoom >= 3;
    area.replaceChildren(status);
    status.textContent = 'Loading page ' + number + '…';
    try {
      const page = await pdf.getPage(number);
      if (sequence !== id || !dialog.open) return;
      const unit = page.getViewport({ scale: 1 });
      const width = area.clientWidth * zoom;
      // Bound canvas memory on high-density phones.
      const scale = Math.min(width * Math.min(devicePixelRatio, 2) / unit.width,
        Math.sqrt(8000000 / (unit.width * unit.height)));
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      canvas.style.width = width + 'px';
      canvas.setAttribute('aria-label', 'PDF page ' + number + ' of ' + pdf.numPages);
      task = page.render({ canvasContext: canvas.getContext('2d'), viewport });
      await task.promise;
      if (sequence !== id || !dialog.open) return;
      status.textContent = '';
      area.append(canvas);
      area.scrollTo(0, 0);
      page.cleanup();
    } catch {
      if (sequence === id) status.textContent = 'Page unavailable. Choose another page or close the PDF.';
    }
  }
  prev.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  smaller.onclick = () => { zoom -= 0.5; show(current); };
  larger.onclick = () => { zoom += 0.5; show(current); };
  input.onchange = () => show(input.valueAsNumber);
  input.form.onsubmit = event => { event.preventDefault(); input.blur(); };
  try {
    const lib = await import('./pdf.mjs');
    if (!dialog.open) return;
    lib.GlobalWorkerOptions.workerSrc = worker;
    loading = lib.getDocument({ url: file.href, isEvalSupported: false });
    pdf = await loading.promise;
    if (!dialog.open) return;
    dialog.querySelector('span').textContent = pdf.numPages;
    input.max = pdf.numPages;
    input.disabled = false;
    if (!Number.isInteger(current) || current < 1 || current > pdf.numPages) {
      status.textContent = 'Source page unavailable. Enter a valid page number.';
      return;
    }
    await show(current);
  } catch {
    status.textContent = 'PDF unavailable. Check your connection and try again.';
  }
}
