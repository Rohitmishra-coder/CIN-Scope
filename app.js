const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const statusBox = document.getElementById("status");
const resultsSection = document.getElementById("resultsSection");
const resultsList = document.getElementById("resultsList");
const resultsTitle = document.getElementById("resultsTitle");
const resultsMeta = document.getElementById("resultsMeta");
const profileSection = document.getElementById("profileSection");
const profileContent = document.getElementById("profileContent");
const searchHint = document.getElementById("searchHint");

let searchType = "name";
let currentRecords = [];

const tabs = [...document.querySelectorAll(".tab")];
tabs.forEach(tab => tab.addEventListener("click", () => setSearchType(tab.dataset.type)));

function setSearchType(type) {
  searchType = type;
  tabs.forEach(tab => {
    const active = tab.dataset.type === type;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  if (type === "name") {
    input.placeholder = "Enter exact registered company name";
    searchHint.textContent = "Use the full legal name as registered with MCA. This government dataset currently supports exact-name matching.";
  } else {
    input.placeholder = "Enter a 21-character CIN or LLPIN";
    searchHint.textContent = "Enter the complete CIN or LLPIN. LLPIN records are included in the source dataset's CIN field.";
  }
}

document.querySelectorAll(".example").forEach(button => {
  button.addEventListener("click", () => {
    setSearchType(button.dataset.type);
    input.value = button.dataset.query;
    form.requestSubmit();
  });
});

function setStatus(message, kind = "") {
  statusBox.textContent = message;
  statusBox.className = "status-message" + (kind ? " " + kind : "");
}

function valueOf(record, ...keys) {
  for (const key of keys) {
    const found = Object.keys(record || {}).find(k => k.toLowerCase() === key.toLowerCase());
    if (found && record[found] !== null && record[found] !== undefined &&
        String(record[found]).trim() !== "" && String(record[found]).trim().toUpperCase() !== "NA") {
      return String(record[found]).trim();
    }
  }
  return "";
}

function money(value) {
  if (!value) return "Not available";
  const number = Number(String(value).replace(/,/g, ""));
  if (!Number.isFinite(number)) return value;
  return "₹" + new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(number);
}

function formatDate(value) {
  if (!value) return "Not available";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "long", year: "numeric" }).format(date);
}

function isLLP(record) {
  const id = valueOf(record, "CIN").toUpperCase();
  return /^[A-Z]{3}-?\d{4}$/.test(id);
}

function makeElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  const query = input.value.trim();
  if (query.length < 3) {
    setStatus("Enter at least 3 characters.", "error");
    return;
  }

  profileSection.hidden = true;
  resultsSection.hidden = true;
  setStatus("Searching the government company master data…");
  searchButton.disabled = true;
  searchButton.textContent = "Searching…";

  try {
    const params = new URLSearchParams({ query, type: searchType });
    const response = await fetch(`/api/search?${params.toString()}`);
    const payload = await response.json();

    if (!response.ok) throw new Error(payload.error || "Search failed.");

    currentRecords = payload.records || [];
    renderResults(currentRecords, payload);
    setStatus(currentRecords.length ? "Search completed." : "No exact match was found.", currentRecords.length ? "success" : "");
  } catch (error) {
    setStatus(error.message || "Unable to complete the search.", "error");
  } finally {
    searchButton.disabled = false;
    searchButton.innerHTML = 'Search <span>→</span>';
  }
});

function renderResults(records, payload) {
  resultsList.replaceChildren();
  resultsSection.hidden = false;
  resultsTitle.textContent = records.length
    ? `${records.length} matching record${records.length === 1 ? "" : "s"}`
    : "No matching records";
  resultsMeta.textContent = records.length
    ? `Source: Ministry of Corporate Affairs · ${payload.updatedDate ? "Dataset updated " + payload.updatedDate : "Dataset update date not supplied"}`
    : "The source returned no exact match for this query.";

  if (!records.length) {
    const empty = makeElement("div", "empty-state");
    const p = makeElement("p", "", searchType === "name"
      ? "This source requires the exact registered legal name. A short keyword such as “Jio” may not match. Try the complete company name, or use a CIN/LLPIN."
      : "Check the identifier and try again. Make sure there are no missing or extra characters.");
    empty.appendChild(p);
    resultsList.appendChild(empty);
    return;
  }

  records.forEach((record, index) => {
    const name = valueOf(record, "CompanyName") || "Name not available";
    const id = valueOf(record, "CIN") || "Identifier not available";
    const status = valueOf(record, "CompanyStatus") || "Status not available";
    const state = valueOf(record, "CompanyStateCode") || "State not available";
    const type = isLLP(record) ? "LLP" : "Company";

    const card = makeElement("article", "result-card");
    const symbol = makeElement("div", "result-symbol", name.charAt(0).toUpperCase());
    const main = makeElement("div", "result-main");
    const title = makeElement("div", "result-name", name);
    const identifier = makeElement("div", "result-id", id);
    const chips = makeElement("div", "result-meta");
    chips.append(
      makeElement("span", "meta-chip", type),
      makeElement("span", "meta-chip", state),
      makeElement("span", "meta-chip" + (/active/i.test(status) ? " active" : ""), status)
    );
    main.append(title, identifier, chips);
    const open = makeElement("button", "open-profile", "View profile →");
    open.type = "button";
    open.addEventListener("click", () => showProfile(index));
    card.append(symbol, main, open);
    resultsList.appendChild(card);
  });
}

