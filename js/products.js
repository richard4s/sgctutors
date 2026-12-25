/* ------------------------------------------------------------------
   SHOP PRODUCTS (all SAMPLES: replace with your real stock and prices)

   To add a product, copy one line and change it. Each needs its own id.
     category : one of the ids in SGC_CATEGORIES
     price    : a plain number, no commas
     art      : a built-in drawing (see js/art.js), used until you add a photo
     image    : optional photo, e.g. image: "images/physics-book.jpg"
     featured : true shows it on the home page
------------------------------------------------------------------- */
window.SGC_CATEGORIES = [
  { id: "books",       name: "Books",       blurb: "Textbooks, workbooks and past questions", art: "book", color: "#c8323c", label: "MATHS" },
  { id: "stationery",  name: "Stationery",  blurb: "Pens, paper and exercise books",          art: "pens", color: "#1f36c7" },
  { id: "laptops",     name: "Laptops",     blurb: "For classwork, research and typing",      art: "laptop", color: "#1f36c7" },
  { id: "accessories", name: "Accessories", blurb: "Calculators, drives and headsets",        art: "calculator", color: "#12163a" },
  { id: "bags",        name: "Bags",        blurb: "Backpacks and laptop sleeves",            art: "backpack", color: "#0f7a5a" }
];

window.SGC_PRODUCTS = [
  { id: "b1", category: "books", name: "Mathematics revision workbook", detail: "Senior secondary, with worked answers", price: 4500, art: "book", color: "#c8323c", label: "MATHS", featured: true },
  { id: "b2", category: "books", name: "English language workbook", detail: "Comprehension, grammar and essay practice", price: 4200, art: "book", color: "#1f36c7", label: "ENGLISH" },
  { id: "b3", category: "books", name: "Physics past questions", detail: "Sorted by topic, answers at the back", price: 3500, art: "book", color: "#12163a", label: "PHYSICS" },
  { id: "b4", category: "books", name: "Chemistry past questions", detail: "Sorted by topic, answers at the back", price: 3500, art: "book", color: "#0f7a5a", label: "CHEM" },
  { id: "b5", category: "books", name: "Biology study guide", detail: "Short notes with labelled diagrams", price: 4000, art: "book", color: "#8a5a00", label: "BIOLOGY" },
  { id: "b6", category: "books", name: "Primary phonics reader", detail: "Early readers, large print", price: 2500, art: "book", color: "#b0307a", label: "PHONICS" },

  { id: "s1", category: "stationery", name: "Exercise books, pack of 12", detail: "60 leaves, ruled with margin", price: 4800, art: "exercise", color: "#1f36c7", featured: true },
  { id: "s2", category: "stationery", name: "Ballpoint pens, pack of 10", detail: "Blue ink, medium point", price: 1500, art: "pens", color: "#1f36c7" },
  { id: "s3", category: "stationery", name: "Mathematical set", detail: "Compass, protractor, set squares and ruler", price: 2800, art: "mathset", color: "#c8323c" },
  { id: "s4", category: "stationery", name: "Highlighters, set of 4", detail: "Chisel tip, assorted colours", price: 2200, art: "highlighters", color: "#1f36c7" },
  { id: "s5", category: "stationery", name: "A4 paper, 500 sheets", detail: "80gsm white, for print or writing", price: 7500, art: "ream", color: "#1f36c7" },
  { id: "s6", category: "stationery", name: "HB pencils, pack of 12", detail: "With eraser tips", price: 1200, art: "pencils", color: "#e0a800" },

  { id: "l1", category: "laptops", name: "14-inch student laptop", detail: "8GB memory, 256GB SSD", price: 420000, art: "laptop", color: "#1f36c7", featured: true },
  { id: "l2", category: "laptops", name: "15.6-inch laptop", detail: "16GB memory, 512GB SSD", price: 650000, art: "laptop", color: "#0f7a5a" },
  { id: "l3", category: "laptops", name: "13-inch laptop, refurbished", detail: "8GB memory, 256GB SSD, tested", price: 280000, art: "laptop", color: "#c8323c" },
  { id: "l4", category: "laptops", name: "11-inch starter laptop", detail: "4GB memory, 64GB storage", price: 180000, art: "laptop", color: "#8a5a00" },

  { id: "a1", category: "accessories", name: "Scientific calculator", detail: "Two-line display, solar and battery", price: 6500, art: "calculator", color: "#12163a", featured: true },
  { id: "a2", category: "accessories", name: "USB flash drive, 64GB", detail: "USB 3.0 with cap", price: 7000, art: "usb", color: "#c8323c" },
  { id: "a3", category: "accessories", name: "Wireless mouse", detail: "USB receiver, battery included", price: 6000, art: "mouse", color: "#12163a" },
  { id: "a4", category: "accessories", name: "Headset with microphone", detail: "For online lessons and calls", price: 12500, art: "headset", color: "#1f36c7" },

  { id: "g1", category: "bags", name: "School backpack", detail: "Two compartments, padded straps", price: 15000, art: "backpack", color: "#0f7a5a" },
  { id: "g2", category: "bags", name: "Junior backpack", detail: "Lighter and smaller, for primary pupils", price: 9500, art: "backpack", color: "#c8323c" },
  { id: "g3", category: "bags", name: "Laptop sleeve, 14-inch", detail: "Soft lining, zip closure", price: 8500, art: "sleeve", color: "#12163a" }
];
