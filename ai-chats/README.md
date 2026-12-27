---
title: "CIN Checker Meaning"
source: "https://chatgpt.com/c/6b2fa160-39fc-83ee-bf7b-3fbfd64dbdf2"
site: ChatGPT
messages: 18
tags:
  - ai-chat
  - chatgpt
---

## User

what is a CIN checker

## ChatGPT

A **CIN Checker (Corporate Identification Number Checker)** is an online tool used to validate, decode and verify the Corporate Identification Number (CIN) assigned to a company registered in India.

Every company incorporated under the Ministry of Corporate Affairs (MCA) receives a unique 21-character CIN.

## 1. What is a CIN?

A CIN is a unique identification number assigned to an Indian company by the MCA.

Example (illustrative):

`U74999WB2020PTC123456`

A CIN contains 21 characters, and each section has a specific meaning.

## 2. How does a CIN work?

**U74999WB2020PTC123456**

| | |
|---|---|
| {#each [{v:"U",c:"#2563eb",d:"Listing status"},{v:"74999",c:"#0d9488",d:"Industry code"},{v:"WB",c:"#d97706",d:"State code"},{v:"2020",c:"#8b5cf6",d:"Year"},{v:"PTC",c:"#db2777",d:"Company type"},{v:"123456",c:"#64748b",d:"Registration number"}] as x} | {x.v} · {/each} |

{#each [{v:"U",d:"Unlisted company"},{v:"74999",d:"Industrial activity / NIC classification code"},{v:"WB",d:"West Bengal"},{v:"2020",d:"Year of incorporation"},{v:"PTC",d:"Private Limited Company"},{v:"123456",d:"Unique registration number"}] as x}

| | |
|---|---|
| {x.v} | {x.d} |

{/each}

Illustrative CIN breakdown. The number is not verified against MCA records.

## 3. What does a CIN Checker do?

A CIN Checker generally provides these features:

1. **CIN Validation:** Checks whether the entered CIN follows the correct 21-character format.
2. **CIN Decoding:** Breaks the CIN into individual components and explains their meanings.
3. **Company Identification:** Helps identify the company associated with a CIN.
4. **Company Details:** Can retrieve company name, registration date, status, registered address and other information when connected to an authoritative data source.
5. **Error Detection:** Identifies invalid formats, incorrect state codes or unsupported company-type codes.

## 4. CIN vs LLPIN

| CIN | LLPIN |
|---|---|
| Corporate Identification Number | Limited Liability Partnership Identification Number |
| Used for companies | Used for LLPs |
| 21 characters | 7 characters |
| Example: `U74999WB2020PTC123456` | Example: `AAB-1234` |

## 5. Who uses a CIN Checker?

- Chartered Accountants (CAs)
- Company Secretaries (CSs)
- Lawyers
- Business owners
- Investors
- Financial analysts
- Compliance professionals

**Practical example:** Suppose a CA receives a CIN from a client. Instead of manually checking all 21 characters, they enter it into a CIN Checker and immediately see the company type, state, incorporation year and industry classification.

**One important distinction:** A CIN format checker and a CIN verification tool are not the same. A format checker can validate and decode the number locally, whereas verifying whether a company actually exists and retrieving its official records requires authoritative company data, such as MCA records.

---

## User

means it is used to check company information like when the company is established, from which state it is located and other details

## ChatGPT

Yes, exactly! A **CIN Checker helps you identify a company and understand its registration-related information in India.**

For example, if you enter a company's CIN, you can get information such as:

| Information | What you learn |
|---|---|
| Company Name | Official registered name |
| Date of Incorporation | When the company was established |
| State | Where it is registered |
| ROC | Registrar of Companies responsible for it |
| Company Type | Private Limited, Public Limited, etc. |
| Industry Code | Business activity classification |
| Company Status | Active, Strike Off, etc. |
| Registered Address | Official registered office |
| Directors | Names of company directors |
| Financial Information | Available financial statements and figures |
| MCA Filings | Filed annual returns and other documents |

**For example:**

Suppose you want to investigate a company called ABC Technologies Pvt. Ltd.

You enter its CIN into a CIN Checker, and it helps you understand:
- When was ABC Technologies incorporated?
- In which state is it registered?
- Is it currently active?
- Who are its directors?
- What is its registered office?
- What financial information is available?
- What documents has it filed with the MCA?

**One important thing:** CIN decoding alone provides only basic information encoded in the number. To retrieve directors, financials, company status and original MCA documents, the checker needs access to company records.

In simple terms: **A CIN Checker is like a search engine for identifying and checking the registration details of Indian companies.**

## User

ok make a CIN checker use Html, CSS, javascript and render to host that website and please return the code first i will run it and give changes to made

## ChatGPT

I'll build this as a lightweight, professional **FileSure CIN & LLPIN Checker** using HTML, CSS and vanilla JavaScript.

I'll keep it designed for real users such as CAs, company secretaries, lawyers and business owners, rather than making it look like a college project.

### Features included in this first version

1. Bulk CIN and LLPIN input (one identifier per line).
2. Separate CIN and LLPIN validation.
3. Automatic uppercase conversion and whitespace cleanup.
4. Duplicate identifier detection.
5. CIN decoding: listing status, industry code, state, incorporation year, company type and ROC number.
6. Clear explanations of validation errors.
7. Expandable results to see how each CIN was decoded.
8. Copy results.
9. Download results as CSV.
10. Sample identifiers button.
11. Responsive design for desktop and mobile.

**Important:** This first version validates and decodes identifier formats locally. It does not connect to MCA databases, so it won't claim to verify actual company records or retrieve real directors, financials or incorporation documents.

## 1. Complete code

Create a file named `index.html`, paste the following code into it, and open it in your browser.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>FileSure | CIN & LLPIN Checker</title>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

:root {
  --navy: #142b49;
  --blue: #2563eb;
  --bg: #f5f7fb;
  --border: #e2e8f0;
  --text: #172b45;
  --muted: #64748b;
  --green: #15803d;
  --red: #dc2626;
  --amber: #b45309;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: 'Inter', sans-serif;
}

header {
  background: white;
  border-bottom: 1px solid var(--border);
  padding: 17px 6%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand {
  font-size: 22px;
  font-weight: 800;
  color: var(--navy);
  letter-spacing: -1px;
}

.brand span { color: var(--blue); }

.header-tag {
  font-size: 12px;
  color: var(--muted);
  font-weight: 600;
}

main {
  max-width: 1150px;
  margin: 45px auto;
  padding: 0 22px;
}

.intro { margin-bottom: 28px; }

.intro h1 {
  font-size: 30px;
  letter-spacing: -1px;
  margin: 0 0 10px;
}

.intro p {
  color: var(--muted);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.panel {
  background: white;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 22px;
  box-shadow: 0 3px 12px rgba(15,23,42,.025);
}

.panel-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  gap: 12px;
}

.panel h2 {
  font-size: 16px;
  margin: 0;
}

.hint {
  color: var(--muted);
  font-size: 12px;
}

textarea {
  width: 100%;
  min-height: 175px;
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 13px;
  line-height: 1.9;
  resize: vertical;
  outline: none;
  color: var(--text);
  background: #fcfdff;
}

textarea:focus {
  border-color: var(--blue);
  box-shadow: 0 0 0 3px #2563eb15;
}

.examples {
  margin-top: 10px;
  font-size: 11px;
  color: var(--muted);
  line-height: 1.8;
}

.examples code {
  font-family: 'IBM Plex Mono', monospace;
  color: var(--navy);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}

button {
  padding: 11px 16px;
  border-radius: 7px;
  border: 1px solid var(--border);
  background: white;
  color: var(--text);
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: .15s;
}

button:hover { background: #f1f5f9; }

button.primary {
  background: var(--blue);
  color: white;
  border-color: var(--blue);
}

button.primary:hover { background: #1d4ed8; }

button:disabled {
  opacity: .45;
  cursor: not-allowed;
}

#message {
  font-size: 12px;
  margin-top: 12px;
  color: var(--red);
  min-height: 16px;
}

.summary {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-bottom: 22px;
}

.stat {
  background: white;
  padding: 18px;
  border: 1px solid var(--border);
  border-radius: 10px;
}

.stat-label {
  color: var(--muted);
  font-size: 11px;
  font-weight: 600;
}

.stat-value {
  font-size: 25px;
  font-weight: 700;
  margin-top: 8px;
}

.stat-value.valid { color: var(--green); }
.stat-value.invalid { color: var(--red); }

.results-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 15px;
}

.results-header h2 {
  font-size: 17px;
  margin: 0;
}

.table-wrap {
  overflow-x: auto;
}

table {
  border-collapse: collapse;
  width: 100%;
  min-width: 700px;
  font-size: 12px;
}

th {
  background: #f8fafc;
  color: #64748b;
  text-align: left;
  padding: 13px 12px;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: .5px;
}

td {
  padding: 14px 12px;
  border-top: 1px solid var(--border);
  vertical-align: middle;
}

.mono {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 11px;
}

.status {
  display: inline-block;
  padding: 5px 9px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 700;
}

.status.valid {
  background: #dcfce7;
  color: #166534;
}

.status.invalid {
  background: #fee2e2;
  color: #991b1b;
}

.status.duplicate {
  background: #fef3c7;
  color: #92400e;
}

.details-btn {
  color: var(--blue);
  background: transparent;
  border: none;
  padding: 5px;
}

.detail-row td {
  background: #f8fafc;
  padding: 17px;
}

.decode-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.decode-item {
  padding: 10px;
  background: white;
  border: 1px solid var(--border);
  border-radius: 6px;
}

.decode-item small {
  display: block;
  color: var(--muted);
  font-size: 10px;
  margin-bottom: 6px;
}

.decode-item strong {
  font-size: 12px;
  overflow-wrap: anywhere;
}

.error-list {
  color: var(--red);
  line-height: 1.8;
  font-size: 12px;
}

.empty {
  text-align: center;
  padding: 35px 15px;
  color: var(--muted);
  font-size: 13px;
}

.note {
  margin-top: 20px;
  background: #eff6ff;
  border: 1px solid #dbeafe;
  color: #1e40af;
  padding: 14px;
  border-radius: 8px;
  font-size: 11px;
  line-height: 1.7;
}

footer {
  text-align: center;
  color: var(--muted);
  font-size: 11px;
  padding: 25px;
  border-top: 1px solid var(--border);
  background: white;
}

[hidden] { display: none !important; }

@media(max-width:700px) {
  main { margin: 28px auto; padding: 0 14px; }
  .intro h1 { font-size: 24px; }
  .summary { grid-template-columns: repeat(2,1fr); }
  .panel { padding: 17px; }
  .decode-grid { grid-template-columns: repeat(2,1fr); }
  .header-tag { display: none; }
  .actions button { flex: 1 1 40%; }
}
</style>
</head>

<body>

<header>
  <div class="brand">File<span>Sure</span></div>
  <div class="header-tag">INDIAN CORPORATE IDENTIFICATION TOOLS</div>
</header>

<main>

  <section class="intro">
    <h1>CIN & LLPIN Checker</h1>
    <p>
      Validate and decode Indian Corporate Identification Numbers
      and Limited Liability Partnership Identification Numbers.
      Enter multiple identifiers to check them together.
    </p>
  </section>

  <section class="panel">
    <div class="panel-heading">
      <h2>Enter identification numbers</h2>
      <span class="hint">One identifier per line</span>
    </div>

    <textarea id="identifierInput"
      placeholder="Enter CIN or LLPIN here...&#10;&#10;Example:&#10;U74999WB2020PTC123456&#10;AAB-1234"></textarea>

    <div class="examples">
      CIN: <code>U74999WB2020PTC123456</code><br>
      LLPIN: <code>AAB-1234</code>
    </div>

    <div class="actions">
      <button class="primary" id="validateBtn">Validate identifiers</button>
      <button id="sampleBtn">Load sample identifiers</button>
      <button id="clearBtn">Clear input</button>
    </div>

    <div id="message" role="status" aria-live="polite"></div>
  </section>

  <section id="resultsSection" hidden>

    <div class="summary">
      <div class="stat">
        <div class="stat-label">Total processed</div>
        <div class="stat-value" id="totalCount">0</div>
      </div>
      <div class="stat">
        <div class="stat-label">Valid formats</div>
        <div class="stat-value valid" id="validCount">0</div>
      </div>
      <div class="stat">
        <div class="stat-label">Invalid formats</div>
        <div class="stat-value invalid" id="invalidCount">0</div>
      </div>
      <div class="stat">
        <div class="stat-label">Duplicates</div>
        <div class="stat-value" id="duplicateCount">0</div>
      </div>
    </div>

    <section class="panel">
      <div class="results-header">
        <h2>Validation results</h2>
        <div class="actions" style="margin:0">
          <button id="copyBtn">Copy results</button>
          <button id="csvBtn" class="primary">Download CSV</button>
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Identifier</th>
              <th>Type</th>
              <th>Result</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody id="resultsBody"></tbody>
        </table>
      </div>

      <div class="note">
        <strong>Verification notice:</strong>
        A valid format means the identifier follows the structural
        rules checked by this tool. It does not confirm that the
        company or LLP exists, is active, or has matching MCA records.
        Official verification requires authoritative MCA data.
      </div>
    </section>
  </section>

</main>

<footer>
  FileSure · CIN & LLPIN Checker · Format validation only
</footer>

<script>
const input = document.getElementById("identifierInput");
const message = document.getElementById("message");
const resultsSection = document.getElementById("resultsSection");
const resultsBody = document.getElementById("resultsBody");

let results = [];

const STATES = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DD: "Daman and Diu",
  DL: "Delhi",
  DN: "Dadra and Nagar Haveli",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JK: "Jammu and Kashmir",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  LD: "Lakshadweep",
  MP: "Madhya Pradesh",
  MH: "Maharashtra",
  MN: "Manipur",
  ML: "Meghalaya",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  PY: "Puducherry",
  PB: "Punjab",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TS: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UK: "Uttarakhand",
  WB: "West Bengal"
};

const COMPANY_TYPES = {
  PTC: "Private Limited Company",
  PLC: "Public Limited Company",
  OPC: "One Person Company",
  NPL: "Non-Profit Company",
  FLC: "Foreign Company",
  FTC: "Foreign Company",
  SGC: "State Government Company",
  GOI: "Government of India Company",
  GAP: "Government Associate Company",
  GAT: "Government Associate Company",
  ULL: "Unlimited Liability Company"
};

function decodeCIN(cin) {
  const parts = {
    listing: cin[0],
    industry: cin.slice(1, 6),
    stateCode: cin.slice(6, 8),
    year: cin.slice(8, 12),
    companyCode: cin.slice(12, 15),
    rocNumber: cin.slice(15, 21)
  };

  return {
    ...parts,
    listingName: parts.listing === "L" ? "Listed" : "Unlisted",
    state: STATES[parts.stateCode] || "Unknown / unsupported state code",
    companyType: COMPANY_TYPES[parts.companyCode] ||
      "Unrecognised company type code"
  };
}

function validateCIN(value) {
  const errors = [];

  if (value.length !== 21) {
    errors.push("CIN must contain exactly 21 characters.");
  }

  if (!/^[LU]/.test(value)) {
    errors.push("First character must be L or U.");
  }

  if (!/^[A-Z0-9]{1}/.test(value)) {
    errors.push("Invalid listing status character.");
  }

  if (!/^[A-Z][A-Z0-9]{20}$/.test(value)) {
    errors.push("CIN contains unsupported characters.");
  }

  if (value.length === 21) {
    if (!/^\d{5}$/.test(value.slice(1, 6))) {
      errors.push("Industry code must contain 5 digits.");
    }

    if (!STATES[value.slice(6, 8)]) {
      errors.push("Unrecognised state code: " + value.slice(6, 8));
    }

    const year = Number(value.slice(8, 12));
    if (year < 1857 || year > new Date().getFullYear()) {
      errors.push("Incorporation year is outside the supported range.");
    }

    if (!/^[A-Z]{3}$/.test(value.slice(12, 15))) {
      errors.push("Company type must contain 3 letters.");
    }

    if (!/^\d{6}$/.test(value.slice(15, 21))) {
      errors.push("ROC registration number must contain 6 digits.");
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    decoded: value.length === 21 ? decodeCIN(value) : null
  };
}

function validateLLPIN(value) {
  const valid = /^[A-Z]{3}-?\d{4}$/.test(value);

  return {
    valid,
    errors: valid ? [] : [
      "LLPIN must contain 3 letters followed by 4 digits (hyphen optional)."
    ],
    decoded: valid ? {
      prefix: value.slice(0, 3),
      number: value.slice(-4)
    } : null
  };
}

function detectType(value) {
  if (/^[LU]/.test(value) || value.length === 21) return "CIN";
  if (/^[A-Z]{3}-?\d{4}$/.test(value) || /^[A-Z]{3}/.test(value)) {
    return "LLPIN";
  }
  return "Unknown";
}

function processIdentifiers() {
  message.textContent = "";
  const raw = input.value.split(/\r?\n/);
  const entries = raw.map((v, i) => ({
    original: v,
    value: v.trim().replace(/\s+/g, "").toUpperCase(),
    line: i + 1
  })).filter(item => item.value !== "");

  if (!entries.length) {
    message.textContent = "Please enter at least one CIN or LLPIN.";
    resultsSection.hidden = true;
    return;
  }

  const seen = new Set();

  results = entries.map(item => {
    const value = item.value;
    const type = detectType(value);
    const duplicate = seen.has(value);
    seen.add(value);

    let check;

    if (type === "CIN") {
      check = validateCIN(value);
    } else if (type === "LLPIN") {
      check = validateLLPIN(value);
    } else {
      check = {
        valid: false,
        errors: ["Unable to identify this identifier as a CIN or LLPIN."],
        decoded: null
      };
    }

    return {
      ...item,
      type,
      duplicate,
      valid: check.valid,
      errors: check.errors,
      decoded: check.decoded
    };
  });

  renderResults();
}

function renderResults() {
  const valid = results.filter(r => r.valid && !r.duplicate).length;
  const invalid = results.filter(r => !r.valid).length;
  const duplicates = results.filter(r => r.duplicate).length;

  document.getElementById("totalCount").textContent = results.length;
  document.getElementById("validCount").textContent = valid;
  document.getElementById("invalidCount").textContent = invalid;
  document.getElementById("duplicateCount").textContent = duplicates;

  resultsBody.innerHTML = "";

  results.forEach((r, index) => {
    const status = r.duplicate ? "Duplicate" :
      r.valid ? "Valid format" : "Invalid format";

    const statusClass = r.duplicate ? "duplicate" :
      r.valid ? "valid" : "invalid";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td class="mono"></td>
      <td>${r.type}</td>
      <td><span class="status ${statusClass}">${status}</span></td>
      <td><button class="details-btn" data-index="${index}">
        ${r.type === "CIN" && r.decoded ? "Decode / issues" : "View details"} ↓
      </button></td>
    `;

    row.children[1].textContent = r.value;
    resultsBody.appendChild(row);

    const detail = document.createElement("tr");
    detail.className = "detail-row";
    detail.hidden = true;

    const cell = document.createElement("td");
    cell.colSpan = 5;

    if (r.errors.length) {
      const errors = document.createElement("div");
      errors.className = "error-list";
      errors.textContent = "Issues: " + r.errors.join(" ");
      cell.appendChild(errors);
    }

    if (r.duplicate) {
      const duplicateNote = document.createElement("p");
      duplicateNote.textContent =
        "This identifier has already appeared earlier in the input.";
      duplicateNote.style.color = "#92400e";
      cell.appendChild(duplicateNote);
    }

    if (r.decoded && r.type === "CIN") {
      const d = r.decoded;
      const fields = [
        ["Listing status", d.listing, d.listingName],
        ["Industry code", d.industry, "Five-digit industry classification"],
        ["State code", d.stateCode, d.state],
        ["Incorporation year", d.year, d.year],
        ["Company type", d.companyCode, d.companyType],
        ["ROC number", d.rocNumber, "Six-digit registration number"]
      ];

      const grid = document.createElement("div");
      grid.className = "decode-grid";

      fields.forEach(([label, code, description]) => {
        const item = document.createElement("div");
        item.className = "decode-item";
        const small = document.createElement("small");
        small.textContent = label;
        const strong = document.createElement("strong");
        strong.textContent = code + " — " + description;
        item.append(small, strong);
        grid.appendChild(item);
      });

      cell.appendChild(grid);
    }

    if (r.decoded && r.type === "LLPIN") {
      const info = document.createElement("p");
      info.textContent =
        "LLPIN structure: prefix " + r.decoded.prefix +
        " and registration number " + r.decoded.number +
        ". This is a format check, not an MCA record lookup.";
      cell.appendChild(info);
    }

    detail.appendChild(cell);
    resultsBody.appendChild(detail);
  });

  resultsBody.querySelectorAll(".details-btn").forEach(button => {
    button.addEventListener("click", () => {
      const detail = button.closest("tr").nextElementSibling;
      detail.hidden = !detail.hidden;
      button.textContent = detail.hidden ? "View details ↓" : "Hide details ↑";
    });
  });

  resultsSection.hidden = false;
}

function csvEscape(value) {
  return '"' + String(value ?? "").replace(/"/g, '""') + '"';
}

function downloadCSV() {
  if (!results.length) return;

  const headers = [
    "Identifier", "Type", "Format Valid", "Duplicate",
    "Listing Status", "Industry Code", "State Code",
    "State", "Incorporation Year", "Company Type",
    "Company Type Description", "ROC Number", "Errors"
  ];

  const rows = results.map(r => {
    const d = r.decoded || {};
    return [
      r.value, r.type, r.valid ? "Yes" : "No",
      r.duplicate ? "Yes" : "No",
      d.listing || "", d.industry || "",
      d.stateCode || "", d.state || "",
      d.year || "", d.companyCode || "",
      d.companyType || "", d.rocNumber || "",
      r.errors.join("; ")
    ];
  });

  const csv = "\uFEFF" + [
    headers, ...rows
  ].map(row => row.map(csvEscape).join(",")).join("\r\n");

  const blob = new Blob([csv], {type: "text/csv;charset=utf-8;"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "filesure-validation-results.csv";
  link.click();
  URL.revokeObjectURL(url);
}

async function copyResults() {
  if (!results.length) return;

  const text = [
    "Identifier | Type | Result | Details",
    ...results.map(r =>
      `${r.value} | ${r.type} | ${r.valid ? "Valid format" : "Invalid format"} | ${r.errors.join("; ") || "No format errors"}`
    )
  ].join("\n");

  try {
    await navigator.clipboard.writeText(text);
    message.style.color = "#15803d";
    message.textContent = "Results copied to clipboard.";
  } catch {
    message.style.color = "#dc2626";
    message.textContent = "Clipboard access failed. Try using Download CSV.";
  }
}

document.getElementById("validateBtn").addEventListener("click", processIdentifiers);

document.getElementById("sampleBtn").addEventListener("click", () => {
  input.value = [
    "U74999WB2020PTC123456",
    "L17110MH2015PLC123456",
    "U72900KA2018OPC123456",
    "AAB-1234",
    "AAA-5678",
    "U74999WB2020PTC123456",
    "INVALID123"
  ].join("\n");

  processIdentifiers();
});

document.getElementById("clearBtn").addEventListener("click", () => {
  input.value = "";
  results = [];
  resultsSection.hidden = true;
  message.textContent = "";
});

document.getElementById("csvBtn").addEventListener("click", downloadCSV);
document.getElementById("copyBtn").addEventListener("click", copyResults);

</script>
</body>
</html>
```

## 2. How to run it

1. Create a folder named `FileSure-CIN-Checker`.
2. Inside it, create `index.html`.
3. Paste the complete code.
4. Save the file.
5. Double-click `index.html` to open it in Chrome or Edge.

No installation, Node.js, database or backend is required.

## 3. What I want you to test

- [ ] Enter a valid-looking CIN.
- [ ] Enter an invalid CIN.
- [ ] Enter multiple CINs together.
- [ ] Enter an LLPIN.
- [ ] Enter duplicate identifiers.
- [ ] Test Copy Results.
- [ ] Test Download CSV.
- [ ] Expand the Decode / Issues section.
- [ ] Test the website on mobile.

**One important limitation in this version:** Company names, directors, financial records and actual MCA registration status are not fetched yet. Those will require a separate data integration.

## 4. Next step

Run this first version and show me a screenshot or tell me what you want changed.

We'll improve it iteratively, keeping the code lightweight and the interface suitable for a real FileSure product rather than unnecessarily complicating it.

## User

can you add a feature to search through company name and in result it also show company related some information like Someone Search jio it should show CIN & LLPIN along with some information of a company like who is the owner, and some basic information about comapny

## ChatGPT

Yes. This would make FileSure much more useful. Instead of being only a CIN/LLPIN decoder, it would become a **Company Search & Information Platform**.

For example, someone searches for **Jio**, and FileSure displays matching registered companies, allowing them to open a company profile.

One important distinction: a company doesn't always have one individual owner. We should show directors, managing directors, promoters and shareholders separately wherever reliable records are available. We shouldn't label a director as the owner.

## 1. New feature: Search by company name

| | |
|---|---|
| **FileSure** | Proposed interface |

**Find any Indian company**

<small>Search using a company name, CIN or LLPIN.</small>

| | |
|---|---|
| Jio | Search |

**Matching companies**

| | |
|---|---|
| J | **Reliance Jio Infocomm Limited** CIN: U72900GJ2007PLC105869 Public Limited · Gujarat · Example |

<small>Illustrative interface only. The displayed CIN is not verified.</small>

## 2. What information should the results show?

| Category | Information |
|---|---|
| Basic details | Company name, CIN/LLPIN |
| Registration | Incorporation date, state, ROC |
| Company status | Active, inactive, strike off |
| Business | Industry, business activity |
| Management | Directors, managing directors |
| Ownership | Promoters and shareholders, if available |
| Financials | Paid-up capital, authorised capital, financial statements |
| Address | Registered office |
| Documents | Annual returns, balance sheets, MCA filings |

## 3. Company profile page

When someone clicks a search result, it should open a detailed company profile with sections:

- Overview
- Registration details
- Directors and management
- Ownership and shareholding
- Financial information
- Registered address
- MCA documents and filings

This is more useful than showing all information in a single crowded result.

## 4. Where will the information come from?

For reliable results, I suggest using these sources:

1. **MCA Company Master Data** – Official company and LLP records.
2. **Data.gov.in Company Master Data** – Government-published company datasets, including CIN, company name, registration date, status and registered state.
3. **MCA Services** – Official company master data and public document services.

Directors and signatories can be retrieved through MCA master data. Shareholder and beneficial ownership information may require accessing filed public documents, potentially with fees.[^1][^2]

## 5. One decision before I build the next version

Do you want the company search to work with:

{@body const [mode,setMode] = DIL.useState("real")}

**Choose the search approach**

**Real company database search** Search actual Indian companies and retrieve available company records using government datasets or a suitable API. Requires data integration and possibly an API key/backend. **Demo search first** Use sample company records such as Jio, Reliance and Tata to build and test the interface before connecting real data. **Both (recommended)** Build the complete search interface with sample records now, but structure it so we can connect a real company database later.

Continue

My recommendation is **Both**. This lets us develop FileSure properly without pretending sample company information is verified official data.

[^1]: [MCA21 Application](https://www.mca.gov.in/Ministry/pdf/MCAV2Release2_Help.pdf?utm_source=chatgpt.com#page=25)
[^2]: [FAQs Topic- Business Entry <table id="e1"> <tr>](https://apps.dpiit.gov.in/b-ready/assets/FAQ-Bussiness%20Entry.pdf?utm_source=chatgpt.com#page=16)

## User

For FileSure company search, I choose: real. Please build the next version and provide the complete runnable HTML, CSS and JavaScript code.

## ChatGPT

For the real-data version, I'll change FileSure from a standalone CIN decoder into a company-information search application.

There is one important technical change: **HTML, CSS and JavaScript alone cannot securely connect to a private company-data API.** We'll keep the frontend in those three technologies and add a small backend to communicate with the data provider, protect API credentials and return company information.

The new version will support:

- Search by company name, CIN or LLPIN.
- Display matching registered companies.
- Company profile with incorporation date, registration state and company status.
- Directors and signatories, where available.
- Shareholding and ownership information, where available in public records.
- Authorised and paid-up capital.
- Registered office address.
- Financial information and MCA filing information, where accessible.
- CIN and LLPIN decoding.
- CSV export and expandable results.

I will distinguish verified official information from information that isn't available, rather than inventing company details.

## 1. Download the complete project

| | |
|---|---|
| **FileSure Real Company Search** HTML · CSS · JavaScript · Node.js backend Created and syntax-checked |  |

[Download complete project ZIP](sandbox:/mnt/data/filesure-real-company-search.zip)

**Individual source files**

  - [index.html](sandbox:/mnt/data/filesure-real-company-search/index.html)
  - [styles.css](sandbox:/mnt/data/filesure-real-company-search/styles.css)
  - [app.js](sandbox:/mnt/data/filesure-real-company-search/app.js)
  - [server.js](sandbox:/mnt/data/filesure-real-company-search/server.js)
  - [package.json](sandbox:/mnt/data/filesure-real-company-search/package.json)
  - [README.md](sandbox:/mnt/data/filesure-real-company-search/README.md)
  - [.env.example](sandbox:/mnt/data/filesure-real-company-search/.env.example)

## 2. Configure the real company database

I'm using the Ministry of Corporate Affairs dataset published through the Government of India's Open Government Data platform.

It contains company names, CIN, registration date, status, registered state, ROC, authorised capital, paid-up capital and registered office address.[^3][^4]

**Setup:**

1. Register at [data.gov.in](https://data.gov.in/).
2. Generate your API key.
3. Extract the ZIP.
4. Open the project folder in VS Code.
5. Copy `.env.example` and rename the copy to `.env`.
6. Paste your API key into the `.env` file.
7. Open the terminal and run:

```bash
npm start
```

8. Open `http://localhost:3000`.

You need Node.js 18 or newer.

## 3. Important limitations

There are two things I want to be transparent about:

- **Partial name search:** The selected government API supports exact company-name matching, not fuzzy matching. Searching `Jio` alone won't necessarily return Reliance Jio. Searching the full registered legal name is required.[^5][^4]
- **Directors and owners:** This dataset does not provide directors, shareholders or beneficial owners. Those require additional sources. MCA provides separate master-data and public-document services, and some document access requires payment.[^6][^7][^8]

## 4. What I want to achieve in the next iteration

My intended direction is to make FileSure a comprehensive Indian company-information platform:

- Partial company-name search (e.g. Jio).
- Company profiles with official registration details.
- Directors and management information.
- Ownership and shareholding information.
- Financial statements and filing history.
- CIN and LLPIN checker integrated into the same platform.

**First, configure your API key and run this version.** Once you've tested it, share the results or any errors. We can then improve the search functionality and data coverage without compromising the accuracy of company records.

[^3]: [Company Master Data](https://data.gov.in/catalog/company-master-data?utm_source=chatgpt.com)
[^4]: [MCA company master data (India)](https://documentation.cluedin.net/govern/rest-api-enricher-samples/mca-india?utm_source=chatgpt.com)
[^5]: [mca-signal/docs/PROVIDERS.md at master · Rahul96A/mca-signal](https://github.com/Rahul96A/mca-signal/blob/master/docs/PROVIDERS.md?utm_source=chatgpt.com)
[^6]: [MCA21 Application](https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf?utm_source=chatgpt.com#page=24)
[^7]: [MCA21 Application](https://www.mca.gov.in/Ministry/pdf/MCAV2Release2_Help.pdf?utm_source=chatgpt.com#page=35)
[^8]: [Is there an official MCA API? Indian company data](https://datagalactica.com/blog/mca-company-data-api?utm_source=chatgpt.com)

## User

in env file i have to write my API in DATA_GOV_IN_API_KEY=XXXXXXXXXXXXXXXXXXXXXXXXXXXXX without double cout string

## ChatGPT

Yes, correct. Enter your API key **without double quotes**.

Your `.env` file should look like this:

```env
DATA_GOV_IN_API_KEY=XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
DATA_GOV_IN_BASE_URL=https://api.data.gov.in/resource
PORT=3000
```

Replace the `X` characters with your actual API key.

**Remember:**
- No double quotes (`" "`).
- No single quotes (`' '`).
- No spaces around `=`.
- Save the `.env` file.
- Restart the server using `npm start`.

Keep your API key private. Don't share it in screenshots or GitHub.

## User

It is not showing results i have also dataset API is configured and i have also try to find the error but i could not find can you try to find this and explain why it is not showing

## ChatGPT

I found the main bug in the backend code from the FileSure project. **Your API response is most likely being mistaken for an error, even when the government API has returned a successful response.**

The clue is the red message in your screenshot: `Resource lists`.

Here's what is happening:

- The data.gov.in API can return `"status": "ok"` together with `"message": "Resource lists"`.
- Your `server.js` currently treats *any* non-empty `message` field as an error.
- So even if the API has returned company records successfully, your server throws an error and the frontend never displays them.

The problematic condition is:

```js
if (!response.ok || body?.status === "error" || body?.message) {
```

The last part, `|| body?.message`, is the likely cause. `Resource lists` is a normal API response message in this case, not necessarily an error.

## 1. Fix `server.js`

Find this block:

```js
if (!response.ok || body?.status === "error" || body?.message) {
  const error = new Error(
    body?.message || body?.error || `Data provider returned HTTP ${response.status}.`
  );
  error.statusCode = response.status === 429 ? 429 : 502;
  throw error;
}
```

Replace it with:

```js
if (!response.ok || body?.status === "error") {
  const error = new Error(
    body?.error ||
    (body?.status === "error" ? body?.message : null) ||
    `Data provider returned HTTP ${response.status}.`
  );

  error.statusCode = response.status === 429 ? 429 : 502;
  throw error;
}

if (!Array.isArray(body?.records)) {
  const error = new Error(
    "The API responded, but the response did not contain a valid records array."
  );
  error.statusCode = 502;
  throw error;
}
```

This allows successful responses containing `"message": "Resource lists"` to pass through.

## 2. Restart and test

After saving `server.js`:

1. Stop the existing server using `Ctrl + C`.
2. Start it again:

```bash
npm start
```

3. Open this address in your browser:

```text
http://localhost:3000/api/health
```

You should see something like:

```json
{
  "ok": true,
  "apiKeyConfigured": true
}
```

4. Now test the actual search endpoint:

```text
http://localhost:3000/api/search?type=name&query=RELIANCE%20INDUSTRIES%20LIMITED
```

You should receive a JSON response containing `records`, if the provider returns a matching record.

## 3. One more thing about your dataset

I checked the official MCA Company Master Data resource. It includes fields such as CIN, CompanyName, ROC, company category and other registration details. However, its published notes say the underlying data is up to 3 November 2023, even though the resource page shows a later update date.[^9][^10]

That is a separate limitation from the error you're seeing.

## 4. I want to verify the fix with your actual API response

If the change above doesn't solve it, please share these two things:

- The JSON response from `/api/search?...` (remove or hide your API key if it appears).
- The terminal output immediately after you click Search.

**Do not share your API key.**

My assessment: the `body?.message` condition is a definite bug in the code I previously supplied, and it explains the exact `Resource lists` message in your screenshot. Let's fix that first before changing the frontend or replacing the dataset integration.

[^9]: [Registrars of Companies (RoC)-wise Company Master Data](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data?utm_source=chatgpt.com)
[^10]: [Company Master Data](https://data.gov.in/datasets_webservices/datasets/603037492?utm_source=chatgpt.com)

## User

its working now i have also check some names it is showing Company name ,associate state , CIN number and other details

## ChatGPT

Great! That means the connection between your FileSure frontend, Node.js backend and the data.gov.in API is now working correctly.

Your company search is successfully retrieving records from the MCA dataset.

**The next important step is improving the company profile.** I suggest developing it in stages:

1. **Company overview:** Legal name, CIN, company status and incorporation date.
2. **Registration details:** ROC, registered state, company category, class and listing status.
3. **Capital details:** Authorised capital and paid-up capital.
4. **Registered office:** Full registered address.
5. **Management:** Directors and their DINs, where reliable data is available.
6. **Financial information:** Available financial filings and statements, with source and reporting year.

One important distinction: company directors are not necessarily company owners. We should display directors, shareholders and beneficial owners separately.

**My recommendation:** Before adding more features, let's improve the company profile page so it looks like a professional company-information report, with clearly organised sections and a source/date indicator.

I can update your existing HTML, CSS and JavaScript without disturbing the working API integration.

## User

i think it looks good and i don't want to add more features because it is showing various information about company like Date of incorporation,Registered state,Registrar of Companies,Company class,Company category,Sub-category,Listing status,Industry / business activity,NIC code,Authorised capital,Paid-up capital. And if i add more feature it may lead to give important and private information of the company, that much information is enough

## ChatGPT

I agree with your approach. **FileSure should provide useful company-registration information without unnecessarily exposing sensitive or private business information.**

The information you currently display is already sufficient for a useful company-information lookup:

- Date of incorporation
- Registered state
- Registrar of Companies
- Company class, category and sub-category
- Listing status
- Industry / business activity
- NIC code
- Authorised capital
- Paid-up capital

I would keep this scope unchanged.

There is also a good product-design principle here: **more information does not always mean a better product.** A focused, reliable and easy-to-understand company search tool can be more valuable than one trying to display everything.

I'd suggest only three things going forward:

1. Keep the information sourced from official records.
2. Clearly mention the dataset's last update date and limitations.
3. Avoid presenting unavailable or unverified information as facts.

One small distinction: these company master-data fields are generally public registration information, not private credentials or confidential records. Still, limiting FileSure to its intended purpose is a sensible decision.

**My recommendation: freeze the feature scope for now. Focus on accuracy, reliability and user experience rather than adding more company information.**
