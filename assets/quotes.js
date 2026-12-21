/* DKR Express Global Ltd — Interactive WhatsApp Quote Builder & Tracking Router */
(function () {
  const combos = window.GL_COMBOS || {};
  const WA_BASE = "https://wa.me/2348029925645";
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function fill(id, items, placeholder, selected) {
    const sel = document.getElementById(id);
    if (!sel) return;
    sel.innerHTML =
      `<option value="">${esc(placeholder)}</option>` +
      (items || []).map((o) => `<option value="${esc(o.value)}">${esc(o.label)}</option>`).join("");
    if (selected) sel.value = String(selected);
    if (combos[id]) combos[id].sync();
  }

  function note(form, msg, ok) {
    const n = form.nextElementSibling;
    if (!n || !n.classList.contains("note")) return;
    n.classList.toggle("ok", !!ok);
    const span = n.querySelector("span");
    if (span) span.textContent = msg;
  }

  function box(id) {
    return document.getElementById(id);
  }

  function openWhatsAppQuote(targetId, form, title, rows) {
    const msg = [
      `Hello DKR Express Global Ltd, please send a custom quote:`,
      `Request Type: ${title}`,
      ...rows.map(([k, v]) => `${k}: ${v}`)
    ].join("\n");
    const waUrl = `${WA_BASE}?text=${encodeURIComponent(msg)}`;
    try { window.open(waUrl, "_blank", "noopener"); } catch (e) {}
    const out = box(targetId);
    if (out) {
      out.innerHTML = `
        <article class="qcard">
          <h3>${esc(title)} — Ready for WhatsApp Desk</h3>
          <div class="qmeta">${rows.map(([k, v]) => `<span><b>${esc(k)}:</b> ${esc(v)}</span>`).join("")}</div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px">
            <a class="btn btn-g" href="${esc(waUrl)}" target="_blank" rel="noopener">Open WhatsApp Custom Quote →</a>
            <a class="btn btn-out" href="/book-now">Book Online</a>
          </div>
        </article>`;
    }
    note(form, "Opening DKR WhatsApp desk for your custom quote.", true);
  }

  const SERVICES = [
    { value: "Express Air Freight (3–7 Days)", label: "Express Air Cargo (3–7 / 12–15 Days)" },
    { value: "RORO Vehicle Shipping", label: "RORO Vehicle Shipping (Sea)" },
    { value: "Full Container (20' / 40' FCL)", label: "Full Container Shipping (20' / 40')" },
    { value: "Consolidated Cargo & Barrels", label: "Consolidated Cargo & Barrels" }
  ];

  const ORIGINS = [
    { value: "Lagos HQ — Airport Road (Domino Centre)", label: "Lagos, Nigeria — Airport Road HQ (Domino Centre)" },
    { value: "Abuja — Mabushi Complex (Nigeria)", label: "Abuja, Nigeria — Mabushi Hub" },
    { value: "Houston, TX (USA) — 13111 Westheimer Rd", label: "Houston, TX (USA) — 13111 Westheimer Rd (77077)" },
    { value: "London, UK — 313 Barking Rd (E13 8EE)", label: "London, UK — 313 Barking Road (E13 8EE)" },
    { value: "Pickering / Toronto, Canada — 1885 Clements Rd", label: "Pickering / Toronto, Canada — 1885 Clements Rd" },
    { value: "U.S. Auto Auction (Copart / IAAI / Manheim)", label: "U.S. Auto Auction (Copart / IAAI / Manheim)" }
  ];

  const DESTINATIONS = [
    { value: "United States (Houston / Nationwide)", label: "United States (Houston / Nationwide)" },
    { value: "United Kingdom (London / Nationwide)", label: "United Kingdom (London / Nationwide)" },
    { value: "Canada (Pickering / Toronto / Nationwide)", label: "Canada (Pickering / Toronto / Nationwide)" },
    { value: "Nigeria (Lagos / Abuja / Nationwide)", label: "Nigeria (Lagos / Abuja / Nationwide)" },
    { value: "Europe (Germany / Netherlands / Belgium)", label: "Europe (Germany / Netherlands / Belgium)" },
    { value: "Other Global Destination", label: "Other Global Destination (Worldwide)" }
  ];

  const PORTS = [
    { value: "Lagos — Apapa / Tin Can / MMIA (Nigeria)", label: "Lagos — Apapa / Tin Can / MMIA (Nigeria)" },
    { value: "Houston, TX (USA)", label: "Houston, TX (USA)" },
    { value: "Savannah / Newark / Jacksonville (USA)", label: "Savannah / Newark / Jacksonville (USA)" },
    { value: "London / Felixstowe / LHR (UK)", label: "London / Felixstowe / LHR (UK)" },
    { value: "Toronto / Montreal (Canada)", label: "Toronto / Montreal (Canada)" },
    { value: "Rotterdam / Hamburg (Europe)", label: "Rotterdam / Hamburg (Europe)" }
  ];

  const INLAND_ZONES = [
    { value: "Lagos Metro (2-Hr Dispatch)", label: "Lagos Metro (Ikeja / Island / Mainland)", delivery: "Domino Centre / Doorstep" },
    { value: "Nigeria Interstate (24-Hr Delivery)", label: "Nigeria Interstate (Abuja / PH / Ibadan)", delivery: "Mabushi Abuja Hub / Doorstep" },
    { value: "Houston & Texas Pickup (USA)", label: "Houston & Texas Pickup (77077)", delivery: "13111 Westheimer Rd / Port" },
    { value: "London & UK Pickup (E13 8EE)", label: "London & UK Pickup (E13 8EE)", delivery: "313 Barking Rd / Felixstowe" },
    { value: "Pickering / GTA Ontario (Canada)", label: "Pickering / GTA Ontario (L1W 3V4)", delivery: "1885 Clements Rd / Montreal" }
  ];

  const BRANDS_LIST = [
    "Toyota", "Lexus", "Mercedes-Benz", "Honda", "Ford", "Land Rover", "BMW", "Audi", "Chevrolet",
    "Dodge", "GMC", "Hyundai", "Infiniti", "Jeep", "Kia", "Mazda", "Nissan", "Porsche", "Volkswagen", "Volvo"
  ].map((b) => ({ value: b, label: b }));

  const door = document.querySelector("#p1 form");
  const port = document.querySelector("#p2 form");
  const inland = document.querySelector("#p3 form");
  const customs = document.querySelector("#p4 form");
  const track = document.querySelector("#p5 form");

  /* Tab 1: Door-to-Port -> WhatsApp Quote */
  if (door) {
    fill("f1a", SERVICES, "Select service");
    fill("f1c", DESTINATIONS, "Select destination");
    document.getElementById("f1a").addEventListener("change", () => {
      const id = document.getElementById("f1a").value;
      fill("f1b", id ? ORIGINS : [], "Select origin hub / city");
    });
    door.addEventListener("submit", (e) => {
      e.preventDefault();
      const svc = document.getElementById("f1a").value;
      const orig = document.getElementById("f1b").value;
      const dst = document.getElementById("f1c").value;
      if (!svc || !orig || !dst) return;
      openWhatsAppQuote("out1", door, "Door-to-Port Quote Request", [
        ["Service", svc],
        ["Origin", orig],
        ["Destination", dst]
      ]);
    });
  }

  /* Tab 2: Port-to-Port -> WhatsApp Quote */
  if (port) {
    fill("f2a", SERVICES, "Select service");
    document.getElementById("f2a").addEventListener("change", () => {
      const id = document.getElementById("f2a").value;
      fill("f2b", id ? PORTS : [], "Select source port");
      fill("f2c", id ? PORTS : [], "Select destination port");
    });
    port.addEventListener("submit", (e) => {
      e.preventDefault();
      const svc = document.getElementById("f2a").value;
      const src = document.getElementById("f2b").value;
      const dst = document.getElementById("f2c").value;
      if (!svc || !src || !dst) return;
      openWhatsAppQuote("out2", port, "Port-to-Port Freight Quote", [
        ["Service", svc],
        ["Source Port", src],
        ["Destination Port", dst]
      ]);
    });
  }

  /* Tab 3: Inland -> WhatsApp Quote */
  if (inland) {
    document.getElementById("f3a").addEventListener("change", () => {
      const s = document.getElementById("f3a").value;
      fill("f3b", s ? INLAND_ZONES : [], "Select pickup zone");
      fill("f3c", [], "Select delivery hub");
    });
    document.getElementById("f3b").addEventListener("change", () => {
      const p = document.getElementById("f3b").value;
      const z = INLAND_ZONES.find((x) => x.value === p);
      if (!z) { fill("f3c", [], "Select delivery hub"); return; }
      fill("f3c", [{ value: z.delivery, label: z.delivery }], "Select delivery hub", z.delivery);
    });
    inland.addEventListener("submit", (e) => {
      e.preventDefault();
      const s = document.getElementById("f3a").value;
      const z = document.getElementById("f3b").value;
      const d = document.getElementById("f3c").value;
      if (!s || !z || !d) return;
      openWhatsAppQuote("out3", inland, "Inland Pickup / Dispatch Quote", [
        ["Haulage Type", s === "roro" ? "Express / RORO" : "Container"],
        ["Pickup Zone", z],
        ["Delivery Hub", d]
      ]);
    });
  }

  /* Tab 4: Customs -> WhatsApp Quote */
  if (customs) {
    fill("f4a", BRANDS_LIST, "Select brand");
    fill("f4d", DESTINATIONS, "Select country");
    const MODELS = typeof window.MODELS !== "undefined" ? window.MODELS : {};
    const YEARS = Array.from({ length: 18 }, (_, i) => {
      const y = String(new Date().getFullYear() - i);
      return { value: y, label: y };
    });

    document.getElementById("f4a").addEventListener("change", () => {
      const brand = document.getElementById("f4a").value;
      const list = (MODELS[brand] || ["Standard"]).map((m) => ({ value: m, label: m }));
      fill("f4b", brand ? list : [], "Select model");
      fill("f4c", [], "Select year");
    });
    document.getElementById("f4b").addEventListener("change", () => {
      const model = document.getElementById("f4b").value;
      fill("f4c", model ? YEARS : [], "Select year");
    });
    customs.addEventListener("submit", (e) => {
      e.preventDefault();
      const brand = document.getElementById("f4a").value;
      const model = document.getElementById("f4b").value;
      const year = document.getElementById("f4c").value;
      const country = document.getElementById("f4d").value;
      if (!brand || !model || !year || !country) return;
      openWhatsAppQuote("out4", customs, "Customs Clearance Quote Request", [
        ["Brand", brand],
        ["Model", model],
        ["Year", year],
        ["Corridor", country]
      ]);
    });
  }

  /* Tab 5: Tracking -> Redirects seamlessly to tracking.html (app.dkrservices.com/tracking.php) */
  const trackModes = {
    booking: { label: "Waybill / Booking #", placeholder: "e.g. DKR-US-10042 or DKR-UK-20418", min: 3, empty: "Enter your DKR waybill or booking number." },
    vin: { label: "VIN", placeholder: "e.g. 1HGCM82633A004352", min: 6, empty: "Enter the vehicle VIN." },
    vessel: { label: "Reference / Flight / Vessel", placeholder: "e.g. DKR-90215 or GRANDE LAGOS", min: 2, empty: "Enter tracking reference or vessel name." }
  };

  function applyTrackMode() {
    const sel = document.getElementById("f5mode");
    const mode = sel && trackModes[sel.value] ? sel.value : "booking";
    const copy = trackModes[mode];
    const input = document.getElementById("f5a");
    const label = document.querySelector('label[for="f5a"]');
    if (label) label.textContent = copy.label;
    if (input) input.placeholder = copy.placeholder;
    return copy;
  }

  if (track) {
    applyTrackMode();
    track.addEventListener("submit", (e) => {
      e.preventDefault();
      const copy = applyTrackMode();
      const term = (document.getElementById("f5a").value || "").trim();
      if (term.length < copy.min) {
        note(track, copy.empty);
        document.getElementById("f5a").focus();
        return;
      }
      location.href = "https://app.dkrservicesglobal.com/track.php?order_track=" + encodeURIComponent(term);
    });
    const f5m = document.getElementById("f5mode");
    if (f5m) {
      f5m.addEventListener("change", () => {
        applyTrackMode();
        note(track, "Tracks live on app.dkrservicesglobal.com (Customer Portal Tracking).");
      });
    }
  }
})();
