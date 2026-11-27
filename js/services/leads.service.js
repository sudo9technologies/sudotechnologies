/**
 * Lead Storage, Scoring & Supabase Cloud Sync Service
 */
window.SudoApp = window.SudoApp || {};

function classifyLeadTemperature(data) {
        const text = [data.service, data.details, data.slot]
          .join(" ")
          .toLowerCase();
        if (
          text.includes("today") ||
          text.includes("urgent") ||
          text.includes("immediately") ||
          text.includes("asap") ||
          text.includes("ready") ||
          text.includes("quote") ||
          text.includes("price") ||
          text.includes("call")
        ) {
          return "Hot";
        }
        if (
          text.includes("later") ||
          text.includes("next month") ||
          text.includes("next year") ||
          text.includes("just checking") ||
          text.includes("just browsing")
        ) {
          return "Cold";
        }
        return "Warm";
      }

      function getSupabaseConfig() {
        try {
          const raw = localStorage.getItem(window.SudoApp.config.SUPABASE_CFG_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === "object") {
              return {
                url: parsed.url || window.SudoApp.config.DEFAULT_SUPABASE.url,
                anonKey: parsed.anonKey || window.SudoApp.config.DEFAULT_SUPABASE.anonKey
              };
            }
          }
        } catch (e) {}
        return window.SudoApp.config.DEFAULT_SUPABASE;
      }

      function loadLeads() {
        try {
          const raw = localStorage.getItem(window.SudoApp.config.STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : [];
          return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
          return [];
        }
      }

      function saveLeads(leads) {
        try {
          localStorage.setItem(window.SudoApp.config.STORAGE_KEY, JSON.stringify(leads));
        } catch (e) {}
      }

      function updateSupabaseStatusUI(connected, labelText) {
        const badge = document.getElementById("supabaseStatusBadge");
        if (!badge) return;
        if (connected) {
          badge.textContent = labelText || "Supabase Cloud Connected";
          badge.className = "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300";
        } else {
          badge.textContent = labelText || "Local Storage Mode";
          badge.className = "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-300";
        }
      }

      function initSupabaseClient() {
        const cfg = getSupabaseConfig();
        if (!cfg.url || !cfg.anonKey || !window.supabase || typeof window.supabase.createClient !== "function") {
          window.SudoApp.state.supabaseClient = null;
          updateSupabaseStatusUI(false, "Local Storage Mode");
          return null;
        }
        try {
          window.SudoApp.state.supabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey);
          updateSupabaseStatusUI(true, "Supabase Cloud Connected");
          return window.SudoApp.state.supabaseClient;
        } catch (err) {
          window.SudoApp.state.supabaseClient = null;
          updateSupabaseStatusUI(false, "Supabase Config Error");
          return null;
        }
      }

      async function syncLeadsFromSupabase() {
        if (!window.SudoApp.state.supabaseClient) return loadLeads();
        try {
          const { data, error } = await window.SudoApp.state.supabaseClient
            .from("leads")
            .select("*")
            .order("created_at", { ascending: false });
          if (error) throw error;
          if (Array.isArray(data)) {
            const local = loadLeads();
            const map = new Map();
            local.forEach((item) => map.set(item.id, item));
            data.forEach((row) => {
              map.set(row.id, {
                id: row.id,
                name: row.name,
                phone: row.phone,
                service: row.service || "General Enquiry",
                slot: row.slot || "Anytime (10 AM – 7 PM)",
                details: row.details || "",
                source: row.source || "Website",
                priority: row.priority || classifyLeadTemperature(row),
                status: row.status || "New",
                notes: row.notes || "",
                createdAt: row.created_at || new Date().toISOString()
              });
            });
            const merged = Array.from(map.values()).sort(
              (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
            saveLeads(merged);
            updateSupabaseStatusUI(true, "Supabase Cloud Synced");
            return merged;
          }
        } catch (err) {
          updateSupabaseStatusUI(false, "Supabase Table Pending");
        }
        return loadLeads();
      }

      async function pushLeadToSupabase(lead) {
        if (!window.SudoApp.state.supabaseClient) return false;
        try {
          const payload = {
            id: lead.id,
            name: lead.name,
            phone: lead.phone,
            service: lead.service,
            slot: lead.slot,
            details: lead.details,
            source: lead.source,
            priority: lead.priority,
            status: lead.status || "New",
            notes: lead.notes || "",
            created_at: lead.createdAt
          };
          const { error } = await window.SudoApp.state.supabaseClient.from("leads").upsert(payload, { onConflict: "id" });
          if (error) throw error;
          updateSupabaseStatusUI(true, "Supabase Cloud Synced");
          return true;
        } catch (err) {
          updateSupabaseStatusUI(false, "Local Backup Saved");
          return false;
        }
      }

      async function deleteLeadFromSupabase(leadId) {
        if (!window.SudoApp.state.supabaseClient) return false;
        try {
          const { error } = await window.SudoApp.state.supabaseClient.from("leads").delete().eq("id", leadId);
          if (error) throw error;
          return true;
        } catch (err) {
          return false;
        }
      }

      function validatePhone(rawPhone) {
        const digits = String(rawPhone || "").replace(/\D/g, "");
        return digits.length >= 10 && digits.length <= 15;
      }

      function buildWhatsAppLink(lead) {
        const text = [
          "Hello Sudo Technologies,",
          "Name: " + lead.name,
          "Phone: " + lead.phone,
          "Service: " + lead.service,
          "Preferred Time: " + lead.slot,
          "Details: " + lead.details
        ].join("\n");
        return "https://wa.me/" + window.SudoApp.config.ADMIN_WA + "?text=" + encodeURIComponent(text);
      }

      function addLead(data) {
        const leads = loadLeads();
        const lead = {
          id: "LD-" + Date.now().toString(36).toUpperCase(),
          name: String(data.name || "").trim(),
          phone: String(data.phone || "").trim(),
          service: String(data.service || "General Enquiry").trim(),
          slot: String(data.slot || "Anytime (10 AM – 7 PM)").trim(),
          details: String(data.details || "").trim(),
          source: String(data.source || "Website Form").trim(),
          priority: data.priority || classifyLeadTemperature(data),
          status: data.status || "New",
          notes: String(data.notes || "").trim(),
          createdAt: new Date().toISOString()
        };
        leads.unshift(lead);
        saveLeads(leads);
        pushLeadToSupabase(lead);
        return lead;
      }

      function updateLeadFields(leadId, updates) {
        const leads = loadLeads();
        const target = leads.find((l) => l.id === leadId);
        if (!target) return null;
        Object.assign(target, updates);
        saveLeads(leads);
        pushLeadToSupabase(target);
        return target;
      }

      function deleteLeadById(leadId) {
        const leads = loadLeads().filter((l) => l.id !== leadId);
        saveLeads(leads);
        deleteLeadFromSupabase(leadId);
      }

window.SudoApp.leads = {
  classifyLeadTemperature,
  getSupabaseConfig,
  loadLeads,
  saveLeads,
  updateSupabaseStatusUI,
  initSupabaseClient,
  syncLeadsFromSupabase,
  pushLeadToSupabase,
  deleteLeadFromSupabase,
  validatePhone,
  buildWhatsAppLink,
  addLead,
  updateLeadFields,
  deleteLeadById
};
