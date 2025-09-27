// import { projects } from './projects.js';
const projects = [
  {
    id: 1,
    name: "ReactJs World-Atlas Project",
    category: "Multi-page",
    image: "atlas1.png",
    description:
      "This is complete Multi page WorldAtlas project build with REACT.js & vite. In here we can access all coutries data. Like currency, capital, population....",
    link: "https://react-atlas-project.netlify.app/",
  },
  {
    id: 2,
    name: "E-Commerce Website",
    category: "Multi-page",
    image: "ecomm.png",
    description:
      "This is my 1st complete Multi page E-Commerce website build with JAVASCRIPT. In here we have add to cart functionality. You can add & delete products from the cart.",
    link: "https://multipage-js-ecommerce-website.netlify.app/",
  },
  {
    id: 3,
    name: "TODO & Live Time, Date",
    category: "Total TODO-App",
    image: "todo.png",
    description:
      "This is complete TODO-app with live TIME, DATE. This is complete responsive App. You can make your daily TODO's here and follow them.",
    link: "https://unrivaled-valkyrie-939cc2.netlify.app/",
  },
  {
    id: 4,
    name: "Currency Convertor",
    category: "Changed currency",
    link: "https://sunny-marzipan-c1954a.netlify.app/",
    image: "currency.png",
    description:
      "This is a currency convertor app. It changed all countries currency. It was highly responsive.",
  },
  {
    id: 5,
    name: "Bg-Color Gradients",
    category: "changing background",
    image: "bgimg.png",
    link: "https://wondrous-hamster-2d5c4e.netlify.app/",
    description:
      "This is complete background-color changed project just clicking buttons. Generate gradients and have fun. Also you can copy the code use it where ever you need.",
  },
  {
    id: 6,
    name: "Tic Tac Toe Game",
    category: "Game",
    link: "https://papaya-puppy-628248.netlify.app/",
    image: "tic.png",
    description: "This is a Tic Tac Toe Game. Play and have fun with it.",
  },
  {
    id: 7,
    name: "Amazon Website",
    category: "E-commerce",
    image: "amazon.png",
    link: "https://cool-taffy-2b88eb.netlify.app/",
    description:
      "This is a complete amazon clone. Build by HTML AND CSS. A complete Responsive website.",
  },
  {
    id: 8,
    name: "Solar System",
    category: "Home-amenities",
    image: "solar.png",
    limk: "https://stellar-seahorse-c07c97.netlify.app/",
    description:
      "This is complete solar system project with Sun, Moon and 8 Planet. Feels like real solar system.",
  },
];

const container = document.getElementById("projects-container");
const template = document.getElementById("project-template");

projects.forEach((project) => {
  const clone = template.content.cloneNode(true);

  clone.querySelector(".project-title").textContent = project.name;
  clone.querySelector(".project-description").textContent = project.description;
  clone.querySelector(".project-image").src = project.image;
  clone.querySelector(".project-link").href = project.link;

  container.appendChild(clone);
});
