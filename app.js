import * as D from './data.js';
import { configured } from './firebase.js';

/* ---------- Utilitaires ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const R = '<polyline points="9 18 15 12 9 6"/>';
const P = {
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  userplus: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', search: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>',
  back: '<path d="M19 12H5M12 19l-7-7 7-7"/>', send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
  clip: '<path d="M21.4 11l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  video: '<path d="M23 7l-7 5 7 5z"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M17.9 17.9A10 10 0 0 1 12 20C5 20 1 12 1 12a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A9 9 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2M1 1l22 22"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>', lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>', info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>', go: '<path d="M5 12h14M12 5l7 7-7 7"/>', r: R
};
const I = (n, s = 22) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const COL = ['#1f6bff', '#7a4fd1', '#0ea5a4', '#d9468a', '#e08a1e', '#2a9d5c'];
const av = (n = '?', o = {}) => { const s = o.s || 48; return `<div class="av" style="background:${COL[[...n].reduce((a, c) => a + c.charCodeAt(0), 0) % COL.length]};width:${s}px;height:${s}px;font-size:${s * .4}px">${esc((n[0] || '?').toUpperCase())}${o.on ? '<i class="dot"></i>' : ''}</div>`; };
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2600); };
const dt = t => t?.toDate?.() ?? new Date();
const hm = d => d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const days = d => { const n = new Date(); return Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); };
const short = t => { if (!t) return ''; const d = dt(t), k = days(d); return k === 0 ? hm(d) : k === 1 ? 'Hier' : k < 7 ? d.toLocaleDateString('fr-FR', { weekday: 'long' }) : d.toLocaleDateString('fr-FR'); };
const isOn = u => { const t = u?.lastSeen?.toMillis?.(); return !!t && Date.now() - t < 90000; };
const seen = u => isOn(u) ? 'En ligne' : u?.lastSeen ? `Dernière connexion : ${days(dt(u.lastSeen)) === 0 ? hm(dt(u.lastSeen)) : short(u.lastSeen)}` : 'Hors ligne';
const ERR = { 'auth/email-already-in-use': 'Cet e-mail est déjà utilisé.', 'auth/invalid-credential': 'E-mail ou mot de passe incorrect.', 'auth/weak-password': 'Mot de passe trop court (6 caractères minimum).', 'auth/invalid-email': 'E-mail invalide.', 'auth/too-many-requests': 'Trop de tentatives, réessaie plus tard.', 'auth/network-request-failed': 'Pas de connexion internet.', 'auth/popup-closed-by-user': 'Connexion annulée.', 'auth/unauthorized-domain': 'Domaine non autorisé dans Firebase (voir README).', 'auth/operation-not-allowed': 'Méthode de connexion non activée dans Firebase.', 'username-taken': 'Ce nom d’utilisateur est déjà pris.', 'username-short': 'Nom d’utilisateur : 3 caractères minimum (lettres, chiffres, _ ou .).' };
const errMsg = e => ERR[e.code] || ERR[e.message] || 'Une erreur est survenue. Réessaie.';

/* ---------- État ---------- */
const S = { me: null, u: null, email: '', tab: 'chats', filter: 'all', ct: 'mine', chats: [], contacts: [], q: '', found: [], open: null, subs: [], unO: [] };
const other = c => c.members.find(x => x !== S.me);
const cname = c => c.names?.[other(c)] || 'Utilisateur';

