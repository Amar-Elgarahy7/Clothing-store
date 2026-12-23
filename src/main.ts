document.title = "Clothing-store";

let pageLinks = document.querySelectorAll(".links a");
pageLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    let target = (e.currentTarget as HTMLAnchorElement).href;
    document.body.classList.add("fade-out");
    setTimeout(() => {
      window.location.href = target;
    }, 1000);
  });
});
// strat header
let links = Array.from(
  document.querySelectorAll<HTMLAnchorElement>(".links li a"),
);

let currentPath = window.location.pathname.toLowerCase();

links.forEach((link) => {
  let linkPath = new URL(link.href).pathname.toLowerCase();

  if (linkPath === currentPath) {
    link.classList.add("active");
  }
});

// let link = Array.from(document.querySelectorAll(".links li a"));

// link.forEach((link) => {
//   link.addEventListener("click", function (e) {
//     links.forEach((ele) => {
//       ele.classList.remove("active");
//     });
//     (e.currentTarget as HTMLAnchorElement).classList.add("active");
//   });
// });

// end header

// start products

interface Product {
  category: string;
  id: number;
  title: string;
  price: number;
  image: string;
  inStock: boolean;
}
interface CartItem extends Product {
  quantity: number;
}

let cart: CartItem[] = [];

let products: Product[] = [
  {
    category: "T-shirt",
    id: 1,
    title: "Bright Red T-Shirt with L",
    price: 1000,
    image: "../images/T-shirt/Bright Red T-Shirt with L Tag-2.png",
    inStock: true,
  },
  {
    category: "T-shirt",
    id: 2,
    title: "Bright Red T-Shirt with L",
    price: 900,
    image: "../images/T-shirt/file_00000000aa148210ab4242aa7cb55dfa.png",
    inStock: true,
  },
  {
    category: "T-shirt",
    id: 3,
    title: "Bright Red T-Shirt with L",
    price: 800,
    image: "../images/T-shirt/file_000000000b8082109207c3d7d5fdd0a8.png",
    inStock: false,
  },
  {
    category: "T-shirt",
    id: 4,
    title: "Bright Red T-Shirt with L",
    price: 1200,
    image: "../images/T-shirt/file_00000000fab48210acaa0d9dd47a3bf4.png",
    inStock: true,
  },
  {
    category: "T-shirt",
    id: 5,
    title: "Bright Red T-Shirt with L",
    price: 800,
    image: "../images/T-shirt/Royal Blue Crew-Neck T-Shirt-1.png",
    inStock: false,
  },
  {
    category: "Hoodie",
    id: 6,
    title: "Hoodie-Black and Red ",
    price: 5000,
    image: "../images/Hoodie/Black and Red Color-Block Hoodie.png",
    inStock: true,
  },
  {
    category: "Hoodie",
    id: 7,
    title: "Black-Hoodie",
    price: 5000,
    image: "../images/Hoodie/Black Hoodie Product Mockup.png",
    inStock: true,
  },
  {
    category: "Hoodie",
    id: 8,
    title: "Black-Hoodie",
    price: 1500,
    image: "../images/Hoodie/file_0000000005ac820a80addfad77d14d63.png",
    inStock: false,
  },
  {
    category: "sneakers",
    id: 9,
    title: "Bold Red-and-White",
    price: 550,
    image: "../images/sneakers/Bold Red-and-White Sneakers.png",
    inStock: true,
  },
  {
    category: "sneakers",
    id: 10,
    title: " Red-and-black",
    price: 300,
    image: "../images/sneakers/file_00000000605082109b097f9b44797286.png",
    inStock: false,
  },
  {
    category: "sneakers",
    id: 11,
    title: " black",
    price: 1000,
    image: "../images/sneakers/file_00000000b3c8820a9cdbbe50c36a2bc9.png",
    inStock: true,
  },
  {
    category: "sneakers",
    id: 12,
    title: "White",
    price: 770,
    image: "../images/sneakers/file_00000000f724820a82b3c2e19dd4eb5c.png",
    inStock: true,
  },
];

let TshirtContainer = document.querySelector<HTMLDivElement>(
  ".t-shirt .container",
);

let Hoodiecontainer =
  document.querySelector<HTMLDivElement>(".Hoodie .container");

let sneakersContainer = document.querySelector<HTMLDivElement>(
  ".sneakers .container",
);

let purchases = document.querySelector(".purchases") as HTMLDivElement;

let Grandtotal = document.querySelector<HTMLElement>(".total span");
// console.log(Grandtotal)

