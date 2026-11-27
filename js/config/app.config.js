/**
 * Application Configuration & Shared State
 * Sudo Technologies — Kadapa
 */
window.SudoApp = window.SudoApp || {};

window.SudoApp.config = {
  STORAGE_KEY: "sudo_tech_leads_v1",
  SUPABASE_CFG_KEY: "sudo_tech_supabase_cfg_v1",
  AUTH_SESSION_KEY: "sudo_tech_admin_unlocked_v1",
  ADMIN_PASS: "sudo2026",
  ADMIN_WA: "919030309036",
  DEFAULT_SUPABASE: {
    url: "https://gwuvwrrnnodtibarwbzo.supabase.co",
    anonKey: "sb_publishable_Eore77zlGbZqHh0BHkbUqg_g7hGcVeN"
  }
};

window.SudoApp.state = {
  supabaseClient: null,
  activeServiceCategory: "ALL",
  activeServiceSearch: "",
  selectedModalServiceName: "Free Business Growth Consultation",
  activeLeadFilter: "All",
  activeStatusFilter: "All",
  adminSearchTerm: "",
  inspectedLeadId: null
};