/* ---------- Démarrage ---------- */
function boot() {
  const t0 = Date.now(); let first = true;
  if (!configured) { hideSplash(); $('#root').innerHTML = '<div class="auth"><h1>Configuration requise</h1><p class="mut" style="margin-top:12px">Ouvre <b>firebase-config.js</b> et colle la configuration de ton projet Firebase (voir le README).</p></div>'; return; }
  D.onAuth(async user => {
    if (first) { first = false; await new Promise(r => setTimeout(r, Math.max(0, 1300 - (Date.now() - t0)))); hideSplash(); }
    stop();
    if (!user) return authView('login');
    S.me = user.uid; S.email = user.email || '';
    S.subs.push(D.subUser(user.uid, u => { if (!u) return; const f = !S.u; S.u = u; f ? start() : render(); }));
  });
}
function hideSplash() { const s = $('#splash'); s.style.opacity = 0; setTimeout(() => s.remove(), 500); }
function start() {
  $('#root').innerHTML = '<header id="hd"></header><div id="sb"></div><main id="ct"></main><nav id="nav"></nav><div id="ov"></div>';
  S.subs.push(D.subChats(S.me, c => { S.chats = c; if (S.open) { const x = c.find(y => y.id === S.open.id); if (x?.unread?.[S.me] > 0) D.markRead(x.id, S.me).catch(() => {}); } render(); }, () => toast('Impossible de charger les discussions.')));
  S.subs.push(D.subContacts(S.me, async ids => { S.contacts = (await Promise.all(ids.map(D.getUser))).filter(Boolean); if (S.tab === 'contacts') render(); }));
  D.touch(S.me).catch(() => {});
  const pt = setInterval(() => document.visibilityState === 'visible' && D.touch(S.me).catch(() => {}), 60000);
  S.subs.push(() => clearInterval(pt));
  render();
}
function stop() { S.subs.forEach(f => f()); S.subs = []; S.unO.forEach(f => f()); S.unO = []; Object.assign(S, { me: null, u: null, chats: [], contacts: [], open: null, tab: 'chats', q: '' }); }

/* ---------- Connexion / inscription ---------- */
function authView(mode) {
  const su = mode === 'signup';
  $('#root').innerHTML = `<div class="auth"><img src="icon-192.png" alt=""><h1>À-Vers <b>Chat</b></h1><p class="mut">Ton monde, ta messagerie</p>
  <div class="seg"><button data-m="login" class="${su ? '' : 'on'}">Connexion</button><button data-m="signup" class="${su ? 'on' : ''}">Inscription</button></div>
  <form id="af" novalidate>
  ${su ? `<label class="fld">${I('user')}<input name="name" placeholder="Nom complet" autocomplete="name" required></label><label class="fld">${I('users')}<input name="username" placeholder="Nom d’utilisateur" autocapitalize="none" autocomplete="username" required></label>` : ''}
  <label class="fld">${I('mail')}<input name="email" type="email" placeholder="E-mail" autocomplete="email" required></label>
  <label class="fld">${I('lock')}<input name="password" type="password" placeholder="Mot de passe" autocomplete="${su ? 'new-password' : 'current-password'}" required><button type="button" id="eye" aria-label="Afficher le mot de passe">${I('eyeoff')}</button></label>
  <p class="err" id="err" role="alert"></p><button class="btn" type="submit">${su ? 'Créer mon compte' : 'Se connecter'} ${I('go', 18)}</button></form>
  <div class="or">ou</div><div class="two"><button class="btn alt" id="gg">Google</button><button class="btn alt" data-a="soon" data-m="Connexion Apple : bientôt disponible">Apple</button></div>
  <div class="row2"><button class="lnk" id="fg">Mot de passe oublié ?</button><button class="lnk" data-m="${su ? 'login' : 'signup'}">${su ? 'J’ai déjà un compte' : 'Créer un compte'}</button></div></div>`;
  const f = $('#af'), err = m => $('#err').textContent = m;
  document.querySelectorAll('[data-m]:not([data-a])').forEach(b => b.onclick = () => authView(b.dataset.m));
  $('#eye').onclick = () => { const p = f.password; p.type = p.type === 'password' ? 'text' : 'password'; $('#eye').innerHTML = I(p.type === 'password' ? 'eyeoff' : 'eye'); };
  f.onsubmit = async e => {
    e.preventDefault(); err('');
    const v = Object.fromEntries(new FormData(f)); const btn = f.querySelector('.btn'); btn.disabled = true;
    try { su ? await D.signup(v) : await D.login(v.email, v.password); } catch (x) { err(errMsg(x)); btn.disabled = false; }
  };
  $('#gg').onclick = () => D.google().catch(x => err(errMsg(x)));
  $('#fg').onclick = async () => { const m = f.email.value.trim(); if (!m) return err('Saisis ton e-mail ci-dessus.'); try { await D.reset(m); toast('E-mail de réinitialisation envoyé.'); } catch (x) { err(errMsg(x)); } };
}

