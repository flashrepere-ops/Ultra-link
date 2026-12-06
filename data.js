import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { doc, getDoc, setDoc, updateDoc, collection, query, where, limit, onSnapshot, serverTimestamp, increment, runTransaction, writeBatch, getDocs } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import { auth, db } from './firebase.js';

export const clean = s => s.trim().toLowerCase().replace(/[^a-z0-9_.]/g, '');
export const chatIdOf = (a, b) => [a, b].sort().join('_');
const user = (s) => (s.exists() ? { uid: s.id, ...s.data() } : null);

/* ---------- Authentification ---------- */
export const onAuth = cb => onAuthStateChanged(auth, cb);
export const login = (e, p) => signInWithEmailAndPassword(auth, e, p);
export const reset = e => sendPasswordResetEmail(auth, e);
export const logout = () => signOut(auth);

async function claim(uid, name, uname) {
  await runTransaction(db, async tx => {
    const ref = doc(db, 'usernames', uname);
    if ((await tx.get(ref)).exists()) throw new Error('username-taken');
    tx.set(ref, { uid });
    tx.set(doc(db, 'users', uid), { name, username: uname, usernameLower: uname, bio: '', lastSeen: serverTimestamp(), createdAt: serverTimestamp() });
  });
}
export async function signup({ name, username, email, password }) {
  const u = clean(username);
  if (u.length < 3) throw new Error('username-short');
  const { user: usr } = await createUserWithEmailAndPassword(auth, email, password);
  try { await claim(usr.uid, name.trim(), u); } catch (e) { await usr.delete(); throw e; }
}
export async function google() {
  const { user: usr } = await signInWithPopup(auth, new GoogleAuthProvider());
  if ((await getDoc(doc(db, 'users', usr.uid))).exists()) return;
  let base = clean((usr.email || '').split('@')[0]);
  if (base.length < 3) base += 'user';
  for (let i = 0; i < 5; i++) {
    try { return await claim(usr.uid, usr.displayName || base, i ? base + Math.floor(Math.random() * 9999) : base); }
    catch (e) { if (e.message !== 'username-taken') throw e; }
  }
  throw new Error('username-taken');
}

/* ---------- Profils & présence ---------- */
export const subUser = (uid, cb) => onSnapshot(doc(db, 'users', uid), s => cb(user(s)));
export const getUser = async uid => user(await getDoc(doc(db, 'users', uid)));
export const touch = uid => updateDoc(doc(db, 'users', uid), { lastSeen: serverTimestamp() });
export const saveProfile = (uid, { name, bio }) => updateDoc(doc(db, 'users', uid), { name, bio });
export async function findUsers(q, me) {
  const s = clean(q);
  if (s.length < 2) return [];
  const snap = await getDocs(query(collection(db, 'users'), where('usernameLower', '>=', s), where('usernameLower', '<=', s + '\uf8ff'), limit(10)));
  return snap.docs.filter(d => d.id !== me).map(d => ({ uid: d.id, ...d.data() }));
}

/* ---------- Contacts ---------- */
export const addContact = (me, uid) => setDoc(doc(db, 'users', me, 'contacts', uid), { addedAt: serverTimestamp() });
export const subContacts = (me, cb) => onSnapshot(collection(db, 'users', me, 'contacts'), s => cb(s.docs.map(d => d.id)));

/* ---------- Discussions ---------- */
export async function startChat(me, myName, other) {
  const id = chatIdOf(me, other.uid), ref = doc(db, 'chats', id);
  if (!(await getDoc(ref)).exists()) {
    await setDoc(ref, { type: 'direct', members: [me, other.uid].sort(), names: { [me]: myName, [other.uid]: other.name }, lastMessage: null, unread: { [me]: 0, [other.uid]: 0 }, reads: {}, updatedAt: serverTimestamp() });
  }
  return id;
}
export const subChats = (me, cb) => onSnapshot(query(collection(db, 'chats'), where('members', 'array-contains', me)), s =>
  cb(s.docs.map(d => ({ id: d.id, ...d.data({ serverTimestamps: 'estimate' }) })).sort((a, b) => (b.updatedAt?.toMillis() || 0) - (a.updatedAt?.toMillis() || 0))));
export const subMsgs = (id, cb, err) => onSnapshot(query(collection(db, 'chats', id, 'messages'), limit(300)), s =>
  cb(s.docs.map(d => ({ id: d.id, ...d.data({ serverTimestamps: 'estimate' }) })).sort((a, b) => (a.at?.toMillis() || 0) - (b.at?.toMillis() || 0))), err);
export function send(id, me, other, text) {
  const b = writeBatch(db);
  b.set(doc(collection(db, 'chats', id, 'messages')), { from: me, text, at: serverTimestamp() });
  b.update(doc(db, 'chats', id), { lastMessage: { text, from: me }, updatedAt: serverTimestamp(), [`unread.${other}`]: increment(1) });
  return b.commit();
}
export const markRead = (id, me) => updateDoc(doc(db, 'chats', id), { [`unread.${me}`]: 0, [`reads.${me}`]: serverTimestamp() });
