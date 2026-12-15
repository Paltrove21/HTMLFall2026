//Varable To Determin The Current Page
const page = document.body.dataset.page;
//Information To Populate The Title And Decription Metadata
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
  },
  bomberJacket: {
    title: "Bomber Jacket",
    description: "Final Project: Jackets Galore Bomber Jacket Page"
  },
  denimJacket: {
    title: "Denim Jacket",
    description: "Final Project: Jackets Galore Demin Jacket Page"
  },
  waxJacket: {
    title: "Wax Jacket",
    description: "Final Project: Jackets Galore Wax Jacket Page"
  },
};

//Determins The Metadata To Use Depending On Current Page
const meta = pageMeta[page];

//Runs Functions From Components With Respective Data
renderHead(createMetadata(meta.title, meta.description, meta.robots));
render("#site-header", createHeader(page));
render("#site-footer", createFooter(siteName));
