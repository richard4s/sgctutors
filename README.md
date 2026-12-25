# Super Global Consult (SGC) website

## Preview it on your computer
Double-click `index.html`. It opens in your browser. Nothing to install.

Library videos open on YouTube when you preview this way, because YouTube does not
play inside a page opened as a file. To see them play in the page, use the command below
and open `http://localhost:8000`.

To check it on a phone on the same Wi-Fi, run this in this folder, then open
`http://YOUR-COMPUTER-IP:8000` on the phone:

    python3 -m http.server 8000

## Change your details
- `js/config.js`: WhatsApp number, Facebook and YouTube links, phone, email, branches and maps, hours, universities.
- `js/products.js`: products, prices and categories. Items with `sample: true` still need real prices.
- `js/slides.js`: the home page slideshow, one slide per category.
- `js/videos.js`: the videos on the Library page.
- `images/`: put product photos here, then add `image: "images/your-photo.jpg"` to the product.

Refresh the browser after saving a file.

## Online applications
`apply.html` is the application form and `admin.html` is the admin's page. See `SUPABASE-SETUP.md` to turn them on.
