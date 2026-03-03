console.log("✅ search/rso.js loaded");

import { apiGet } from "/js/api.js";
import { CONFIG } from "/js/config.js";

const entitySelect = document.getElementById("entity_type");
const entityTypeErr = document.getElementById("entityTypeErr");
const xlsxLink = document.getElementById("xlsxLink");
const clearBtn = document.getElementById("clearBtn");
const searchBtn = document.getElementById("searchBtn");

console.log("searchBtn:", searchBtn);

if (xlsxLink) {
  xlsxLink.href = `${CONFIG.docBase}register-documents-rso/rso-register.xlsx`;
}

async function loadEntityTypes() {
  entitySelect.innerHTML = "";
  entityTypeErr.classList.add("d-none");

  try {
    const list = await apiGet("search-entitytype-rso");
    if (!Array.isArray(list)) throw new Error("Unexpected response");

    for (const item of list) {
      const opt = document.createElement("option");
      opt.value = String(item.id ?? "");
      opt.textContent = String(item.text ?? "");
      entitySelect.appendChild(opt);
    }
  } catch (e) {
    entityTypeErr.textContent = `Could not load entity types: ${e.message}`;
    entityTypeErr.classList.remove("d-none");
  }
}

loadEntityTypes();

function buildParams() {
  const params = new URLSearchParams();

  // multi-select
  Array.from(entitySelect.selectedOptions).forEach(o =>
    params.append("entity_type", o.value)
  );

  const holder = document.getElementById("holder")?.value?.trim() ?? "";
  const bus = document.getElementById("bus_number")?.value?.trim() ?? "";
  const from = document.getElementById("date_from")?.value ?? "";
  const to = document.getElementById("date_to")?.value ?? "";
  const location = document.getElementById("location")?.value?.trim() ?? "";

  if (holder) params.set("holder", holder);
  if (bus) params.set("bus_number", bus);
  if (from) params.set("date_from", from);
  if (to) params.set("date_to", to);
  if (location) params.set("location", location);

  return params;
}

function goToResults() {
  const params = buildParams();

  // behave like old site: require at least one field
  if ([...params.keys()].length === 0) {
    alert("Enter one or more fields in the search form.");
    return;
  }

  const url = new URL("/results/rso.html", window.location.origin);
  url.search = params.toString();

  console.log("Navigating to:", url.toString());
  window.location.assign(url.toString());
}

searchBtn.addEventListener("click", goToResults);

clearBtn.addEventListener("click", () => {
  document.getElementById("searchForm").reset();
  Array.from(entitySelect.options).forEach(o => (o.selected = false));
});

searchBtn?.addEventListener("click", (e) => {
  console.log("Search clicked", e);
  goToResults();
});