/* ---------- Coque principale ---------- */
function render() { if (!S.u || !$('#hd')) return; header(); body(); nav(); }
const tt = { contacts: 'Contacts', discover: 'Découvrir' };
function header() {
  const h = $('#hd'), t = S.tab, n = S.chats.filter(c => c.lastMessage);
  if (t === 'chats') {
    const cnt = { all: n.length, direct: n.filter(c => c.type !== 'group').length, group: n.filter(c => c.type === 'group').length };
    h.innerHTML = `<div class="hd">${av(S.u.name, { s: 44, on: 1 })}<h1>À-Vers <b>Chat</b></h1><span class="sp"></span><button data-a="search" aria-label="Rechercher">${I('search')}</button></div>
    <div class="pills">${[['all', 'Tous'], ['direct', 'Amis'], ['group', 'Groupes']].map(([k, l]) => `<button class="pill ${S.filter === k ? 'on' : ''}" data-a="filter" data-id="${k}">${l} <em>${cnt[k]}</em></button>`).join('')}</div>`;
  } else if (t === 'me') {
    h.innerHTML = `<div class="hd"><button data-a="tab" data-id="chats" aria-label="Retour">${I('back')}</button><h1>Mon Profil</h1><span class="sp"></span><button data-a="account" aria-label="Réglages">${I('gear')}</button></div>`;
  } else {
    h.innerHTML = `<div class="hd"><h1>${tt[t]}</h1><span class="sp"></span>${t === 'contacts' ? `<button data-a="search" aria-label="Rechercher">${I('search')}</button><button data-a="adduser" aria-label="Ajouter un contact">${I('userplus')}</button>` : ''}</div>
    ${t === 'contacts' ? `<div class="pills"><button class="pill ${S.ct === 'mine' ? 'on' : ''}" data-a="ct" data-id="mine">Mes contacts</button><button class="pill ${S.ct === 'inv' ? 'on' : ''}" data-a="ct" data-id="inv">Invitations <em>0</em></button></div>` : ''}`;
  }
}
function nav() {
  const unread = S.chats.reduce((a, c) => a + (c.unread?.[S.me] || 0), 0);
  const b = (k, ic, l) => `<button class="${S.tab === k ? 'on' : ''} ${k === 'chats' ? 'nb' : ''}" data-a="tab" data-id="${k}">${I(ic)}${l}${k === 'chats' && unread ? `<i>${unread}</i>` : ''}</button>`;
  $('#nav').innerHTML = b('chats', 'chat', 'Chats') + b('contacts', 'users', 'Contacts') + `<button class="plus" data-a="new" aria-label="Nouvelle discussion">${I('plus', 28)}</button>` + b('discover', 'compass', 'Découvrir') + b('me', 'user', 'Moi');
}
const empty = (ic, t, p) => `<div class="empty">${I(ic, 44)}<h3>${t}</h3><p>${p}</p></div>`;
function body() {
  const c = $('#ct'), q = S.q.trim().toLowerCase();
  if (S.tab === 'chats') {
    let l = S.chats.filter(x => x.lastMessage && (S.filter === 'all' || (S.filter === 'group') === (x.type === 'group')));
    if (q) l = l.filter(x => cname(x).toLowerCase().includes(q) || x.lastMessage.text.toLowerCase().includes(q));
    c.innerHTML = (S.found.length ? `<div class="sec">Personnes</div>${S.found.map((u, i) => `<button class="it" data-a="person" data-id="${i}">${av(u.name)}<span class="m"><span class="n">${esc(u.name)}</span><span class="t">@${esc(u.username)}</span></span></button>`).join('')}<div class="sec">Discussions</div>` : '') +
      (l.length ? l.map(x => { const n = x.unread?.[S.me] || 0, mine = x.lastMessage.from === S.me; return `<button class="it" data-a="chat" data-id="${x.id}">${av(cname(x))}<span class="m"><span class="n">${esc(cname(x))}</span><span class="t">${mine ? 'Vous : ' : ''}${esc(x.lastMessage.text)}</span></span><span class="r"><span>${short(x.updatedAt)}</span>${n ? `<span class="bd">${n}</span>` : ''}</span></button>`; }).join('') : empty('chat', S.filter === 'group' ? 'Aucun groupe' : 'Aucune discussion', S.filter === 'group' ? 'Les groupes arrivent bientôt.' : 'Appuie sur + pour écrire à quelqu’un grâce à son nom d’utilisateur.'));
  } else if (S.tab === 'contacts') {
    const l = S.contacts.filter(u => !q || u.name.toLowerCase().includes(q) || u.username.includes(q));
    c.innerHTML = S.ct === 'inv' ? empty('userplus', 'Aucune invitation', 'Les invitations arrivent bientôt.') :
      l.length ? l.map(u => `<div class="it"><button class="it" style="padding:0" data-a="contact" data-id="${u.uid}">${av(u.name, { on: isOn(u) })}<span class="m"><span class="n">${esc(u.name)}</span><span class="t">${seen(u)}</span></span></button><button data-a="soon" data-m="Les appels arrivent à l’étape suivante" aria-label="Appel audio" style="color:var(--c)">${I('phone')}</button><button data-a="soon" data-m="Les appels arrivent à l’étape suivante" aria-label="Appel vidéo" style="color:var(--c)">${I('video')}</button></div>`).join('') : empty('users', 'Aucun contact', 'Appuie sur l’icône d’ajout en haut pour chercher quelqu’un.');
  } else if (S.tab === 'discover') c.innerHTML = empty('compass', 'Découvrir', 'Cette section arrive bientôt.');
  else {
    const dark = document.documentElement.dataset.theme !== 'light';
    c.innerHTML = `<div class="prof"><div style="position:relative">${av(S.u.name, { s: 110 })}<button class="cam" data-a="soon" data-m="La photo de profil arrive bientôt" aria-label="Changer la photo">${I('clip', 16)}</button></div><h2 style="font-size:19px;margin-top:8px">${esc(S.u.name)}</h2><span class="mut">@${esc(S.u.username)}</span><span>${esc(S.u.bio || 'Ajoute une bio dans « Mon compte »')}</span></div>
    <div class="card">${[['user', 'Mon compte', 'account'], ['shield', 'Confidentialité', 'soon'], ['bell', 'Notifications', 'soon'], ['moon', 'Apparence (' + (dark ? 'sombre' : 'clair') + ')', 'theme'], ['info', 'À propos d’À-Vers', 'about']].map(([ic, l, a]) => `<button class="menu" data-a="${a}">${I(ic)}<span>${l}</span>${I('r', 18)}</button>`).join('')}</div>
    <button class="out" data-a="logout">${I('out')} Se déconnecter</button>`;
  }
}

