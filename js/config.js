/* ------------------------------------------------------------------
   SGC WEBSITE SETTINGS
   Change the details here once and every page updates.
   Leave a value as "" if you don't have it yet.
------------------------------------------------------------------- */
window.SGC_CONFIG = {
  // Full number with country code, digits only. Example: "2348012345678"
  whatsappNumber: "2347064823101",

  // Full link to your page. Example: "https://www.facebook.com/yourpage"
  facebookUrl: "https://www.facebook.com/share/191CmYKpUt/",

  // Full link to your YouTube channel
  youtubeUrl: "https://www.youtube.com/@mrbrightsgc",

  contactName: "Mr Bright",
  phone: "0805 651 2668",
  emails: ["sgctutors@gmail.com", "brightdeyoung7@gmail.com"],
  hours: "Monday to Friday, 9am to 7pm. Closed on Nigerian public holidays.",

  // Each branch gets its address, a Google map and a directions link.
  // "googleListing" is the number of your Google business listing.
  // A branch without a listing uses "map", which is what Google Maps searches
  // for. Coordinates also work, e.g. map: "6.4698,3.6285"
  branches: [
    { name: "Sangotedo", address: "9, Church Street, Treasure Estate, Sangotedo, Lagos",
      googleListing: "7010435617253108960" },
    { name: "Ibeju Lekki", address: "52, Lagba Palace Way, Alakun Town, Baba Adisa, Ibeju Lekki, Lagos",
      map: "52 Lagba Palace Way, Alakun Town, Baba Adisa, Ibeju Lekki, Lagos" }
  ],

  // Universities your students have entered. Each name listed here appears
  // on the About page. Example: ["University of Lagos", "University of Benin"]
  universities: [],

  // Online applications (apply.html and admin.html) are kept in Supabase.
  // Copy both from your Supabase project, see SUPABASE-SETUP.md.
  // Use only the PUBLISHABLE key, which starts with "sb_publishable_".
  // Never put a secret key here: everyone who visits the site can read this file.
  supabaseUrl: "https://jehhhyxlhaoukzvintpk.supabase.co",
  supabaseKey: "sb_publishable_XdYEVAu1YhJ4zuc4WsD_Vw_CIlLROQO",

  currency: "₦"
};
