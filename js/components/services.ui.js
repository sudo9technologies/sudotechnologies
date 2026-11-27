/**
 * Services Carousel, Filtering & Booking Modal Components
 */
window.SudoApp = window.SudoApp || {};

function populateFormSelects() {
        const serviceIds = ["heroService", "modalService", "manualLeadService"];
        serviceIds.forEach((id) => {
          const sel = document.getElementById(id);
          if (!sel) return;
          sel.innerHTML = "";
          const generalOpt = document.createElement("option");
          generalOpt.value = "Free Business Growth Consultation";
          generalOpt.textContent = "Not Sure — Help Me Choose";
          sel.appendChild(generalOpt);

          window.SudoApp.data.SERVICES_CATALOG.forEach((srv) => {
            const opt = document.createElement("option");
            opt.value = srv.name;
            opt.textContent = srv.name;
            sel.appendChild(opt);
          });
        });

        const slotIds = ["heroSlot", "modalSlot"];
        slotIds.forEach((id) => {
          const sel = document.getElementById(id);
          if (!sel) return;
          sel.innerHTML = "";
          window.SudoApp.data.TIME_SLOTS.forEach((slot) => {
            const opt = document.createElement("option");
            opt.value = slot;
            opt.textContent = slot;
            sel.appendChild(opt);
          });
        });
      }

      function getFilteredServices() {
        const q = window.SudoApp.state.activeServiceSearch.trim().toLowerCase();
        return window.SudoApp.data.SERVICES_CATALOG.filter((srv) => {
          const catOk = window.SudoApp.state.activeServiceCategory === "ALL" || srv.category === window.SudoApp.state.activeServiceCategory;
          if (!catOk) return false;
          if (!q) return true;
          const hay = [srv.name, srv.category, srv.shortDesc, ...(srv.bullets || []), ...(srv.aiFeatures || [])]
            .join(" ")
            .toLowerCase();
          return hay.includes(q);
        });
      }

      function renderServices() {
        const track = document.getElementById("horizontalServicesTrack");
        if (!track) return;
        const list = getFilteredServices();
        if (!list.length) {
          track.innerHTML =
            '<div class="w-full py-10 text-center text-sm text-slate-600">No matching service found. Try another keyword or click <strong>All Services</strong>.</div>';
          return;
        }
        track.innerHTML = list
          .map((srv) => {
            const aiBadges = (srv.aiFeatures || [])
              .map(
                (feat) =>
                  '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-900 text-cyan-200">' +
                  window.SudoApp.utils.escapeHtml(feat) +
                  "</span>"
              )
              .join("");
            return (
              '<article class="service-slide-card studio-glass rounded-3xl overflow-hidden flex flex-col justify-between border border-white/95">' +
              "<div>" +
              '<div class="relative aspect-[16/10] bg-slate-100 overflow-hidden">' +
              '<img src="' +
              window.SudoApp.utils.escapeHtml(srv.image) +
              '" onerror="this.onerror=null;this.src=\'' +
              window.SudoApp.utils.escapeHtml(srv.fallbackImage || window.SudoApp.data.IMAGES.software) +
              '\';" alt="' +
              window.SudoApp.utils.escapeHtml(srv.name) +
              '" class="service-thumb-img w-full h-full object-cover" loading="lazy" />' +
              '<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/95 text-cyan-900 shadow-xs">' +
              window.SudoApp.utils.escapeHtml(srv.category.replace(" Services", "")) +
              "</span>" +
              "</div>" +
              '<div class="p-4 sm:p-5">' +
              (aiBadges ? '<div class="flex flex-wrap gap-1 mb-2">' + aiBadges + "</div>" : "") +
              '<h3 class="text-base font-bold text-slate-900 leading-snug">' +
              window.SudoApp.utils.escapeHtml(srv.name) +
              "</h3>" +
              '<p class="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-3">' +
              window.SudoApp.utils.escapeHtml(srv.shortDesc) +
              "</p>" +
              "</div>" +
              "</div>" +
              '<div class="px-4 sm:px-5 pb-4 pt-1 flex items-center gap-2">' +
              '<button type="button" data-view-service="' +
              window.SudoApp.utils.escapeHtml(srv.id) +
              '" class="flex-1 py-2 px-3 rounded-full text-xs font-bold bg-white hover:bg-cyan-50 border border-slate-300 text-slate-800 transition cursor-pointer">View Details</button>' +
              '<button type="button" data-book-service="' +
              window.SudoApp.utils.escapeHtml(srv.name) +
              '" class="btn-cyan-pill py-2 px-3.5 text-xs">Enquire</button>' +
              "</div>" +
              "</article>"
            );
          })
          .join("");
      }

      function openServiceModal(serviceId) {
        const srv = window.SudoApp.data.SERVICES_CATALOG.find((s) => s.id === serviceId);
        if (!srv) return;
        window.SudoApp.state.selectedModalServiceName = srv.name;
        const modal = document.getElementById("serviceModal");
        const img = document.getElementById("serviceModalImg");
        const cat = document.getElementById("serviceModalCat");
        const title = document.getElementById("serviceModalTitle");
        const desc = document.getElementById("serviceModalDesc");
        const bullets = document.getElementById("serviceModalBullets");
        if (img) {
          img.src = srv.image;
          img.onerror = function () {
            this.onerror = null;
            this.src = srv.fallbackImage || window.SudoApp.data.IMAGES.software;
          };
          img.alt = srv.name;
        }
        if (cat) cat.textContent = srv.category;
        if (title) title.textContent = srv.name;
        if (desc) desc.textContent = srv.shortDesc;
        if (bullets) {
          bullets.innerHTML = (srv.bullets || [])
            .map((b) => "<li>" + window.SudoApp.utils.escapeHtml(b) + "</li>")
            .join("");
        }
        if (modal) modal.classList.remove("hidden");
      }

      function openBookingModal(preselectedService, prefillDetails) {
        const modal = document.getElementById("bookingModal");
        const sel = document.getElementById("modalService");
        const det = document.getElementById("modalDetails");
        if (sel && preselectedService) {
          const match = Array.from(sel.options).find((o) => o.value === preselectedService);
          if (match) sel.value = preselectedService;
        }
        if (det && prefillDetails && !det.value.trim()) {
          det.value = prefillDetails;
        }
        if (modal) modal.classList.remove("hidden");
      }

window.SudoApp.ui = {
  populateFormSelects,
  getFilteredServices,
  renderServices,
  openServiceModal,
  openBookingModal
};
