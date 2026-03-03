import { apiGet } from "../js/api.js";
import { CONFIG } from "../js/config.js";

function getQuery() {
  const qs = new URLSearchParams(window.location.search);
  return {
    entity_type: qs.getAll("entity_type").filter(Boolean),
    holder: qs.get("holder") || "",
    bus_number: qs.get("bus_number") || "",
    date_from: qs.get("date_from") || "",
    date_to: qs.get("date_to") || "",
    location: qs.get("location") || "",
  };
}

function escapeHtml(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function loadRefresh() {
  try {
    const refresh = await apiGet("search-refresh-rso");
    document.getElementById("refreshValue").textContent = refresh ?? "";
  } catch {
    document.getElementById("refreshValue").textContent = "Unavailable";
  }
}

function initDataTable(query) {
  $.fn.DataTable.ext.pager.numbers_length = 5;
  $.fn.dataTable.ext.errMode = "none";

  $("#results").DataTable({
    dom:
      "<'row'<'col-sm-12 col-md-6'l><'col-sm-12 col-md-6'B>>" +
      "<'row'<'col-sm-12'tr>>" +
      "<'row'<'col-sm-12 col-md-5'i><'col-sm-12 col-md-7'p>>",
    lengthMenu: [
      [50, 100, 500, 1000],
      [50, 100, 500, 1000],
    ],
    language: {
      processing:
        '<i class="fa fa-refresh fa-spin fa-3x fa-fw"></i><p>Searching for records...</p>',
      emptyTable:
        'Your search did not match any records... <a href="../search/rso.html">return to search page</a>',
      zeroRecords:
        'Your search did not match any records... <a href="../search/rso.html">return to search page</a>',
      sLengthMenu: "Show _MENU_ records",
      info: "Showing _START_ to _END_ of _TOTAL_ records",
    },
    scrollX: true,
    processing: true,
    serverSide: true,

    ajax: {
      // EXACT equivalent of your old rso-server.php proxy target
      url: new URL("rso/", CONFIG.apiBase).toString(),

      data: function (d) {
        // These must match what your backend expects (same names as PHP)
        d.holder = query.holder;
        d.bus_number = query.bus_number;
        d.date_from = query.date_from;
        d.date_to = query.date_to;
        d.location = query.location;
        d.entity_type = query.entity_type.join(",");
      },
      dataSrc: function (json) {
        if (json?.error) console.warn("API error:", json.error);
        return json.data || [];
      }
    },

    columns: [
      { data: "values.entity_type" },
      {
        data: "entities",
        orderable: false,
        render: function (data, type, row) {
          if (!Array.isArray(data) || data.length === 0) return "";
          const name = data[0].account_name;
          const id = row.values?.id;
          if (!name || !id) return "";
          return `<a href="../pages/rso.html?id=${encodeURIComponent(id)}">${escapeHtml(name)}</a>`;
        },
      },
      { data: "values.bus_number" },
      {
        data: "values.reg_date",
        render: function (data) {
          if (!data) return "No date";
          return moment(data).format("DD/MM/YYYY");
        },
      },
      { data: "values.ref_number" },
      { data: "values.reg_status" },
      { data: "values.location" },
    ],

    buttons: [
      {
        extend: "excel",
        className: "btn btn-link",
        titleAttr: "Export view",
        text: '<i class="fa fa-download"></i>  Export view',
        init: function (api, node) {
          $(node).removeClass("dt-button buttons-excel buttons-html5");
        },
      },
    ],
  })
    .order([1, "asc"])
    .draw();
}

(async function main() {
  const query = getQuery();

  // if no search terms, behave like PHP redirect
  const hasAny =
    query.entity_type.length ||
    query.holder || query.bus_number || query.date_from || query.date_to || query.location;

  if (!hasAny) {
    window.location.href = "../search/rso.html";
    return;
  }

  await loadRefresh();
  initDataTable(query);
})();