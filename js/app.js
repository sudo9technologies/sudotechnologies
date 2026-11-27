/**
 * Application Entry Point & Global Event Listeners
 */
(function () {
  "use strict";

function bindGlobalEvents() {
        const yearSpan = document.getElementById("yearSpan");
        if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

        const drawerBtn = document.getElementById("mobileDrawerBtn");
        const drawer = document.getElementById("mobileDrawer");
        if (drawerBtn && drawer) {
          drawerBtn.addEventListener("click", () => {
            const hidden = drawer.classList.toggle("hidden");
            drawerBtn.setAttribute("aria-expanded", String(!hidden));
          });
          drawer.querySelectorAll(".mobile-link").forEach((lnk) => {
            lnk.addEventListener("click", () => drawer.classList.add("hidden"));
          });
        }

        document.querySelectorAll("[data-open-booking]").forEach((btn) => {
          btn.addEventListener("click", () => window.SudoApp.ui.openBookingModal());
        });

        document.querySelectorAll("[data-hero-cat], [data-footer-cat]").forEach((el) => {
          el.addEventListener("click", () => {
            const cat = el.getAttribute("data-hero-cat") || el.getAttribute("data-footer-cat") || "ALL";
            window.SudoApp.state.activeServiceCategory = cat;
            document.querySelectorAll(".cat-pill").forEach((p) => {
              const isMatch = p.getAttribute("data-cat") === cat;
              p.className = isMatch
                ? "cat-pill px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-900 text-white shadow-xs transition cursor-pointer"
                : "cat-pill px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white/90 hover:bg-white text-slate-700 border border-slate-200 transition cursor-pointer";
            });
            window.SudoApp.ui.renderServices();
          });
        });

        document.querySelectorAll(".cat-pill").forEach((pill) => {
          pill.addEventListener("click", () => {
            window.SudoApp.state.activeServiceCategory = pill.getAttribute("data-cat") || "ALL";
            document.querySelectorAll(".cat-pill").forEach((p) => {
              const active = p === pill;
              p.className = active
                ? "cat-pill px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-900 text-white shadow-xs transition cursor-pointer"
                : "cat-pill px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white/90 hover:bg-white text-slate-700 border border-slate-200 transition cursor-pointer";
            });
            window.SudoApp.ui.renderServices();
          });
        });

        const searchInput = document.getElementById("serviceSearchInput");
        if (searchInput) {
          searchInput.addEventListener("input", (e) => {
            window.SudoApp.state.activeServiceSearch = e.target.value || "";
            window.SudoApp.ui.renderServices();
          });
        }

        const track = document.getElementById("horizontalServicesTrack");
        const leftBtn = document.getElementById("scrollServicesLeft");
        const rightBtn = document.getElementById("scrollServicesRight");
        if (track && leftBtn) {
          leftBtn.addEventListener("click", () => track.scrollBy({ left: -360, behavior: "smooth" }));
        }
        if (track && rightBtn) {
          rightBtn.addEventListener("click", () => track.scrollBy({ left: 360, behavior: "smooth" }));
        }
        if (track) {
          track.addEventListener("click", (e) => {
            const viewBtn = e.target.closest("[data-view-service]");
            if (viewBtn) {
              window.SudoApp.ui.openServiceModal(viewBtn.getAttribute("data-view-service"));
              return;
            }
            const bookBtn = e.target.closest("[data-book-service]");
            if (bookBtn) {
              window.SudoApp.ui.openBookingModal(bookBtn.getAttribute("data-book-service"));
            }
          });
        }

        const closeSrvModal = document.getElementById("closeServiceModal");
        const srvModal = document.getElementById("serviceModal");
        if (closeSrvModal && srvModal) {
          closeSrvModal.addEventListener("click", () => srvModal.classList.add("hidden"));
        }
        const modalBookBtn = document.getElementById("modalBookServiceBtn");
        if (modalBookBtn && srvModal) {
          modalBookBtn.addEventListener("click", () => {
            srvModal.classList.add("hidden");
            window.SudoApp.ui.openBookingModal(window.SudoApp.state.selectedModalServiceName);
          });
        }
        const modalAskAiBtn = document.getElementById("modalAskAiBtn");
        if (modalAskAiBtn && srvModal) {
          modalAskAiBtn.addEventListener("click", () => {
            srvModal.classList.add("hidden");
            if (typeof window.openAiChatWithPrompt === "function") {
              window.openAiChatWithPrompt(window.SudoApp.state.selectedModalServiceName);
            }
          });
        }

        const closeBookModal = document.getElementById("closeBookingModal");
        const bookModal = document.getElementById("bookingModal");
        if (closeBookModal && bookModal) {
          closeBookModal.addEventListener("click", () => bookModal.classList.add("hidden"));
        }

        const dmAuditBtn = document.getElementById("dmRequestAuditBtn");
        if (dmAuditBtn) {
          dmAuditBtn.addEventListener("click", () =>
            window.SudoApp.ui.openBookingModal(
              "Search Engine Optimization (SEO & Local Google Ranking)",
              "I would like a Free Growth Check for Google Maps, Ads, and WhatsApp leads."
            )
          );
        }
        const dmChatBtn = document.getElementById("dmScopeAiBtn");
        if (dmChatBtn) {
          dmChatBtn.addEventListener("click", () => {
            if (typeof window.openAiChatWithPrompt === "function") {
              window.openAiChatWithPrompt("Digital Marketing & Local Google Growth");
            }
          });
        }

        function handleBookingSubmit(formEl, prefix, closeModalAfter) {
          if (!formEl) return;
          formEl.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = (document.getElementById(prefix + "Name") || {}).value || "";
            const phone = (document.getElementById(prefix + "Phone") || {}).value || "";
            const service = (document.getElementById(prefix + "Service") || {}).value || "";
            const slot = (document.getElementById(prefix + "Slot") || {}).value || "";
            const details = (document.getElementById(prefix + "Details") || {}).value || "";

            if (!name.trim()) {
              window.SudoApp.utils.showToast("Please enter your name.");
              return;
            }
            if (!window.SudoApp.leads.validatePhone(phone)) {
              window.SudoApp.utils.showToast("Please enter a valid 10-digit mobile or WhatsApp number.");
              return;
            }
            if (!details.trim()) {
              window.SudoApp.utils.showToast("Please tell us briefly about your business or requirement.");
              return;
            }

            const saved = window.SudoApp.leads.addLead({
              name,
              phone,
              service,
              slot,
              details,
              source: prefix === "hero" ? "Hero Quick Form" : "Consultation Modal"
            });
            formEl.reset();
            if (closeModalAfter && bookModal) bookModal.classList.add("hidden");
            window.SudoApp.utils.showToast("Thank you! Opening WhatsApp to send your enquiry...");
            window.open(window.SudoApp.leads.buildWhatsAppLink(saved), "_blank", "noopener");
          });
        }

        handleBookingSubmit(document.getElementById("heroBookingForm"), "hero", false);
        handleBookingSubmit(document.getElementById("modalBookingForm"), "modal", true);

        const adminLoginForm = document.getElementById("adminLoginForm");
        if (adminLoginForm) {
          adminLoginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const pwdInput = document.getElementById("adminPwdInput");
            const errEl = document.getElementById("adminAuthError");
            if (pwdInput && pwdInput.value === window.SudoApp.config.ADMIN_PASS) {
              sessionStorage.setItem(window.SudoApp.config.AUTH_SESSION_KEY, "1");
              if (errEl) errEl.classList.add("hidden");
              window.SudoApp.admin.handleRouteView();
            } else if (errEl) {
              errEl.textContent = "Incorrect password. Demo password is sudo2026.";
              errEl.classList.remove("hidden");
            }
          });
        }

        const adminLogoutBtn = document.getElementById("adminLogoutBtn");
        if (adminLogoutBtn) {
          adminLogoutBtn.addEventListener("click", () => {
            sessionStorage.removeItem(window.SudoApp.config.AUTH_SESSION_KEY);
            window.SudoApp.admin.handleRouteView();
          });
        }

        const refreshLeadsBtn = document.getElementById("refreshLeadsBtn");
        if (refreshLeadsBtn) {
          refreshLeadsBtn.addEventListener("click", async () => {
            await window.SudoApp.leads.syncLeadsFromSupabase();
            window.SudoApp.admin.renderAdminLeads();
            window.SudoApp.utils.showToast("Leads synced.");
          });
        }

        const exportCsvBtn = document.getElementById("exportLeadsCsvBtn");
        if (exportCsvBtn) exportCsvBtn.addEventListener("click", window.SudoApp.admin.exportLeadsToCsv);

        const sbPanel = document.getElementById("supabaseConfigPanel");
        const toggleSbBtn = document.getElementById("toggleSupabasePanelBtn");
        const closeSbBtn = document.getElementById("closeSupabasePanelBtn");
        if (toggleSbBtn && sbPanel) {
          toggleSbBtn.addEventListener("click", () => {
            sbPanel.classList.toggle("hidden");
            const cfg = window.SudoApp.leads.getSupabaseConfig();
            const u = document.getElementById("sbUrlInput");
            const k = document.getElementById("sbKeyInput");
            if (u) u.value = cfg.url || "";
            if (k) k.value = cfg.anonKey || "";
          });
        }
        if (closeSbBtn && sbPanel) {
          closeSbBtn.addEventListener("click", () => sbPanel.classList.add("hidden"));
        }

        const sbConfigForm = document.getElementById("supabaseConfigForm");
        if (sbConfigForm) {
          sbConfigForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const url = ((document.getElementById("sbUrlInput") || {}).value || "").trim();
            const anonKey = ((document.getElementById("sbKeyInput") || {}).value || "").trim();
            try {
              localStorage.setItem(window.SudoApp.config.SUPABASE_CFG_KEY, JSON.stringify({ url, anonKey }));
            } catch (err) {}
            window.SudoApp.leads.initSupabaseClient();
            await window.SudoApp.leads.syncLeadsFromSupabase();
            window.SudoApp.admin.renderAdminLeads();
            window.SudoApp.utils.showToast("Supabase settings saved & synced.");
          });
        }

        const copySqlBtn = document.getElementById("copySupabaseSqlBtn");
        if (copySqlBtn) {
          copySqlBtn.addEventListener("click", () => {
            const pre = document.getElementById("supabaseSqlSnippet");
            if (!pre) return;
            const ta = document.createElement("textarea");
            ta.value = pre.textContent || "";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            window.SudoApp.utils.showToast("Supabase SQL copied to clipboard.");
          });
        }

        document.querySelectorAll("[data-lead-filter], [data-lead-card]").forEach((btn) => {
          btn.addEventListener("click", () => {
            window.SudoApp.state.activeLeadFilter = btn.getAttribute("data-lead-filter") || btn.getAttribute("data-lead-card") || "All";
            document.querySelectorAll(".lead-filter-btn").forEach((b) => {
              const isSelected = b.getAttribute("data-lead-filter") === window.SudoApp.state.activeLeadFilter;
              b.className = isSelected
                ? "lead-filter-btn px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-900 text-white cursor-pointer"
                : "lead-filter-btn px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-slate-700 border border-slate-200 cursor-pointer";
            });
            window.SudoApp.admin.renderAdminLeads();
          });
        });

        const statusFilter = document.getElementById("adminStatusFilter");
        if (statusFilter) {
          statusFilter.addEventListener("change", (e) => {
            window.SudoApp.state.activeStatusFilter = e.target.value || "All";
            window.SudoApp.admin.renderAdminLeads();
          });
        }

        const adminSearchBox = document.getElementById("adminSearchBox");
        if (adminSearchBox) {
          adminSearchBox.addEventListener("input", (e) => {
            window.SudoApp.state.adminSearchTerm = e.target.value || "";
            window.SudoApp.admin.renderAdminLeads();
          });
        }

        const adminTbody = document.getElementById("adminLeadsTbody");
        if (adminTbody) {
          adminTbody.addEventListener("change", (e) => {
            const prioId = e.target.getAttribute("data-inline-prio");
            if (prioId) {
              window.SudoApp.leads.updateLeadFields(prioId, { priority: e.target.value });
              window.SudoApp.admin.renderAdminLeads();
              window.SudoApp.utils.showToast("Lead temperature updated to " + e.target.value);
              return;
            }
            const statusId = e.target.getAttribute("data-inline-status");
            if (statusId) {
              window.SudoApp.leads.updateLeadFields(statusId, { status: e.target.value });
              window.SudoApp.admin.renderAdminLeads();
              window.SudoApp.utils.showToast("Pipeline stage updated to " + e.target.value);
            }
          });
          adminTbody.addEventListener("click", (e) => {
            const inspBtn = e.target.closest("[data-inspect-lead]");
            if (inspBtn) {
              window.SudoApp.admin.openLeadInspector(inspBtn.getAttribute("data-inspect-lead"));
            }
          });
        }

        const openManualBtn = document.getElementById("openAddManualLeadBtn");
        const manualModal = document.getElementById("addManualLeadModal");
        const closeManualBtn = document.getElementById("closeAddManualLeadModal");
        if (openManualBtn && manualModal) {
          openManualBtn.addEventListener("click", () => manualModal.classList.remove("hidden"));
        }
        if (closeManualBtn && manualModal) {
          closeManualBtn.addEventListener("click", () => manualModal.classList.add("hidden"));
        }
        const manualForm = document.getElementById("addManualLeadForm");
        if (manualForm) {
          manualForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = ((document.getElementById("manualLeadName") || {}).value || "").trim();
            const phone = ((document.getElementById("manualLeadPhone") || {}).value || "").trim();
            const service = ((document.getElementById("manualLeadService") || {}).value || "").trim();
            const priority = ((document.getElementById("manualLeadPriority") || {}).value || "Hot").trim();
            const details = ((document.getElementById("manualLeadDetails") || {}).value || "").trim();
            if (!name || !window.SudoApp.leads.validatePhone(phone)) {
              window.SudoApp.utils.showToast("Please enter client name and valid 10-digit phone.");
              return;
            }
            window.SudoApp.leads.addLead({ name, phone, service, priority, details, source: "Admin Manual Entry" });
            manualForm.reset();
            if (manualModal) manualModal.classList.add("hidden");
            window.SudoApp.admin.renderAdminLeads();
            window.SudoApp.utils.showToast("Lead added to CRM.");
          });
        }

        const inspModal = document.getElementById("leadInspectorModal");
        const closeInspBtn = document.getElementById("closeLeadInspector");
        if (closeInspBtn && inspModal) {
          closeInspBtn.addEventListener("click", () => inspModal.classList.add("hidden"));
        }
        document.querySelectorAll("[data-set-priority]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (!window.SudoApp.state.inspectedLeadId) return;
            const prio = btn.getAttribute("data-set-priority");
            window.SudoApp.leads.updateLeadFields(window.SudoApp.state.inspectedLeadId, { priority: prio });
            window.SudoApp.admin.renderAdminLeads();
            window.SudoApp.utils.showToast("Lead set to " + prio);
          });
        });
        const inspStatusSel = document.getElementById("inspStatusSelect");
        if (inspStatusSel) {
          inspStatusSel.addEventListener("change", (e) => {
            if (!window.SudoApp.state.inspectedLeadId) return;
            window.SudoApp.leads.updateLeadFields(window.SudoApp.state.inspectedLeadId, { status: e.target.value });
            window.SudoApp.admin.renderAdminLeads();
            window.SudoApp.utils.showToast("Stage updated to " + e.target.value);
          });
        }
        const inspSaveNotes = document.getElementById("inspSaveNotesBtn");
        if (inspSaveNotes) {
          inspSaveNotes.addEventListener("click", () => {
            if (!window.SudoApp.state.inspectedLeadId) return;
            const notes = ((document.getElementById("inspAdminNotes") || {}).value || "").trim();
            window.SudoApp.leads.updateLeadFields(window.SudoApp.state.inspectedLeadId, { notes });
            window.SudoApp.admin.renderAdminLeads();
            window.SudoApp.utils.showToast("Internal notes saved.");
          });
        }
        const inspWaBox = document.getElementById("inspWaText");
        if (inspWaBox) {
          inspWaBox.addEventListener("input", () => {
            if (!window.SudoApp.state.inspectedLeadId) return;
            const lead = window.SudoApp.leads.loadLeads().find((l) => l.id === window.SudoApp.state.inspectedLeadId);
            const waLink = document.getElementById("inspOpenWaLink");
            if (lead && waLink) {
              const cleanDigits = String(lead.phone || "").replace(/\D/g, "");
              const waNum = cleanDigits.length === 10 ? "91" + cleanDigits : cleanDigits;
              waLink.href = "https://wa.me/" + waNum + "?text=" + encodeURIComponent(inspWaBox.value);
            }
          });
        }
        const inspCopyBtn = document.getElementById("inspCopyBtn");
        if (inspCopyBtn && inspWaBox) {
          inspCopyBtn.addEventListener("click", () => {
            inspWaBox.select();
            document.execCommand("copy");
            window.SudoApp.utils.showToast("Follow-up message copied.");
          });
        }
        const inspDeleteBtn = document.getElementById("inspDeleteLeadBtn");
        if (inspDeleteBtn && inspModal) {
          inspDeleteBtn.addEventListener("click", () => {
            if (!window.SudoApp.state.inspectedLeadId) return;
            window.SudoApp.leads.deleteLeadById(window.SudoApp.state.inspectedLeadId);
            inspModal.classList.add("hidden");
            window.SudoApp.admin.renderAdminLeads();
            window.SudoApp.utils.showToast("Lead removed from CRM.");
          });
        }

        // Close modals on backdrop click or Escape key
        [srvModal, bookModal, manualModal, inspModal].forEach((m) => {
          if (!m) return;
          m.addEventListener("click", (e) => {
            if (e.target === m) m.classList.add("hidden");
          });
        });

        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape") {
            [srvModal, bookModal, manualModal, inspModal].forEach((m) => {
              if (m) m.classList.add("hidden");
            });
            const aiDrawerEl = document.getElementById("aiDrawer");
            if (aiDrawerEl && !aiDrawerEl.classList.contains("hidden")) {
              aiDrawerEl.classList.add("hidden");
            }
          }
        });

        window.addEventListener("hashchange", window.SudoApp.admin.handleRouteView);
      }

      function initApp() {
        try {
          window.SudoApp.leads.initSupabaseClient();
          window.SudoApp.ui.populateFormSelects();
          window.SudoApp.ui.renderServices();
          window.SudoApp.chat.startTypewriter();
          window.SudoApp.chat.initChatWidget();
          bindGlobalEvents();
          window.SudoApp.admin.handleRouteView();
        } catch (err) {
          console.error("Sudo Technologies init error:", err);
        }
      }

      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initApp);
      } else {
        initApp();
      }
})();