function addProductsToPage(
  products: Product[],
  category: string,
  container: HTMLDivElement | null,
): void {
  if (!container) return;
  let shirts = products.filter((shirt) => {
    return shirt.category === category;
  });

  shirts.forEach((shirt) => {
    let box = document.createElement("div");
    box.className = "box";
    let imag = document.createElement("img");
    imag.src = shirt.image;
    let text = document.createElement("div");
    text.className = "text";
    let h3 = document.createElement("h3");
    h3.innerHTML = shirt.title;
    let span = document.createElement("span");
    span.innerHTML = `${shirt.price}EGP`;
    let ButtonAdd = document.createElement("button");
    let textnode = document.createTextNode("add-to-cart");
    ButtonAdd.appendChild(textnode);
    let ButtonRemove = document.createElement("button");
    let textremove = document.createTextNode("remove-to-cart");
    ButtonRemove.appendChild(textremove);

    text.appendChild(h3);
    text.appendChild(span);
    text.appendChild(ButtonAdd);
    text.appendChild(ButtonRemove);

    box.appendChild(imag);
    box.appendChild(text);

    container.appendChild(box);

    if (shirt.inStock === false) {
      ButtonAdd.textContent = "Out of Stock";
      ButtonAdd.disabled = true;
      ButtonAdd.classList.add("disabled");
      ButtonAdd.style.color = "white";

      ButtonRemove.textContent = "Out of Stock";
      ButtonRemove.disabled = true;
      ButtonRemove.classList.add("disabled");
      ButtonRemove.style.color = "white";
    }
    // start add cart
    ButtonAdd.addEventListener("click", function (e) {
      let Buttonone = e.currentTarget as HTMLElement;
      let productBox = Buttonone.closest(".box") as HTMLDivElement;
      let productSpan = productBox.querySelector("span") as HTMLElement;
      let productImg = productBox.querySelector("img") as HTMLImageElement;

      let existingProduct = cart.find((item) => {
        return item.id === shirt.id;
      });

      if (existingProduct) {
        existingProduct.quantity++;

        let cartBox = purchases.querySelector(
          `[data-id="${shirt.id}"]`,
        ) as HTMLDivElement | null;
        console.log(cartBox);
        if (cartBox) {
          let pieces = cartBox.querySelector(".pieces") as HTMLDivElement;

          pieces.textContent = String(existingProduct.quantity);

          let prices = cartBox.querySelector(".price") as HTMLDivElement;

          prices.textContent = String(
            existingProduct.price * existingProduct.quantity,
          );
        }
      } else {
        let boxs = document.createElement("div");
        boxs.className = "box";
        boxs.dataset.id = String(shirt.id);
        let img: HTMLImageElement = document.createElement("img");
        boxs.appendChild(img);
        let pieces = document.createElement("div");
        boxs.appendChild(pieces);
        pieces.className = "pieces";

        let price = document.createElement("div");
        price.className = "price";
        boxs.appendChild(price);
        let currentQuantity = Number(pieces.textContent);
        pieces.textContent = String(currentQuantity + 1);

        img.src = productImg.src;

        let unitPrice = Number(productSpan.textContent?.replace("EGP", ""));
        price.textContent = String(unitPrice * Number(pieces.textContent));
        cart.push({
          ...shirt,
          quantity: 1,
        });
        purchases.appendChild(boxs);
      }
      if (Grandtotal) {
        Grandtotal.textContent = String(totalcart(cart));
      }

      console.log(localStorage.setItem("cart", JSON.stringify(cart)));
    });

    // start  remove cart
    ButtonRemove.addEventListener("click", function () {
      let productIndex = cart.findIndex((item) => {
        return item.id === shirt.id;
      });

      let existingProduct = cart[productIndex];

      if (existingProduct) {
        existingProduct.quantity--;

        let cartBox = purchases.querySelector(
          `[data-id="${shirt.id}"]`,
        ) as HTMLDivElement | null;
        if (cartBox) {
          let pieces = cartBox.querySelector(".pieces") as HTMLDivElement;
          pieces.textContent = String(existingProduct.quantity);

          let price = cartBox.querySelector(".price") as HTMLDivElement;
          price.textContent = String(
            existingProduct.price * existingProduct.quantity,
          );

          if (existingProduct.quantity === 0) {
            cart.splice(productIndex, 1);
            cartBox.remove();
          }
        }
      }

      if (Grandtotal) {
        Grandtotal.textContent = String(totalcart(cart));
      }

      localStorage.setItem("cart", JSON.stringify(cart));
    });
  });
}

function totalcart(cart: CartItem[]): number {
  let total = cart.reduce((acc, curr) => {
    return acc + curr.price * curr.quantity;
  }, 0);
  return total;
}
// Restore cart from localStorage

let localcart = localStorage.getItem("cart");

if (localcart) {
  cart = JSON.parse(localcart);

  cart.forEach((item) => {
    let boxs = document.createElement("div");
    boxs.className = "box";
    boxs.dataset.id = String(item.id);

    let img: HTMLImageElement = document.createElement("img");
    img.src = item.image;
    boxs.appendChild(img);

    let pieces = document.createElement("div");
    pieces.textContent = String(item.quantity);
    pieces.className = "pieces";
    boxs.appendChild(pieces);

    let price = document.createElement("div");
    price.className = "price";
    price.textContent = String(item.price * item.quantity);
    boxs.appendChild(price);

    purchases.appendChild(boxs);
  });
}

if (Grandtotal) {
  Grandtotal.textContent = String(totalcart(cart));
}
addProductsToPage(products, "T-shirt", TshirtContainer);
addProductsToPage(products, "Hoodie", Hoodiecontainer);
addProductsToPage(products, "sneakers", sneakersContainer);

// start Shopping-cart
let Shopping = document.querySelector(".Shopping-cart") as HTMLDivElement;
let icon = document.querySelector(".toogle-icon") as HTMLDivElement;
icon.onclick = function (): void {
  icon.classList.toggle("open");
  Shopping.classList.toggle("open");
};

// end Shopping-cart

//start contact
let done: HTMLInputElement | null = document.querySelector<HTMLInputElement>(
  ".Shopping-cart .done",
);
let contact = document.querySelector(".contact") as HTMLDivElement;
let send = document.querySelector(
  `.contact form input[type="submit"]`,
) as HTMLInputElement;
let close = document.querySelector(".contact .close") as HTMLDivElement;

if (done) {
  done.onclick = function (e) {
    e.stopPropagation();

    contact.style.display = "block";
    Shopping.classList.remove("open");
    icon.classList.remove("open");
  };
}

send.onclick = function (e) {
  e.stopPropagation();
  Shopping.classList.remove("open");
  icon.classList.remove("open");
};

document.addEventListener("click", (e) => {
  if (!contact.contains(e.target as Node)) {
    contact.style.display = "none";
  }
});

close.onclick = function () {
  contact.style.display = "none";
};
