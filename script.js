// Nav scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveTab();
});

// Mobile menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
function closeMobile() { mobileMenu.classList.remove('open'); }

// Bottom nav active tab
const sections = ['home', 'collection', 'about', 'contact'];
function setTab(id) {
  sections.forEach(s => {
    const el = document.getElementById('bn-' + s);
    if (el) el.classList.toggle('active', s === id);
  });
}

function updateActiveTab() {
  const scrollY = window.scrollY + window.innerHeight / 2;
  for (let i = sections.length - 1; i >= 0; i--) {
    const sec = document.getElementById(sections[i]);
    if (sec && sec.offsetTop <= scrollY) {
      setTab(sections[i]);
      break;
    }
  }
}

// WhatsApp order redirect
function orderProduct(name, price) {
  const msg = `Hello! I'm interested in ordering:\n\n*${name}*\nPrice: ${price}\n\nCould you please share more details? 🛍️`;
  window.open(`https://wa.me/919712629989?text=${encodeURIComponent(msg)}`, '_blank');
}

// Smooth reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.product-card, .why-card, .step, .contact-card, .value-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// PWA install prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  showInstallBanner();
});

function showInstallBanner() {
  const banner = document.createElement('div');
  banner.id = 'install-banner';
  banner.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;flex:1">
      <img src="icon-192.png" width="36" height="36" style="border-radius:8px" alt="Seerat" />
      <div>
        <strong style="font-size:14px;color:#1A0A0F">Add Seerat to Home Screen</strong>
        <p style="font-size:12px;color:#6B5560;margin-top:2px">Shop kurtis faster, like an app</p>
      </div>
    </div>
    <button id="install-btn" style="background:#8B1A4A;color:white;border:none;padding:8px 16px;border-radius:20px;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap">Install</button>
    <button id="dismiss-btn" style="background:none;border:none;color:#6B5560;font-size:20px;cursor:pointer;padding:0 4px;line-height:1">&times;</button>
  `;
  Object.assign(banner.style, {
    position: 'fixed', bottom: '80px', left: '12px', right: '12px',
    background: 'white', borderRadius: '16px', padding: '14px 16px',
    display: 'flex', alignItems: 'center', gap: '12px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.15)', zIndex: '300',
    animation: 'slideUp 0.4s ease'
  });

  const style = document.createElement('style');
  style.textContent = '@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}';
  document.head.appendChild(style);
  document.body.appendChild(banner);

  document.getElementById('install-btn').addEventListener('click', async () => {
    banner.remove();
    deferredPrompt.prompt();
  });
  document.getElementById('dismiss-btn').addEventListener('click', () => banner.remove());
}