/* ---------- Recherche ---------- */
function toggleSearch() {
  const sb = $('#sb');
  if (sb.innerHTML) { sb.innerHTML = ''; S.q = ''; S.found = []; return render(); }
  sb.innerHTML = `<label class="fld">${I('search', 18)}<input id="q" placeholder="Rechercher… (nom d’utilisateur)" autocapitalize="none"></label>`;
  const i = $('#q'); i.focus(); let tm;
  i.oninput = () => { S.q = i.value; clearTimeout(tm); tm = setTimeout(async () => { S.found = S.tab === 'chats' ? await D.findUsers(S.q, S.me).catch(() => []) : []; body(); }, 300); body(); };
}

/* ---------- Discussion ---------- */
const ov = h => { $('#ov').innerHTML = h; };
async function openWith(u) {
  try { await D.addContact(S.me, u.uid); const id = await D.startChat(S.me, S.u.name, u); openChat(id); } catch { toast('Impossible d’ouvrir la discussion.'); }
}
function openChat(id) {
  const c = S.chats.find(x => x.id === id), uid = id.split('_').find(x => x !== S.me);
  S.open = { id, uid, name: c ? cname(c) : '…', u: null };
  ov(`<div class="ov"><div class="hd"><button data-a="close" aria-label="Retour">${I('back')}</button><span id="oa"></span><div style="flex:1"><div id="on" style="font-weight:600"></div><div id="os" class="mut" style="font-size:13px"></div></div><button data-a="soon" data-m="Les appels arrivent à l’étape suivante" aria-label="Appel audio" style="color:var(--c)">${I('phone')}</button><button data-a="soon" data-m="Les appels arrivent à l’étape suivante" aria-label="Appel vidéo" style="color:var(--c)">${I('video')}</button></div>
  <div class="msgs" id="msgs"></div><form class="comp" id="cf"><button type="button" data-a="soon" data-m="L’envoi de fichiers arrive bientôt" aria-label="Joindre" style="color:var(--mut)">${I('clip')}</button><label class="fld"><input id="mi" placeholder="Écrire un message…" autocomplete="off" aria-label="Message"></label><button class="snd" aria-label="Envoyer">${I('send', 20)}</button></form></div>`);
  head(); S.first = true;
  S.unO.push(D.subUser(uid, u => { S.open && (S.open.u = u, head()); }));
  S.unO.push(D.subMsgs(id, drawMsgs, () => toast('Impossible de charger les messages.')));
  $('#cf').onsubmit = e => { e.preventDefault(); const i = $('#mi'), t = i.value.trim(); if (!t) return; i.value = ''; D.send(id, S.me, uid, t).catch(() => toast('Message non envoyé.')); };
}
function head() { if (!S.open) return; const u = S.open.u; $('#oa').innerHTML = av(u?.name || S.open.name, { s: 42, on: isOn(u) }); $('#on').textContent = u?.name || S.open.name; $('#os').textContent = u ? seen(u) : ''; }
function drawMsgs(ms) {
  const b = $('#msgs'); if (!b || !S.open) return;
  const near = b.scrollHeight - b.scrollTop - b.clientHeight < 150 || S.first, c = S.chats.find(x => x.id === S.open.id), rd = c?.reads?.[S.open.uid]?.toMillis?.() || 0;
  let last = '', h = '';
  for (const m of ms) {
    const d = dt(m.at), k = days(d), lb = k === 0 ? 'Aujourd’hui' : k === 1 ? 'Hier' : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
    if (lb !== last) { h += `<div class="day">${lb}</div>`; last = lb; }
    const me = m.from === S.me;
    h += `<div class="bb ${me ? 'me' : ''}">${esc(m.text)}<small>${hm(d)}${me ? ` <span class="${rd >= d.getTime() ? 'ok' : ''}">${rd >= d.getTime() ? '✓✓' : '✓'}</span>` : ''}</small></div>`;
  }
  b.innerHTML = h || '<div class="day">Dis bonjour 👋</div>';
  if (near) b.scrollTop = b.scrollHeight; S.first = false;
  if (c?.unread?.[S.me] > 0) D.markRead(S.open.id, S.me).catch(() => {});
}
function closeOv() { S.unO.forEach(f => f()); S.unO = []; S.open = null; ov(''); }

