import { apiGet } from "../js/api.js";

function qs(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function showError(msg) {
  const box = document.getElementById("errorBox");
  box.textContent = msg;
  box.classList.remove("d-none");
}

function hideLoading() {
  document.getElementById("loadingBox").classList.add("d-none");
}

function escapeHtml(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatDMY(dateStr) {
  if (!dateStr) return "No Date";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "No Date";
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function statusBadgeClass(status) {
  // match your PHP logic
  switch (status) {
    case "Superseded":
    case "Suspended":
    case "Expired":
      return "badge badge-status badge-danger";
    case "Granted":
    case "Approved":
    case "Granted - Not Effective":
    case "Surrendered":
    case "Registered":
      return "badge badge-status badge-success";
    case "Proposed (application)":
      return "badge badge-status badge-warning";
    default:
      return "badge badge-status badge-light";
  }
}

function addRow(tbody, label, value, valueHtml = false) {
  if (value === undefined || value === null || value === "") return;

  const tr = document.createElement("tr");

  const td1 = document.createElement("td");
  td1.className = "w-25";
  td1.innerHTML = `<strong>${escapeHtml(label)}:</strong>`;

  const td2 = document.createElement("td");
  td2.innerHTML = valueHtml ? value : escapeHtml(value);

  tr.appendChild(td1);
  tr.appendChild(td2);
  tbody.appendChild(tr);
}

async function main() {
  const id = qs("id");
  if (!id) {
    hideLoading();
    showError("Missing id parameter.");
    return;
  }

  try {
    // PHP: curl_get($api_url . "rso/" . $_GET["id"])
    const rso = await apiGet(`rso/${encodeURIComponent(id)}`);

    // Title
    const rsoNumber = rso?.values?.rso_number || rso?.values?.ref_number || "";
    if (rsoNumber) document.title = `Registered Suitable Operators (RSOs) ${rsoNumber} | Queensland Government`;

    // Heading
    const accountName = rso?.entities?.[0]?.account_name || "";
    document.getElementById("detailsHeading").textContent =
      `Details of Suitable Operator ${accountName}`;

    // Details table
    const tbody = document.getElementById("detailsTableBody");

    addRow(tbody, "Entity Type", rso?.values?.entity_type);
    addRow(tbody, "Business Number", rso?.values?.bus_number);
    if (rso?.values?.reg_date) addRow(tbody, "RSO Registration Date", formatDMY(rso.values.reg_date));
    addRow(tbody, "Registration Number", rso?.values?.ref_number);

    const status = rso?.values?.reg_status;
    if (status) {
      const badge = `<span class="${statusBadgeClass(status)}" id="status_description">${escapeHtml(status)}</span>`;
      addRow(tbody, "Registration Status", badge, true);
    }

    const loc = rso?.values?.location;
    if (loc) addRow(tbody, "Location", String(loc).toUpperCase());

    document.getElementById("detailsBlock").classList.remove("d-none");

    // Related EAs
    const linked = rso?.linked_ea;
    if (Array.isArray(linked) && linked.length) {
      const eaTbody = document.getElementById("relatedEaTbody");
      eaTbody.innerHTML = "";

      for (const ea of linked) {
        const tr = document.createElement("tr");

        // old PHP: ../pages/ea.php?id=...
        // If you haven’t converted EA page yet, either keep .php temporarily or create ea.html later.
        const eaId = ea?.id;
        const ref = ea?.reference ?? "";
        const a = document.createElement("a");
        a.href = `../pages/ea.html?id=${encodeURIComponent(eaId)}`; // change to .php if needed temporarily
        a.textContent = ref;

        const tdRef = document.createElement("td");
        tdRef.appendChild(a);

        const tdType = document.createElement("td");
        tdType.textContent = ea?.type ?? "";

        const tdHolders = document.createElement("td");
        const holders = ea?.linked_ea_holders || [];
        tdHolders.innerHTML = holders.map(h => escapeHtml(h?.account_name ?? "")).join("<br/>");

        const tdEff = document.createElement("td");
        tdEff.textContent = ea?.date_effective ? formatDMY(ea.date_effective) : "No Date";

        const tdStatus = document.createElement("td");
        tdStatus.textContent = ea?.status ?? "";

        tr.append(tdRef, tdType, tdHolders, tdEff, tdStatus);
        eaTbody.appendChild(tr);
      }

      document.getElementById("relatedEaBlock").classList.remove("d-none");
    }

    hideLoading();
  } catch (e) {
    hideLoading();
    showError(`Could not load RSO details: ${e.message}`);
  }
}

main();