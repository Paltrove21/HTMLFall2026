const page = document.body.dataset.page;

const pageMeta = {
  home: {
    title: "Home",
    description: "Final Project: Jackets Galore Home Page"
  },
  about: {
    title: "About",
    description: "Final Project: Jackets Galore About Page"
  },
  contact: {
    title: "Contact",
    description: "Final Project: Jackets Galore Contacts Page"
  },
  products: {
    title: "Catolog",
    description: "Final Project: Jackets Galore Catolog Page"
  }
};

const meta = pageMeta[page];

renderHead(createMetadata(meta.title, meta.description, meta.robots));
render("#site-header", createHeader(page));
render("#site-footer", createFooter(siteName));
