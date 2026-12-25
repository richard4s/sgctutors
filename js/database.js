/* Connects apply.html and admin.html to Supabase. Settings are in js/config.js. */
window.SGC_DATABASE = function (options) {
  var url = (window.SGC_CONFIG.supabaseUrl || "").trim(), key = (window.SGC_CONFIG.supabaseKey || "").trim();
  if (!url || !key) return null;
  // A secret key opens the whole database to anyone who reads this site's files.
  var secret = /^sb_secret_/.test(key);
  try { secret = secret || JSON.parse(atob(key.split(".")[1])).role === "service_role"; } catch (e) {}
  if (secret) {
    console.error("js/config.js contains a SECRET Supabase key. Replace it with the publishable key, and delete that secret key in Supabase under Settings > API Keys.");
    return null;
  }
  return window.supabase.createClient(url, key, { auth: options });
};
