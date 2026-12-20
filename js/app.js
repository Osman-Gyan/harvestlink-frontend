// ---------- shared helpers used by every page ----------
const Auth = {
  get token() { return localStorage.getItem('hl_token'); },
  get user() { try { return JSON.parse(localStorage.getItem('hl_user')); } catch { return null; } },
  save(token, user) { localStorage.setItem('hl_token', token); localStorage.setItem('hl_user', JSON.stringify(user)); },
  logout() { localStorage.removeItem('hl_token'); localStorage.removeItem('hl_user'); location.href = 'index.html'; },
};

async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (Auth.token) headers.Authorization = 'Bearer ' + Auth.token;
  let res;
  try {
    res = await fetch(API_URL + path, { ...options, headers, body: options.body ? JSON.stringify(options.body) : undefined });
  } catch {
    throw new Error('Cannot reach the server. (On Render free tier it may take ~50s to wake up, try again.)');
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && Auth.token) { Auth.logout(); }
  if (!res.ok) throw new Error(data.error || 'Something went wrong.');
  return data;
}

// Escape user text before putting it in innerHTML (prevents XSS)
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const STATUS_LABEL = { fresh: 'Fresh Harvest', sell_soon: 'Sell Soon / Perishable', sold_out: 'Sold Out' };
const money = n => 'GH₵ ' + Number(n).toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function showMsg(el, text, type = 'error') {
  el.textContent = text;
  el.className = 'msg ' + type;
  el.hidden = !text;
}

// Redirects away if the visitor is not logged in / has the wrong role
function guard(...roles) {
  const u = Auth.user;
  if (!Auth.token || !u) { location.href = 'login.html'; return null; }
  if (roles.length && !roles.includes(u.role)) { location.href = 'index.html'; return null; }
  return u;
}

function renderNav() {
  const u = Auth.user;
  const page = location.pathname.split('/').pop() || 'index.html';
  const link = (href, label) => `<a href="${href}" class="${page === href ? 'active' : ''}">${label}</a>`;
  let html = link('index.html', 'Market Board') + link('guides.html', 'Learning Hub');
  if (u) {
    if (u.role === 'admin') html += link('admin.html', 'Admin');
    else html += link('dashboard.html', u.role === 'farmer' ? 'My Listings' : 'My Inquiries');
    html += link('profile.html', 'Profile') + `<a href="#" id="logoutBtn">Logout (${esc(u.name.split(' ')[0])})</a>`;
  } else {
    html += link('login.html', 'Login') + link('register.html', 'Register');
  }
  document.getElementById('nav').innerHTML =
    `<div class="wrap"><a class="brand" href="index.html">🌽 HarvestLink Board</a><nav>${html}</nav></div>`;
  const out = document.getElementById('logoutBtn');
  if (out) out.addEventListener('click', e => { e.preventDefault(); Auth.logout(); });
}
document.addEventListener('DOMContentLoaded', renderNav);
