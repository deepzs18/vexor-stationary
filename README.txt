VEXOR STATIONERY — BEGINNER SETUP

FILES
- index.html: the page structure and content
- style.css: colours, layout, responsive design
- script.js: product list, search, categories and shopping cart

HOW TO RUN
1. Download and extract vexor_stationery.zip.
2. Open the extracted folder in Visual Studio Code.
3. In VS Code, open index.html.
4. Right-click inside index.html and choose "Open with Live Server".
   If Live Server is not installed, install the "Live Server" extension in VS Code.
5. Your browser will open the website. Save changes and refresh if needed.

WITHOUT LIVE SERVER
You can also double-click index.html to open it in a browser.

HOW TO CHANGE PRODUCTS
Open script.js and find the products array near the top.
Each product has:
- id: a unique number
- name: product name
- category: Writing, Notebooks, Art, or Desk
- price: price in rupees
- emoji: temporary product illustration
- color: background colour
- tag: small label

IMPORTANT
This is a front-end demo website. The cart is saved in the visitor's browser using localStorage.
It does not yet have a database, admin panel, real order processing, delivery tracking, or online payments.
The checkout button is only a demo. Before taking real customer orders or payments, connect a secure backend and a trusted payment provider.
The email address in the Contact section is a placeholder; replace it with your shop's real email.