function addInfoCard(grid, label, value, wide = false) {
  const card = makeElement("div", "info-card" + (wide ? " wide" : ""));
  card.append(
    makeElement("div", "info-label", label),
    makeElement("div", "info-value", value || "Not available in source")
  );
  grid.appendChild(card);
}

function showProfile(index) {
  const record = currentRecords[index];
  if (!record) return;

  const name = valueOf(record, "CompanyName") || "Name not available";
  const id = valueOf(record, "CIN") || "Identifier not available";
  const status = valueOf(record, "CompanyStatus") || "Not available";
  const llp = isLLP(record);

  profileContent.replaceChildren();

  const hero = makeElement("div", "profile-hero");
  hero.append(
    makeElement("div", "eyebrow", llp ? "LIMITED LIABILITY PARTNERSHIP" : "REGISTERED COMPANY"),
    makeElement("h2", "", name),
    makeElement("div", "profile-id", id),
    makeElement("span", "profile-status", status)
  );
  profileContent.appendChild(hero);

  const heading = makeElement("h3", "section-title", "Registration & company details");
  profileContent.appendChild(heading);

  const grid = makeElement("div", "profile-grid");
  addInfoCard(grid, "Date of incorporation", formatDate(valueOf(record, "CompanyRegistrationdate_date")));
  addInfoCard(grid, "Registered state", valueOf(record, "CompanyStateCode"));
  addInfoCard(grid, "Registrar of Companies", valueOf(record, "CompanyROCcode"));
  addInfoCard(grid, "Company class", valueOf(record, "CompanyClass"));
  addInfoCard(grid, "Company category", valueOf(record, "CompanyCategory"));
  addInfoCard(grid, "Sub-category", valueOf(record, "CompanySubCategory"));
  addInfoCard(grid, "Listing status", valueOf(record, "Listingstatus"));
  addInfoCard(grid, "Industry / business activity", valueOf(record, "CompanyIndustrialClassification"));
  addInfoCard(grid, "NIC code", valueOf(record, "nic_code"));
  addInfoCard(grid, "Authorised capital", money(valueOf(record, "AuthorizedCapital")));
  addInfoCard(grid, "Paid-up capital", money(valueOf(record, "PaidupCapital")));
  addInfoCard(grid, "Registered office address", valueOf(record, "Registered_Office_Address"), true);
  profileContent.appendChild(grid);

  profileContent.appendChild(makeElement("h3", "section-title", "Directors, ownership & financial statements"));
  const unavailable = makeElement("div", "unavailable");
  unavailable.textContent = "These details are not supplied in the configured open company master dataset. This search does not identify a company owner, shareholders, directors, beneficial owners or full financial statements. Check the official MCA master-data and public-document services for additional records; some public documents may require login and payment.";
  profileContent.appendChild(unavailable);

  const actions = makeElement("div", "profile-actions");
  const mca = makeElement("a", "", "Open MCA portal ↗");
  mca.href = "https://www.mca.gov.in/";
  mca.target = "_blank";
  mca.rel = "noreferrer";
  const dataset = makeElement("a", "", "Open data.gov.in source ↗");
  dataset.href = "https://data.gov.in/catalog/company-master-data";
  dataset.target = "_blank";
  dataset.rel = "noreferrer";
  actions.append(mca, dataset);
  profileContent.appendChild(actions);

  profileSection.hidden = false;
  resultsSection.hidden = true;
  profileSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.getElementById("backButton").addEventListener("click", () => {
  profileSection.hidden = true;
  resultsSection.hidden = false;
  resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("exportButton").addEventListener("click", () => {
  if (!currentRecords.length) return;
  const columns = [
    ["Company name", "CompanyName"], ["CIN / LLPIN", "CIN"],
    ["Status", "CompanyStatus"], ["State", "CompanyStateCode"],
    ["Incorporation date", "CompanyRegistrationdate_date"],
    ["ROC", "CompanyROCcode"], ["Class", "CompanyClass"],
    ["Category", "CompanyCategory"], ["Sub-category", "CompanySubCategory"],
    ["Authorised capital", "AuthorizedCapital"], ["Paid-up capital", "PaidupCapital"],
    ["Registered address", "Registered_Office_Address"],
    ["Listing status", "Listingstatus"], ["NIC code", "nic_code"],
    ["Industry", "CompanyIndustrialClassification"]
  ];
  const escapeCsv = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const lines = [
    columns.map(([label]) => escapeCsv(label)).join(","),
    ...currentRecords.map(record => columns.map(([, key]) => escapeCsv(valueOf(record, key))).join(","))
  ];
  const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "CIN Scope-company-search.csv";
  link.click();
  URL.revokeObjectURL(url);
});

async function checkBackend() {
  try {
    const response = await fetch("/api/health");
    const health = await response.json();
    if (!health.apiKeyConfigured) {
      setStatus("Setup required: add your data.gov.in API key to the .env file, then restart the server.", "error");
    }
  } catch {
    setStatus("Start the Node.js server using npm start, then open http://localhost:3000.", "error");
  }
}
checkBackend();
