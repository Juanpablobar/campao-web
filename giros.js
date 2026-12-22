{
  // Misma medición que la portada: GoatCounter y Microsoft Clarity, sin cookies
  const gc = document.createElement('script');
  gc.async = true;
  gc.src = 'https://gc.zgo.at/count.js';
  gc.dataset.goatcounter = 'https://campao.goatcounter.com/count';
  document.head.append(gc);

  let medir = true;
  try { medir = localStorage.getItem('sin-medicion') !== 't'; } catch {}
  if (medir && location.hostname === 'campao.com.mx') {
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
    const mapa = document.createElement('script');
    mapa.async = true;
    mapa.src = 'https://www.clarity.ms/tag/zx77hz74zs';
    document.head.append(mapa);
  }

  // El botón flotante se oculta donde ya hay otro botón de WhatsApp
  const chat = document.getElementById('chat'), aVista = new Set();
  const vigia = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? aVista.add(e.target) : aVista.delete(e.target)); chat.classList.toggle('oculto', aVista.size > 0); });
  document.querySelectorAll('.portada .acc, #forma, #contacto, footer').forEach(e => vigia.observe(e));
}