/* ---------- Sélecteur de personne, compte, à propos ---------- */
function picker(mode) {
  ov(`<div class="ov"><div class="hd"><button data-a="close" aria-label="Retour">${I('back')}</button><h1>${mode === 'chat' ? 'Nouvelle discussion' : 'Ajouter un contact'}</h1></div><div class="sheet"><label class="fld">${I('search', 18)}<input id="pq" placeholder="Nom d’utilisateur" autocapitalize="none" aria-label="Nom d’utilisateur"></label><div id="pr"></div></div></div>`);
  let tm; const i = $('#pq'); i.focus();
  i.oninput = () => { clearTimeout(tm); tm = setTimeout(async () => {
    const r = await D.findUsers(i.value, S.me).catch(() => []); S.pick = r;
    $('#pr').innerHTML = r.length ? r.map((u, k) => `<button class="it" data-a="pick" data-id="${k}" data-mode="${mode}" style="padding-left:0">${av(u.name)}<span class="m"><span class="n">${esc(u.name)}</span><span class="t">@${esc(u.username)}</span></span></button>`).join('') : i.value.trim().length > 1 ? '<p class="mut">Aucun résultat.</p>' : '<p class="mut">Tape au moins 2 lettres du nom d’utilisateur.</p>';
  }, 300); };
}
function account() {
  ov(`<div class="ov"><div class="hd"><button data-a="close" aria-label="Retour">${I('back')}</button><h1>Mon compte</h1></div><form class="sheet" id="pf"><label class="fld">${I('user')}<input name="name" value="${esc(S.u.name)}" placeholder="Nom" required maxlength="40" aria-label="Nom"></label><label class="fld">${I('info')}<input name="bio" value="${esc(S.u.bio)}" placeholder="Bio" maxlength="80" aria-label="Bio"></label><p class="mut" style="font-size:13px">@${esc(S.u.username)} · ${esc(S.email)}</p><button class="btn">Enregistrer</button></form></div>`);
  $('#pf').onsubmit = async e => { e.preventDefault(); const f = e.target; try { await D.saveProfile(S.me, { name: f.name.value.trim() || S.u.name, bio: f.bio.value.trim() }); closeOv(); toast('Profil enregistré.'); } catch { toast('Enregistrement impossible.'); } };
}

