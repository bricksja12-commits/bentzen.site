/* ══════════════════════════════════════════════════════════════════
   BENTZEN — Firebase Realtime Database Configuration
   Provides real-time cross-device sync for all CMS content.
   ══════════════════════════════════════════════════════════════════ */

// Import Firebase v10 modular SDK (CDN, no build step required)
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getDatabase, ref, onValue, set, get, child, off
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js';

/* ────────────────────────────────────────────────────────────────
   FIREBASE PROJECT CREDENTIALS
   ────────────────────────────────────────────────────────────────
   IMPORTANT — Replace the values below with YOUR OWN Firebase
   project credentials. Steps:
     1) https://console.firebase.google.com  →  Add project (e.g. "bentzen-live")
     2) Build → Realtime Database → Create Database (start in TEST mode)
        Rules (for public read + write during setup):
          {
            "rules": {
              ".read": true,
              ".write": true
            }
          }
        For production, tighten to allow write only from an authenticated
        admin session (see Firebase docs → Rules).
     3) Project settings → Your apps → Web (</> icon) → Register app
     4) Copy the firebaseConfig object it shows and paste the values here.
   ────────────────────────────────────────────────────────────────
*/
const firebaseConfig = {
  apiKey: "REPLACE_WITH_YOUR_API_KEY",
  authDomain: "REPLACE.firebaseapp.com",
  databaseURL: "https://REPLACE-default-rtdb.firebaseio.com",
  projectId: "REPLACE",
  storageBucket: "REPLACE.appspot.com",
  messagingSenderId: "REPLACE",
  appId: "REPLACE"
};

/* ────────────────────────────────────────────────────────────────
   Bentzen Firebase wrapper
   ──────────────────────────────────────────────────────────────── */
const BENTZEN_ROOT = 'bentzen_cms_v1'; // root node in the Realtime DB

let _app = null, _db = null, _connected = false, _initError = null;

function isConfigured(){
  return firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('REPLACE');
}

try{
  if(isConfigured()){
    _app = initializeApp(firebaseConfig);
    _db  = getDatabase(_app);
    _connected = true;
  }else{
    _initError = 'Firebase not configured — running in local-only mode. Edit firebase-config.js to enable cross-device sync.';
    console.warn('[Bentzen] '+_initError);
  }
}catch(err){
  _initError = err.message || String(err);
  console.warn('[Bentzen] Firebase init failed:', _initError);
}

/* Live-subscribe. `cb(data)` fires on every remote change. */
function subscribeStore(cb){
  if(!_connected){ return () => {}; }
  const r = ref(_db, BENTZEN_ROOT);
  const listener = onValue(r, snap => {
    const val = snap.val();
    if(val) cb(val);
  }, err => console.warn('[Bentzen] onValue error:', err));
  return () => off(r, 'value', listener);
}

/* One-shot read (used during boot to hydrate before first render). */
async function fetchStoreOnce(){
  if(!_connected) return null;
  try{
    const snap = await get(child(ref(_db), BENTZEN_ROOT));
    return snap.exists() ? snap.val() : null;
  }catch(err){
    console.warn('[Bentzen] fetchStoreOnce error:', err);
    return null;
  }
}

/* Write full store snapshot to Firebase. */
async function writeStore(data){
  if(!_connected) return false;
  try{
    await set(ref(_db, BENTZEN_ROOT), data);
    return true;
  }catch(err){
    console.warn('[Bentzen] writeStore error:', err);
    return false;
  }
}

export const Bentzen = {
  isConnected: () => _connected,
  initError:   () => _initError,
  subscribe:   subscribeStore,
  fetchOnce:   fetchStoreOnce,
  write:       writeStore
};
export default Bentzen;
