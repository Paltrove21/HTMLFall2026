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

function createMetadata(title, description, robots = "index, nofollow"){
  const siteTitle = `${title} | ${siteName}`;
  return `
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="${escapeAttribute(robots)}">
    <meta name="description" content="${escapeAttribute(description)}">
    <title>${escapeAttribute(siteTitle)}</title>
  `;
}

function createHeader(currentPage){
    const link = navLinks
    .map((link) => {
        const current = link.page === currentPage ? 'aria-current="page"' : "";
        return `<li><a href="${link.href}" ${current}>${link.label}</a></li>`;
    })
    .join("");
    return `
        <a class="logo" href="index.html">${siteName}</a>
        <nav>
            <menu>
                ${links}
            </menu>
        </nav>
    `;
}

function createFooter(name, year = new Date().getFullYear()){
    return `
        <p>&copy; ${year} ${name}. All Rights Reserved.</p>
        <p>Some Address</p>
    `
}

function render(selector, html){
    const element = document.querySelector(selector);
    if(element === null){
        console.log("No " + selector + " Found On Page.");
        return;
    }
    element.innerHTML = html;
}

function renderHead(html){
    document.head.insertAdjacentHTML("afterbegin", html);
}
