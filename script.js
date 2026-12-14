const TRADE_CORRIDORS = [
  {
    id: "tr-01",
    title: "Apparel & Woven Textiles Export",
    category: "export",
    route: "South India Ports -> EU & UK Hubs",
    incoterms: "FOB / CIF",
    transit: "18-24 Days (Ocean)",
    summary:
      "Batch-inspected garments and home textiles with full packing lists, origin certificates, and carton-level QC."
  },
  {
    id: "tr-02",
    title: "Specialty Spices & Agro Commodities",
    category: "export",
    route: "Origin Hubs -> Gulf & Southeast Asia",
    incoterms: "CIF",
    transit: "7-14 Days",
    summary:
      "Moisture-tested spice lots and packaged dry goods coordinated for commercial food distributors."
  },
  {
    id: "tr-03",
    title: "Precision Components & Machinery Parts",
    category: "import",
    route: "East Asia & Germany -> Domestic Plants",
    incoterms: "FOB / CIP",
    transit: "10-22 Days",
    summary:
      "Sourcing and customs-ready import workflows for industrial assemblies, sensors, and tooling."
  },
  {
    id: "tr-04",
    title: "Packaging Materials & Polymer Films",
    category: "import",
    route: "Regional Ports -> Manufacturing Warehouses",
    incoterms: "CIF / DDP",
    transit: "8-16 Days",
    summary:
      "Recurring raw-material replenishment aligned with client production schedules and buffer targets."
  },
  {
    id: "tr-05",
    title: "Multi-Client Consolidation & LCL Desk",
    category: "logistics",
    route: "Consolidated Gateway -> Global Destinations",
    incoterms: "Flexible",
    transit: "Weekly Sailings",
    summary:
      "Shared container space for mid-sized shipments so clients avoid paying for unused container volume."
  },
  {
    id: "tr-06",
    title: "Client Documentation & Compliance Audit",
    category: "logistics",
    route: "Pre-Shipment & Destination Desk",
    incoterms: "Advisory",
    transit: "24-48h Turnaround",
    summary:
      "Pre-dispatch verification of commercial invoices, HS codes, packing specs, and buyer requirements."
  }
];

const corridorGrid = document.getElementById("corridorGrid");
const emptyState = document.getElementById("emptyState");
const filterButtons = document.querySelectorAll(".filter-btn");
const corridorSearch = document.getElementById("corridorSearch");
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
const inquiryForm = document.getElementById("inquiryForm");
const formSuccess = document.getElementById("formSuccess");
const yearEl = document.getElementById("year");

let activeCategory = "all";
let searchQuery = "";

function renderCorridors() {
  const query = searchQuery.trim().toLowerCase();
  const filtered = TRADE_CORRIDORS.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.route.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query) ||
      item.incoterms.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  corridorGrid.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "corridor-card";
    card.innerHTML = `
      <div class="corridor-meta">
        <span class="badge-mode">${item.category}</span>
        <span class="corridor-route">${item.route}</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <div class="corridor-footer">
        <span>Terms: <strong>${item.incoterms}</strong></span>
        <span>${item.transit}</span>
      </div>
    `;
    corridorGrid.appendChild(card);
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.filter;
    renderCorridors();
  });
});

corridorSearch.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCorridors();
});

// Mobile Navigation Toggle
navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Form Validation & Confirmation
function setError(id, message) {
  const el = document.getElementById(id);
  if (el) el.textContent = message;
}

inquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formSuccess.hidden = true;

  const name = document.getElementById("clientName").value.trim();
  const company = document.getElementById("companyName").value.trim();
  const email = document.getElementById("clientEmail").value.trim();
  const tradeType = document.getElementById("tradeType").value;
  const details = document.getElementById("laneDetails").value.trim();

  setError("nameError", "");
  setError("companyError", "");
  setError("emailError", "");
  setError("detailsError", "");

  let isValid = true;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name) {
    setError("nameError", "Please enter your name.");
    isValid = false;
  }
  if (!company) {
    setError("companyError", "Please enter your company or business name.");
    isValid = false;
  }
  if (!email || !emailPattern.test(email)) {
    setError("emailError", "Please enter a valid business email address.");
    isValid = false;
  }
  if (details.length < 15) {
    setError("detailsError", "Please include route, product, and volume details (at least 15 characters).");
    isValid = false;
  }

  if (!isValid) return;

  formSuccess.hidden = false;
  formSuccess.innerHTML = `
    <strong>Inquiry Logged:</strong> Thank you, <strong>${name}</strong> (${company}).
    Your <strong>${tradeType}</strong> request has been prepared for the Aurevion Global Trading desk.
  `;
  inquiryForm.reset();
});

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

renderCorridors();
    
