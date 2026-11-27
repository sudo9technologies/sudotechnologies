/**
 * Hidden Admin Lead CRM Console & Hash Router (#/admin)
 */
window.SudoApp = window.SudoApp || {};

function renderAdminLeads() {
        const tbody = document.getElementById("adminLeadsTbody");
        if (!tbody) return;
        const leads = window.SudoApp.leads.loadLeads();

        const hotCount = leads.filter((l) => (l.priority || "Warm") === "Hot").length;
        const warmCount = leads.filter((l) => (l.priority || "Warm") === "Warm").length;
        const coldCount = leads.filter((l) => (l.priority || "Warm") === "Cold").length;
        const wonCount = leads.filter((l) => l.status === "Won").length;

        const setTxt = (id, v) => {
          const el = document.getElementById(id);
          if (el) el.textContent = String(v);
        };
        setTxt("statTotalLeads", leads.length);
        setTxt("statWonLeads", wonCount + " Won Deals");
        setTxt("statHotLeads", hotCount);
        setTxt("statWarmLeads", warmCount);
        setTxt("statColdLeads", coldCount);
        setTxt("cntAll", leads.length);
        setTxt("cntHot", hotCount);
        setTxt("cntWarm", warmCount);
        setTxt("cntCold", coldCount);

        const q = window.SudoApp.state.adminSearchTerm.trim().toLowerCase();
        const filtered = leads.filter((lead) => {
          const prio = lead.priority || "Warm";
          const st = lead.status || "New";
          if (window.SudoApp.state.activeLeadFilter !== "All" && prio !== window.SudoApp.state.activeLeadFilter) return false;
          if (window.SudoApp.state.activeStatusFilter !== "All" && st !== window.SudoApp.state.activeStatusFilter) return false;
          if (!q) return true;
          return [lead.name, lead.phone, lead.service, lead.details, lead.notes, lead.source, lead.id]
            .join(" ")
            .toLowerCase()
            .includes(q);
        });

        if (!filtered.length) {
          tbody.innerHTML =
            '<tr><td colspan="6" class="py-8 px-4 text-center text-xs text-slate-500">No leads match this filter yet.</td></tr>';
          return;
        }

        tbody.innerHTML = filtered
          .map((lead) => {
            const prio = lead.priority || "Warm";
            const st = lead.status || "New";
            const prioStyle =
              prio === "Hot"
                ? "bg-rose-50 text-rose-800 border-rose-300"
                : prio === "Cold"
                  ? "bg-sky-50 text-sky-800 border-sky-300"
                  : "bg-amber-50 text-amber-800 border-amber-300";
            const cleanDigits = String(lead.phone || "").replace(/\D/g, "");
            const waFollowUp =
              "https://wa.me/" +
              (cleanDigits.length === 10 ? "91" + cleanDigits : cleanDigits) +
              "?text=" +
              encodeURIComponent(
                "Hello " +
                  lead.name +
                  ", greetings from Sudo Technologies, Kadapa! Regarding your enquiry for " +
                  lead.service +
                  ", when can we connect?"
              );
            return (
              '<tr class="border-b border-slate-200/70 hover:bg-cyan-50/40 transition">' +
              '<td class="py-3 px-4">' +
              '<select data-inline-prio="' +
              window.SudoApp.utils.escapeHtml(lead.id) +
              '" class="rounded-lg px-2 py-1 text-xs font-bold border ' +
              prioStyle +
              '">' +
              '<option value="Hot"' +
              (prio === "Hot" ? " selected" : "") +
              ">&#128293; Hot</option>" +
              '<option value="Warm"' +
              (prio === "Warm" ? " selected" : "") +
              ">&#9728;&#65039; Warm</option>" +
              '<option value="Cold"' +
              (prio === "Cold" ? " selected" : "") +
              ">&#10052;&#65039; Cold</option>" +
              "</select>" +
              "</td>" +
              '<td class="py-3 px-4">' +
              '<select data-inline-status="' +
              window.SudoApp.utils.escapeHtml(lead.id) +
              '" class="rounded-lg px-2 py-1 text-xs font-semibold bg-white border border-slate-300 text-slate-800">' +
              ["New", "Contacted", "Proposal Sent", "Won", "Closed"]
                .map(
                  (opt) =>
                    '<option value="' +
                    opt +
                    '"' +
                    (st === opt ? " selected" : "") +
                    ">" +
                    opt +
                    "</option>"
                )
                .join("") +
              "</select>" +
              "</td>" +
              '<td class="py-3 px-4">' +
              '<div class="font-bold text-slate-900">' +
              window.SudoApp.utils.escapeHtml(lead.name) +
              "</div>" +
              '<div class="text-xs text-slate-600">' +
              window.SudoApp.utils.escapeHtml(lead.phone) +
              "</div>" +
              (lead.notes
                ? '<div class="text-[11px] text-cyan-800 mt-0.5 truncate max-w-[200px]">Note: ' +
                  window.SudoApp.utils.escapeHtml(lead.notes) +
                  "</div>"
                : "") +
              "</td>" +
              '<td class="py-3 px-4">' +
              '<div class="font-semibold text-slate-800 text-xs">' +
              window.SudoApp.utils.escapeHtml(lead.service) +
              "</div>" +
              '<div class="text-[11px] text-slate-500">' +
              window.SudoApp.utils.escapeHtml(lead.slot || "") +
              "</div>" +
              "</td>" +
              '<td class="py-3 px-4 text-xs text-slate-600">' +
              window.SudoApp.utils.escapeHtml(lead.source || "Website") +
              "</td>" +
              '<td class="py-3 px-4">' +
              '<div class="flex flex-wrap items-center gap-1.5">' +
              '<a href="tel:' +
              window.SudoApp.utils.escapeHtml(lead.phone) +
              '" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-900 text-white">Call</a>' +
              '<a href="' +
              waFollowUp +
              '" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-600 text-white">WA</a>' +
              '<button type="button" data-inspect-lead="' +
              window.SudoApp.utils.escapeHtml(lead.id) +
              '" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white border border-slate-300 text-slate-800 cursor-pointer">Manage</button>' +
              "</div>" +
              "</td>" +
              "</tr>"
            );
          })
          .join("");
      }

      function openLeadInspector(leadId) {
        const lead = window.SudoApp.leads.loadLeads().find((l) => l.id === leadId);
        if (!lead) return;
        window.SudoApp.state.inspectedLeadId = lead.id;

        const setTxt = (id, v) => {
          const el = document.getElementById(id);
          if (el) el.textContent = v;
        };
        setTxt("inspMeta", lead.id + " • " + (lead.source || "Website"));
        setTxt("inspName", lead.name);
        setTxt("inspPhoneService", lead.phone + " • " + lead.service + " (" + (lead.slot || "") + ")");
        setTxt("inspSummary", lead.details || "No extra notes provided.");

        const statusSel = document.getElementById("inspStatusSelect");
        if (statusSel) statusSel.value = lead.status || "New";

        const notesBox = document.getElementById("inspAdminNotes");
        if (notesBox) notesBox.value = lead.notes || "";

        const waBox = document.getElementById("inspWaText");
        const defaultMsg =
          "Hello " +
          lead.name +
          ", thank you for contacting Sudo Technologies, Kadapa regarding " +
          lead.service +
          ". Let us know a convenient time for a quick call!";
        if (waBox) waBox.value = defaultMsg;

        const cleanDigits = String(lead.phone || "").replace(/\D/g, "");
        const waNum = cleanDigits.length === 10 ? "91" + cleanDigits : cleanDigits;
        const waLink = document.getElementById("inspOpenWaLink");
        if (waLink) waLink.href = "https://wa.me/" + waNum + "?text=" + encodeURIComponent(defaultMsg);

        const callBtn = document.getElementById("inspCallBtn");
        if (callBtn) callBtn.href = "tel:" + lead.phone;

        const modal = document.getElementById("leadInspectorModal");
        if (modal) modal.classList.remove("hidden");
      }

      function exportLeadsToCsv() {
        const leads = window.SudoApp.leads.loadLeads();
        if (!leads.length) {
          window.SudoApp.utils.showToast("No leads available to export yet.");
          return;
        }
        const headers = ["ID", "Name", "Phone", "Service", "Priority", "Status", "Preferred Slot", "Details", "Admin Notes", "Source", "Created At"];
        const rows = leads.map((l) =>
          [l.id, l.name, l.phone, l.service, l.priority, l.status, l.slot, l.details, l.notes, l.source, l.createdAt]
            .map((val) => '"' + String(val || "").replace(/"/g, '""') + '"')
            .join(",")
        );
        const csv = [headers.join(","), ...rows].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "sudo-technologies-leads-" + new Date().toISOString().slice(0, 10) + ".csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        window.SudoApp.utils.showToast("Leads exported to CSV.");
      }

      function handleRouteView() {
        const isAdminHash = window.location.hash.startsWith("#/admin");
        const publicView = document.getElementById("publicView");
        const adminView = document.getElementById("adminView");
        const loginBox = document.getElementById("adminLoginBox");
        const dashBox = document.getElementById("adminDashboardBox");
        if (!publicView || !adminView) return;

        if (isAdminHash) {
          publicView.classList.add("hidden");
          adminView.classList.remove("hidden");
          const unlocked = sessionStorage.getItem(window.SudoApp.config.AUTH_SESSION_KEY) === "1";
          if (unlocked) {
            if (loginBox) loginBox.classList.add("hidden");
            if (dashBox) dashBox.classList.remove("hidden");
            renderAdminLeads();
            window.SudoApp.leads.syncLeadsFromSupabase().then(() => renderAdminLeads());
          } else {
            if (loginBox) loginBox.classList.remove("hidden");
            if (dashBox) dashBox.classList.add("hidden");
          }
        } else {
          adminView.classList.add("hidden");
          publicView.classList.remove("hidden");
        }
      }

window.SudoApp.admin = {
  renderAdminLeads,
  openLeadInspector,
  exportLeadsToCsv,
  handleRouteView
};
