/* ------------------------------------------------------------------
   SHOP PRODUCTS

   To add a product, copy one line and change it. Each needs its own id.
     category : one of the ids in SGC_CATEGORIES
     price    : a plain number, no commas
     from     : true shows "From" before the price
     to       : top of a price range, e.g. price: 120000, to: 200000
     sample   : true marks an example item. Take it out once the item
                and its price are real.
     art      : a built-in drawing (see js/art.js), used until you add a photo
     sub, tag : the two extra lines on a "past" drawing (past question cover)
     image    : optional photo, e.g. image: "images/physics-book.jpg"
     crop     : optional part of the photo to show: "left top width height"
     credit   : [photographer, licence] for photos from Wikimedia Commons.
                These are listed on photo-credits.html, which their licences
                require. Leave it out for your own photos.
     featured : true shows it on the home page
------------------------------------------------------------------- */
window.SGC_CATEGORIES = [
  { id: "books",       name: "Books",       blurb: "Textbooks for secondary subjects", art: "book", color: "#d3204a", label: "MATHS" },
  { id: "past-questions", name: "Past questions", blurb: "JAMB, WAEC, BECE and Post UTME", art: "past", color: "#17378a", label: "JAMB", sub: "4 IN 1", tag: "UTME" },
  { id: "stationery",  name: "Stationery",  blurb: "Pens, paper and exercise books",          art: "pens", color: "#17378a" },
  { id: "laptops",     name: "Laptops",     blurb: "For classwork, research and typing",      art: "laptop", color: "#17378a" },
  { id: "accessories", name: "Accessories", blurb: "Calculators, drives and headsets",        art: "calculator", color: "#12163a" },
  { id: "bags",        name: "Bags",        blurb: "Backpacks and laptop sleeves",            art: "backpack", color: "#0f7a5a" }
];

