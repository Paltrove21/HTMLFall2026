const siteName = "Jackets Galore";
const navLinks = [
    {label: "Home", href: "index.html", page: "home"},
    {label: "Products", href: "products.html", page: "products"},
    {label: "About", href: "about.html", page: "about"},
    {label: "Contact", href: "contact.html", page: "contact"}
];

function escapeAttribute(text){
  return String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}
