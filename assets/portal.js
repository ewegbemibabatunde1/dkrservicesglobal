/* DKR Express Global Ltd — Interactive Portal (app.dkrservicesglobal.com), Tracking (app.dkrservices.com/tracking.php), and Booking Engine */
(function () {
  const SHIPMENTS_KEY = "dkr_shipments_v1";
  const ACCOUNTS_KEY = "dkr_accounts_v1";
  const SESSION_KEY = "dkr_session_v1";

  const SEED_SHIPMENTS = {
    "DKR-US-10042": {
      id: "DKR-US-10042",
      type: "shipment",
      corridor: "Nigeria → United States (Houston TX)",
      origin: "Lagos HQ — Domino Centre, Airport Rd",
      destination: "Houston, TX 77077 (13111 Westheimer Rd)",
      service: "Air Cargo Consolidation (Thursday Flight)",
      weight: "28 kg",
      status: "In Air Transit",
      eta: "Dec 24, 2026",
      progress: 65,
      events: [
        { title: "Out for U.S. Hub Delivery", loc: "Houston, TX Distribution Hub", time: "Pending Arrival", done: false },
        { title: "U.S. Customs Pre-Clearance Approved", loc: "IAH Port of Entry, Houston", time: "Dec 20, 2026 · 14:20 WAT", done: true },
        { title: "Departed MMIA Lagos (Thursday Uplift)", loc: "Murtala Muhammed Int'l Airport (LOS)", time: "Dec 18, 2026 · 21:45 WAT", done: true },
        { title: "Weighed, Sealed & Export Manifested", loc: "Domino Centre HQ, Lagos", time: "Dec 17, 2026 · 16:10 WAT", done: true }
      ]
    },
    "DKR-UK-20418": {
      id: "DKR-UK-20418",
      type: "shipment",
      corridor: "United Kingdom (London) → Nigeria (Lagos)",
      origin: "313 Barking Road, London E13 8EE",
      destination: "Ikeja / Mainland, Lagos, Nigeria",
      service: "Express Air Freight (3–7 Days)",
      weight: "14.5 kg",
      status: "Out for Lagos Delivery",
      eta: "Today (2-Hr Dispatch)",
      progress: 88,
      events: [
        { title: "Delivered to Consignee", loc: "Lagos Doorstep", time: "Scheduled Today", done: false },
        { title: "Out for 2-Hour Lagos Rider Dispatch", loc: "Domino Centre, Airport Rd, Lagos", time: "Dec 20, 2026 · 11:05 WAT", done: true },
        { title: "Nigerian Customs Cleared (MMIA)", loc: "NAHCo Shed, Lagos (LOS)", time: "Dec 19, 2026 · 15:30 WAT", done: true },
        { title: "Departed London Heathrow (LHR)", loc: "London Hub (E13 8EE)", time: "Dec 16, 2026 · 22:15 GMT", done: true }
      ]
    },
    "DKR-CA-30811": {
      id: "DKR-CA-30811",
      type: "locker",
      corridor: "Nigeria (Lagos) → Canada (Pickering / Toronto)",
      origin: "Lagos HQ — Domino Centre",
      destination: "Pickering, Ontario L1W 3V4 (1885 Clements Rd)",
      service: "Doorstep Air Cargo (₦15,000/kg · Thu 12pm Cut-off)",
      weight: "19 kg",
      status: "Arrived at Pickering Hub",
      eta: "Delivered / Ready for Doorstep",
      progress: 94,
      events: [
        { title: "Toronto GTA Doorstep Handoff", loc: "Pickering / Scarborough, ON", time: "Out Today", done: false },
        { title: "CBSA Customs Cleared & Released", loc: "Toronto Pearson Int'l (YYZ)", time: "Dec 19, 2026 · 17:40 EST", done: true },
        { title: "Thursday Air Consolidation Uplifted", loc: "MMIA Lagos → YYZ Toronto", time: "Dec 12, 2026 · 23:10 WAT", done: true },
        { title: "Received Before Thursday 12pm Cut-off", loc: "Lagos HQ", time: "Dec 11, 2026 · 10:50 WAT", done: true }
      ]
    },
    "DKR-88412": {
      id: "DKR-88412",
      type: "shipment",
      corridor: "Lagos → Houston TX",
      origin: "Lagos Domino Centre",
      destination: "Houston TX (77077)",
      service: "Air Freight Consolidation",
      weight: "32 kg",
      status: "In Air Transit",
      eta: "Dec 29, 2026",
      progress: 60,
      events: [
        { title: "Houston Hub Arrival", loc: "Houston, TX", time: "Est. Dec 29, 2026", done: false },
        { title: "Air Uplift Confirmed (AWB-074-991842)", loc: "MMIA Lagos (LOS)", time: "Dec 17, 2026", done: true },
        { title: "Export Docs Cleared", loc: "Domino Centre HQ", time: "Dec 16, 2026", done: true }
      ]
    },
    "DKR-90215": {
      id: "DKR-90215",
      type: "shipment",
      corridor: "Houston TX → Tin Can Island, Lagos",
      origin: "Houston Port Terminal, TX",
      destination: "Tin Can Island, Lagos (NGLOS)",
      service: "Grimaldi RORO Vehicle Vessel",
      weight: "1,890 kg (1 Vehicle)",
      status: "Ocean Transit",
      eta: "Dec 30, 2026",
      progress: 55,
      events: [
        { title: "Tin Can Port Discharge & Clearing", loc: "Lagos, Nigeria", time: "Est. Dec 30, 2026", done: false },
        { title: "Vessel Sailed — GRANDE LAGOS", loc: "Atlantic Lane", time: "Dec 12, 2026", done: true },
        { title: "Title Cleared & AES ITN Filed", loc: "Houston Export Desk", time: "Dec 10, 2026", done: true }
      ]
    },
    "1HGCM82633A004352": {
      id: "1HGCM82633A004352",
      type: "shipment",
      corridor: "Houston, TX → Lagos, Nigeria",
      origin: "Houston, TX",
      destination: "Tin Can, Lagos",
      service: "RORO Vehicle (2023 Toyota Highlander)",
      weight: "1,940 kg",
      status: "En Route to Lagos",
      eta: "Dec 30, 2026",
      progress: 58,
      events: [
        { title: "Arrival at Lagos Terminal", loc: "Tin Can Island, Lagos", time: "Est. Dec 30, 2026", done: false },
        { title: "Loaded on Vessel GRANDE LAGOS", loc: "Houston Port", time: "Dec 12, 2026", done: true },
        { title: "Auction Pickup & Title Release", loc: "Texas Copart Yard", time: "Dec 06, 2026", done: true }
      ]
    }
  };

  const SEED_ACCOUNTS = [
    {
      email: "demo@dkrservicesglobal.com",
      username: "demo",
      password: "dkr2023",
      name: "Demo Shipper",
      phone: "+234 904 417 7170",
      country: "Nigeria",
      suite: "DKR-NG-2023",
      created: "2026-01-10"
    }
  ];

  function loadShipments() {
    try {
      const saved = JSON.parse(localStorage.getItem(SHIPMENTS_KEY) || "{}");
      return Object.assign({}, SEED_SHIPMENTS, saved);
    } catch (e) {
      return Object.assign({}, SEED_SHIPMENTS);
    }
  }

  function saveShipment(rec) {
    const id = String(rec.id || "").trim().toUpperCase();
    if (!id) return null;
    let custom = {};
    try {
      custom = JSON.parse(localStorage.getItem(SHIPMENTS_KEY) || "{}");
    } catch (e) {}
    custom[id] = Object.assign({ id: id }, rec);
    localStorage.setItem(SHIPMENTS_KEY, JSON.stringify(custom));
    return custom[id];
  }

  function findShipment(query) {
    const q = String(query || "").trim().toUpperCase();
    if (!q) return null;
    const all = loadShipments();
    if (all[q]) return all[q];
    const matchKey = Object.keys(all).find((k) => k.toUpperCase() === q || k.toUpperCase().includes(q));
    return matchKey ? all[matchKey] : null;
  }

  function loadAccounts() {
    try {
      const saved = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
      const merged = SEED_ACCOUNTS.slice();
      saved.forEach((a) => {
        if (!merged.some((m) => m.email.toLowerCase() === String(a.email).toLowerCase())) merged.push(a);
      });
      return merged;
    } catch (e) {
      return SEED_ACCOUNTS.slice();
    }
  }

  function registerAccount(acc) {
    const accounts = loadAccounts();
    const email = String(acc.email || "").trim().toLowerCase();
    if (!email) return { ok: false, msg: "Please enter a valid email address." };
    if (accounts.some((a) => a.email.toLowerCase() === email || (acc.username && a.username.toLowerCase() === acc.username.toLowerCase()))) {
      return { ok: false, msg: "An account with this email or username already exists." };
    }
    const suite = "DKR-" + String(Math.floor(1000 + Math.random() * 9000));
    const user = {
      email: email,
      username: (acc.username || email.split("@")[0]).trim(),
      password: String(acc.password || ""),
      name: String(acc.name || "DKR Customer").trim(),
      phone: String(acc.phone || "").trim(),
      country: String(acc.country || "Nigeria").trim(),
      suite: suite,
      created: new Date().toISOString().slice(0, 10)
    };
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]"); } catch (e) {}
    saved.push(user);
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(saved));
    setSession(user, true);
    return { ok: true, user: user };
  }

  function loginAccount(identifier, password, remember) {
    const id = String(identifier || "").trim().toLowerCase();
    const pw = String(password || "");
    const accounts = loadAccounts();
    const found = accounts.find(
      (a) => (a.email.toLowerCase() === id || (a.username && a.username.toLowerCase() === id)) && a.password === pw
    );
    if (!found) return { ok: false, msg: "Invalid username/email or password. Try demo@dkrservicesglobal.com / dkr2023 or Sign Up below." };
    setSession(found, remember);
    return { ok: true, user: found };
  }

  function getSession() {
    try {
      const s = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
      return s ? JSON.parse(s) : null;
    } catch (e) {
      return null;
    }
  }

  function setSession(user, remember) {
    const safe = Object.assign({}, user);
    delete safe.password;
    const raw = JSON.stringify(safe);
    if (remember) {
      localStorage.setItem(SESSION_KEY, raw);
    } else {
      sessionStorage.setItem(SESSION_KEY, raw);
      localStorage.removeItem(SESSION_KEY);
    }
  }

  function logoutAccount() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }

  window.DKR_PORTAL = {
    loadShipments,
    saveShipment,
    findShipment,
    registerAccount,
    loginAccount,
    getSession,
    logoutAccount
  };
})();