/* ---------- Événements ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const a = b.dataset.a, id = b.dataset.id;
  if (a === 'tab') { S.tab = id; S.q = ''; S.found = []; $('#sb').innerHTML = ''; render(); }
  else if (a === 'filter') { S.filter = id; render(); }
  else if (a === 'ct') { S.ct = id; render(); }
  else if (a === 'chat') openChat(id);
  else if (a === 'contact') openWith(S.contacts.find(u => u.uid === id));
  else if (a === 'person') openWith(S.found[+id]);
  else if (a === 'search') toggleSearch();
  else if (a === 'new') picker('chat');
  else if (a === 'adduser') picker('contact');
  else if (a === 'pick') { const u = S.pick[+id]; if (b.dataset.mode === 'chat') openWith(u); else D.addContact(S.me, u.uid).then(() => { closeOv(); toast(`${u.name} ajouté(e) à tes contacts.`); }).catch(() => toast('Ajout impossible.')); }
  else if (a === 'close') closeOv();
  else if (a === 'account') account();
  else if (a === 'theme') { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'light' ? 'dark' : 'light'; try { localStorage.setItem('theme', r.dataset.theme); } catch {} render(); }
  else if (a === 'about') toast('À-Vers Chat · Ton monde, ta messagerie · v0.1');
  else if (a === 'soon') toast(b.dataset.m || 'Bientôt disponible');
  else if (a === 'logout') D.logout();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.open) closeOv(); });
try { document.documentElement.dataset.theme = localStorage.getItem('theme') || 'dark'; } catch {}
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
boot();