window.SGC_PRODUCTS = [
  { id: "tb1", category: "books", name: "Essential English", detail: "Textbook", price: 7000, art: "book", color: "#17378a", label: "ENGLISH" },
  { id: "tb2", category: "books", name: "Essential Mathematics", detail: "Textbook", price: 7000, art: "book", color: "#d3204a", label: "MATHS" },
  { id: "tb3", category: "books", name: "Essential Physics", detail: "Textbook", price: 7000, art: "book", color: "#12163a", label: "PHYSICS" },
  { id: "tb4", category: "books", name: "Essential Chemistry", detail: "Textbook", price: 7000, art: "book", color: "#0f7a5a", label: "CHEM", featured: true, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Different_Chemistry_Textbooks.jpg/960px-Different_Chemistry_Textbooks.jpg", crop: "214 316 188 248", credit: ["Abdullah BinHaroon", "CC0"] },
  { id: "tb5", category: "books", name: "Essential Biology", detail: "Textbook", price: 7000, art: "book", color: "#8a5a00", label: "BIOLOGY" },
  { id: "tb6", category: "books", name: "Comprehensive Maths", detail: "Textbook", price: 4500, art: "book", color: "#d3204a", label: "MATHS" },
  { id: "tb7", category: "books", name: "Comprehensive Economics", detail: "Textbook", price: 4500, art: "book", color: "#7a2f8f", label: "ECONS" },
  { id: "tb8", category: "books", name: "Comprehensive Commerce", detail: "Textbook", price: 4500, art: "book", color: "#0f7a5a", label: "COMMERCE" },
  { id: "tb9", category: "books", name: "All Inclusive Physics", detail: "Textbook", price: 7500, art: "book", color: "#12163a", label: "PHYSICS" },

  { id: "pq1", category: "past-questions", name: "JAMB 4 in 1 Past Questions, Engineering", detail: "Use of English, Physics, Chemistry, Mathematics", price: 6000, art: "book", color: "#17378a", label: "JAMB", image: "images/jamb-4-in-1.jpg" },
  { id: "pq2", category: "past-questions", name: "JAMB 4 in 1 Past Questions, Medical", detail: "Updated edition", price: 6000, art: "past", color: "#0f7a5a", label: "JAMB", sub: "4 IN 1", tag: "MEDICAL" },
  { id: "pq3", category: "past-questions", name: "JAMB 4 in 1 Past Questions, Commercial", detail: "Updated edition", price: 6000, art: "past", color: "#8a5a00", label: "JAMB", sub: "4 IN 1", tag: "COMMERCIAL" },
  { id: "pq4", category: "past-questions", name: "WAEC 12 in 1 Past Questions", detail: "For WAEC, NECO and GCE", price: 12000, art: "book", color: "#d3204a", label: "WAEC", featured: true, image: "images/waec-12-in-1.jpg" },
  { id: "pq5", category: "past-questions", name: "WAEC 14 in 1 Past Questions", detail: "Fourteen in one book", price: 13000, art: "past", color: "#7a2f8f", label: "WAEC", sub: "14 IN 1", tag: "SSCE" },
  { id: "pq6", category: "past-questions", name: "Akwa BECE JSS 3 Past Questions", detail: "Updated edition", price: 6000, art: "past", color: "#12163a", label: "BECE", sub: "JSS 3", tag: "UPDATED" },
  { id: "pq7", category: "past-questions", name: "Post UTME Past Questions, all universities", detail: "Unilorin cover shown. Name your university in the order note", price: 4500, art: "book", color: "#17378a", label: "P. UTME", from: true, image: "images/post-utme-unilorin.jpg" },

  { id: "s1", category: "stationery", name: "Exercise books, pack of 12", detail: "60 leaves, assorted colours", price: 4800, sample: true, art: "exercise", color: "#17378a", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Notebooks-rainbow.jpg/500px-Notebooks-rainbow.jpg", credit: ["utroja0", "CC0"] },
  { id: "s2", category: "stationery", name: "Ballpoint pens, pack of 10", detail: "Blue ink, medium point", price: 1500, sample: true, art: "pens", color: "#17378a", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Blue_Ballpoint_Pen.jpg/500px-Blue_Ballpoint_Pen.jpg", credit: ["ChanakaW", "CC BY 3.0"] },
  { id: "s3", category: "stationery", name: "Mathematical set", detail: "Compass, protractor, set squares and ruler", price: 2800, sample: true, art: "mathset", color: "#d3204a" },
  { id: "s4", category: "stationery", name: "Highlighter pen", detail: "Chisel tip, fluorescent green", price: 700, sample: true, art: "highlighters", color: "#17378a", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Highlighting_pens.jpg/500px-Highlighting_pens.jpg", credit: ["Gausanchennai", "CC BY-SA 4.0"] },
  { id: "s5", category: "stationery", name: "A4 paper, 500 sheets", detail: "80gsm white, price per ream", price: 7500, sample: true, art: "ream", color: "#17378a", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/6_reams_of_paper_stacked_on_the_floor.jpg/500px-6_reams_of_paper_stacked_on_the_floor.jpg", credit: ["Sage Ross (WMF)", "CC BY-SA 3.0"] },
  { id: "s6", category: "stationery", name: "HB pencils, pack of 12", detail: "For writing, drawing and exams", price: 1200, sample: true, art: "pencils", color: "#e0a800", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Pencils_hb.jpg/500px-Pencils_hb.jpg", credit: ["Dmgerman", "CC BY 3.0"] },

  { id: "l1", category: "laptops", name: "HP laptop, 14-inch", detail: "Ask us for the models and specs in stock", price: 120000, to: 200000, art: "laptop", color: "#17378a", featured: true, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/HP_EliteBook_840_G8.png/500px-HP_EliteBook_840_G8.png", credit: ["Infinatious", "CC BY-SA 4.0"] },
  { id: "l2", category: "laptops", name: "HP laptop, 15.6-inch", detail: "Ask us for the models and specs in stock", price: 120000, to: 200000, art: "laptop", color: "#0f7a5a", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/HP_EliteBook_850_G5.png/500px-HP_EliteBook_850_G5.png", credit: ["Infinatious", "CC BY-SA 4.0"] },
  { id: "l3", category: "laptops", name: "Dell laptop, 13-inch", detail: "Ask us for the models and specs in stock", price: 120000, to: 200000, art: "laptop", color: "#d3204a", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Dell_XPS_13_%282017%29.png/500px-Dell_XPS_13_%282017%29.png", credit: ["AnVuong1222004", "CC BY-SA 4.0"] },
  { id: "l4", category: "laptops", name: "Dell Chromebook, 11-inch", detail: "Ask us for the models and specs in stock", price: 120000, to: 200000, art: "laptop", color: "#8a5a00", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Dell_chromebook_11_main_%2826050059465%29.jpg/500px-Dell_chromebook_11_main_%2826050059465%29.jpg", credit: ["Jimmy Burns", "CC BY 2.0"] },

  { id: "a1", category: "accessories", name: "Scientific calculator", detail: "Ask us which models are in stock", price: 7000, from: true, art: "calculator", color: "#12163a", featured: true, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Casio_fx-991EX_Scientific_Calculator.jpg/500px-Casio_fx-991EX_Scientific_Calculator.jpg", credit: ["David Wheatley", "CC0"] },
  { id: "a2", category: "accessories", name: "USB flash drive, 32GB", detail: "Kingston, USB 3.0", price: 6000, sample: true, art: "usb", color: "#d3204a", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Kingston_Technology_DataTraveler_G4_USB_flash_drive_USB_3.0_32_Gb.jpg/500px-Kingston_Technology_DataTraveler_G4_USB_flash_drive_USB_3.0_32_Gb.jpg", credit: ["Dmitry Makeev", "CC BY-SA 4.0"] },
  { id: "a3", category: "accessories", name: "Wireless mouse", detail: "With USB receiver", price: 6000, sample: true, art: "mouse", color: "#12163a", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/A_black_wireless_computer_mouse.jpg/500px-A_black_wireless_computer_mouse.jpg", credit: ["Pixloom", "CC BY-SA 4.0"] },
  { id: "a4", category: "accessories", name: "Headset with microphone", detail: "For online lessons and calls", price: 12500, sample: true, art: "headset", color: "#17378a", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Headphones_with_Microphone.jpg/500px-Headphones_with_Microphone.jpg", credit: ["Zephyris", "CC BY-SA 3.0"] },

  { id: "g1", category: "bags", name: "School backpack, blue", detail: "Buckled flap and front pocket", price: 15000, sample: true, art: "backpack", color: "#0f7a5a", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Herschel_Supply_Co._backpack.jpg/500px-Herschel_Supply_Co._backpack.jpg", credit: ["Alberto Ziveri", "CC BY 2.0"] },
  { id: "g2", category: "bags", name: "School backpack, red", detail: "Side pockets and padded straps", price: 13500, sample: true, art: "backpack", color: "#d3204a", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/School_bag_backpack.jpg/500px-School_bag_backpack.jpg", credit: ["Gamingforfun365", "CC BY-SA 3.0"] },
  { id: "g3", category: "bags", name: "Laptop sleeve", detail: "Slim, with folding flap", price: 8500, sample: true, art: "sleeve", color: "#12163a", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Sarung_laptop_Wikilatih_Wikidata_Leksem.jpg/500px-Sarung_laptop_Wikilatih_Wikidata_Leksem.jpg", credit: ["Afdhal Sy", "CC BY 4.0"] }
];
