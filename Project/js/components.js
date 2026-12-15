//Site Name
const siteName = "Rustic and Rooted";
//Array Of Nav Bar Related Information
const navLinks = [
    {label: "Products", href: "products.html", page: "products"},
    {label: "About", href: "about.html", page: "about"},
    {label: "Contact", href: "contact.html", page: "contact"}
];

//Function To Make Text Safe For HTML Elements
function escapeAttribute(text){
  return String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

//Function To Create The Heads Metadata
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

//Function To Format The Header And Nav Bar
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
                ${link}
            </menu>
        </nav>
    `;
}

//Function To Format The Footer
function createFooter(name, year = new Date().getFullYear()){
    return `
        <p>&copy; ${year} ${name}. All Rights Reserved.</p>
        <p>95 Clyde St. Hamilton, ON L8L 5R5</p>
    `
}

//Function To Render Header And Footer
function render(selector, html){
    const element = document.querySelector(selector);
    if(element === null){
        console.log("No " + selector + " Found On Page.");
        return;
    }
    element.innerHTML = html;
}

//Function To Render Metadata
function renderHead(html){
    document.head.insertAdjacentHTML("afterbegin", html);
}
