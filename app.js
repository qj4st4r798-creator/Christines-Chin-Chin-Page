const app = document.querySelector("#app");
const nav = document.querySelector("#site-nav");
const menuToggle = document.querySelector(".menu-toggle");

const state = {
  cart: [],
};

const imagePlaceholder = (label) => `
  <div class="image-placeholder">
    <span>Add Image Here</span>
    <small>${label}</small>
  </div>
`;

const logoPanel = (label = "Rolling C Chin Chin logo") => `
  <div class="logo-panel">
    <img src="./logo.png" alt="${label}" />
  </div>
`;

const photoPanel = ({
  src,
  alt,
  caption = "",
  className = "",
}) => `
  <figure class="photo-panel ${className}".trim().replace(/\s+/g, " ")>
    <img src="${src}" alt="${alt}" />
    ${caption ? `<figcaption>${caption}</figcaption>` : ""}
  </figure>
`;

const flavorList = ["Original", "Spicy", "Coconut"];

const shopItems = [
  {
    id: "smallpacks-original",
    title: "10 small packs (Original Flavor)",
    price: 30.99,
    image: "./smallpacks-original-crop.png",
    alt: "Ten small packs of Rolling C Chin Chin original flavor arranged together",
  },
  {
    id: "smallpacks-coconut",
    title: "10 small packs (Coconut Flavor)",
    price: 30.99,
    image: "./smallpacks-coconut-crop.png",
    alt: "Ten small packs of Rolling C Chin Chin coconut flavor arranged together",
  },
  {
    id: "original",
    title: "Original flavor",
    price: 11.99,
    image: "./original-crop.png",
    alt: "Rolling C Chin Chin original flavor bag",
  },
  {
    id: "spicy",
    title: "Spicy Flavor",
    price: 11.99,
    image: "./spicy-crop.png",
    alt: "Rolling C Chin Chin spicy flavor bag",
  },
  {
    id: "jumbo-pack",
    title: "Jumbo Pack Chinchin",
    price: 23.99,
    image: "./jumbo-crop.png",
    alt: "Rolling C Chin Chin jumbo pack",
    className: "shop-card jumbo-card",
  },
  {
    id: "coconut",
    title: "Coconut flavor",
    price: 11.99,
    image: "./coconut-crop.png",
    alt: "Rolling C Chin Chin coconut flavor bag",
  },
];

const itemLookup = Object.fromEntries(shopItems.map((item) => [item.id, item]));

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function cartCount() {
  return state.cart.reduce((total, item) => total + item.quantity, 0);
}

function cartSubtotal() {
  return state.cart.reduce((total, item) => {
    const product = itemLookup[item.id];
    return total + product.price * item.quantity;
  }, 0);
}

function getCartItem(id) {
  return state.cart.find((item) => item.id === id);
}

function addToCart(id) {
  const cartItem = getCartItem(id);
  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    state.cart.push({ id, quantity: 1 });
  }
}

function updateCartQuantity(id, quantity) {
  const cartItem = getCartItem(id);
  if (!cartItem) {
    return;
  }

  if (quantity <= 0) {
    state.cart = state.cart.filter((item) => item.id !== id);
    return;
  }

  cartItem.quantity = quantity;
}

function removeFromCart(id) {
  state.cart = state.cart.filter((item) => item.id !== id);
}

function updateCartBadge() {
  const count = cartCount();
  const badge = document.querySelector("[data-cart-count]");
  if (!badge) {
    return;
  }

  badge.textContent = String(count);
  badge.classList.toggle("has-items", count > 0);
}

const shopCard = ({ id, title, price, image, alt, className = "shop-card" }) => `
  <article class="${className}">
    <div class="shop-card-image">
      <img src="${image}" alt="${alt}" />
    </div>
    <div class="shop-card-copy">
      <h3>${title}</h3>
      <p>${formatPrice(price)}</p>
      <div class="shop-card-actions">
        <button class="button primary add-cart-button" type="button" data-add-to-cart="${id}">
          Add to Cart
        </button>
      </div>
    </div>
  </article>
`;

const pages = {
  home: () => `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Family-made snacks</p>
        <h1>Rolling C Chin Chin brings bold crunch and homemade joy to every bag.</h1>
        <p class="lead">
          Homemade chin chin packaged with care, ready for parties, gifting, and everyday
          cravings. Rolling C Chin Chin currently features three crowd-pleasing flavors:
          ${flavorList.join(", ")}.
        </p>
        <div class="hero-actions">
          <a class="button primary" href="#buy" data-route="buy">Shop Now</a>
          <a class="button secondary" href="#checkout" data-route="checkout">Checkout</a>
        </div>
      </div>
      <div class="hero-visual card-panel">
        ${photoPanel({
          src: "./product-closeup.png",
          alt: "Close-up of Rolling C Chin Chin package with chin chin visible through the front window",
          caption: "Signature packaging with the Rolling C Chin Chin label.",
          className: "hero-photo",
        })}
      </div>
    </section>

    <section class="grid-two">
      <article class="card-panel">
        <p class="eyebrow">Why people come back</p>
        <h2>Simple ingredients, serious flavor.</h2>
        <p>
          Rolling C Chin Chin stands out with homemade care, clean packaging, and the kind
          of golden crunch people want to share with family and friends. The lineup keeps
          it simple with Original, Spicy, and Coconut flavors.
        </p>
      </article>
      <article class="card-panel accent">
        <p class="eyebrow">Current flavors</p>
        <ul class="feature-list">
          <li>Original</li>
          <li>Spicy</li>
          <li>Coconut</li>
          <li>Made for gifting, parties, and everyday cravings</li>
        </ul>
      </article>
    </section>

    <section class="spotlight">
      <div class="card-panel">
        <p class="eyebrow">Featured product</p>
        ${photoPanel({
          src: "./product-bags.png",
          alt: "A tray filled with multiple packaged bags of Rolling C Chin Chin",
          caption: "Packaged orders ready for customers, events, and gifting.",
        })}
      </div>
      <div class="spotlight-copy">
        <h2>Freshly packed and ready to share.</h2>
        <p>
          The homepage now leads with real product imagery so customers can instantly see
          the brand, the packaging, and the quality before they even reach the order page.
        </p>
      </div>
    </section>
  `,

  about: () => `
    <section class="page-header">
      <p class="eyebrow">About Rolling C Chin Chin</p>
      <h1>The story behind the crunch.</h1>
      <p class="lead">
        Use this page to tell your mom’s story, how the business started, and what makes
        her chin chin memorable.
      </p>
    </section>

    <section class="grid-two">
      <article class="card-panel">
        <h2>Our story</h2>
        <p>
          Replace this text with your family story, the inspiration behind the business,
          and the values that shape every batch.
        </p>
      </article>
      <article class="card-panel">
        ${logoPanel("Rolling C Chin Chin brand logo")}
      </article>
    </section>

    <section class="grid-three">
      <article class="card-panel">
        <h3>Homemade care</h3>
        <p>Highlight the freshness, quality, and attention to detail in every batch.</p>
      </article>
      <article class="card-panel">
        <h3>Community roots</h3>
        <p>Describe local support, family influence, and the people behind the brand.</p>
      </article>
      <article class="card-panel">
        <h3>Growing vision</h3>
        <p>Share goals like expanding flavors, serving events, or selling online.</p>
      </article>
    </section>
  `,

  products: () => `
    <section class="storefront">
      <div class="storefront-head">
        <p class="eyebrow">Products</p>
        <h1>All items</h1>
        <p class="lead">
          Original, Spicy, Coconut, small packs, and jumbo packs in a cleaner shop-style layout.
        </p>
      </div>

      <section class="shop-grid">
        ${shopItems.map((item) => shopCard(item)).join("")}
      </section>
    </section>
  `,

  gallery: () => `
    <section class="page-header">
      <p class="eyebrow">Gallery</p>
      <h1>Photo-ready sections for your future images.</h1>
      <p class="lead">
        Swap these placeholders for real photos of products, packaging, events, and happy customers.
      </p>
    </section>

    <section class="gallery-grid">
      ${photoPanel({
        src: "./product-closeup.png",
        alt: "Rolling C Chin Chin original flavor package",
        caption: "Original",
      })}
      ${photoPanel({
        src: "./product-closeup.png",
        alt: "Rolling C Chin Chin spicy flavor package",
        caption: "Spicy",
      })}
      ${photoPanel({
        src: "./product-closeup.png",
        alt: "Rolling C Chin Chin coconut flavor package",
        caption: "Coconut (looks exactly the same as Original)",
      })}
      ${photoPanel({
        src: "./product-bags.png",
        alt: "Multiple Rolling C Chin Chin product bags arranged as a jumbo pack or bulk order",
        caption: "Jumbo Pack",
      })}
      ${photoPanel({
        src: "./product-bags.png",
        alt: "Bulk order of Rolling C Chin Chin bags ready for customers",
        caption: "10 Small Packs",
      })}
      ${photoPanel({
        src: "./logo.png",
        alt: "Rolling C Chin Chin logo badge",
        caption: "Rolling C Chin Chin",
        className: "logo-photo",
      })}
    </section>
  `,

  buy: () => `
    <section class="storefront">
      <div class="storefront-head storefront-head-split">
        <div>
          <p class="eyebrow">Buy Page</p>
          <h1>All items</h1>
          <p class="lead">
            Add products to the cart here, then head to checkout to place the order.
          </p>
        </div>
        <a class="button secondary checkout-link" href="#checkout" data-route="checkout">
          Checkout (${cartCount()})
        </a>
      </div>

      <section class="shop-grid buy-grid">
        ${shopItems.map((item) => shopCard(item)).join("")}
      </section>
    </section>
  `,

  checkout: () => {
    if (!state.cart.length) {
      return `
        <section class="checkout-page">
          <div class="storefront-head">
            <p class="eyebrow">Checkout</p>
            <h1>Your cart is empty.</h1>
            <p class="lead">
              Add some chin chin first, then come back here to finish the order.
            </p>
            <a class="button primary" href="#buy" data-route="buy">Go to Shop</a>
          </div>
        </section>
      `;
    }

    const itemsMarkup = state.cart
      .map(({ id, quantity }) => {
        const item = itemLookup[id];
        const lineTotal = item.price * quantity;

        return `
          <div class="checkout-item">
            <img src="${item.image}" alt="${item.alt}" />
            <div class="checkout-item-copy">
              <h3>${item.title}</h3>
              <p>${formatPrice(item.price)} each</p>
              <div class="quantity-controls">
                <button type="button" class="qty-button" data-qty-change="${id}" data-direction="-1">-</button>
                <span>${quantity}</span>
                <button type="button" class="qty-button" data-qty-change="${id}" data-direction="1">+</button>
              </div>
            </div>
            <div class="checkout-item-side">
              <strong>${formatPrice(lineTotal)}</strong>
              <button type="button" class="remove-button" data-remove-item="${id}">Remove</button>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <section class="checkout-page">
        <div class="storefront-head">
          <p class="eyebrow">Checkout</p>
          <h1>Complete your order.</h1>
        </div>

        <section class="checkout-layout">
          <article class="card-panel checkout-items-panel">
            <h2>Order summary</h2>
            <div class="checkout-items">${itemsMarkup}</div>
          </article>

          <article class="card-panel accent checkout-form-panel">
            <h2>Customer details</h2>
            <form class="checkout-form" id="checkout-form">
              <label>
                Full name
                <input name="name" type="text" placeholder="Your full name" required />
              </label>
              <label>
                Email
                <input name="email" type="email" placeholder="you@example.com" required />
              </label>
              <label>
                Phone
                <input name="phone" type="tel" placeholder="(555) 123-4567" required />
              </label>
              <label>
                Pickup or delivery notes
                <textarea name="notes" rows="4" placeholder="Preferred pickup time, flavor notes, delivery info, etc."></textarea>
              </label>
              <div class="checkout-total">
                <span>Total</span>
                <strong>${formatPrice(cartSubtotal())}</strong>
              </div>
              <button class="button primary full" type="submit">Place Order Request</button>
            </form>
          </article>
        </section>
      </section>
    `;
  },

  confirmation: () => `
    <section class="checkout-page">
      <div class="card-panel confirmation-panel">
        <p class="eyebrow">Order Sent</p>
        <h1>Order request submitted.</h1>
        <p class="lead">
          This checkout currently stores the order in the page only, but the flow is working.
          Next we can connect this to email, WhatsApp, Stripe, or another payment method.
        </p>
        <div class="hero-actions">
          <a class="button primary" href="#buy" data-route="buy">Continue Shopping</a>
          <a class="button secondary" href="#home" data-route="home">Back Home</a>
        </div>
      </div>
    </section>
  `,

  contact: () => `
    <section class="page-header">
      <p class="eyebrow">Contact</p>
      <h1>Let customers know how to reach you.</h1>
      <p class="lead">
        Replace these details with your mom’s real business contact information when ready.
      </p>
    </section>

    <section class="grid-two">
      <article class="card-panel">
        <h2>Business details</h2>
        <div class="contact-list">
          <p><strong>Phone:</strong> (555) 123-4567</p>
          <p><strong>Email:</strong> hello@rollingcchinchin.com</p>
          <p><strong>Instagram:</strong> @rollingcchinchin</p>
          <p><strong>Location:</strong> Atlanta, Georgia</p>
          <p><strong>Pickup Area:</strong> Add your city or service area here</p>
        </div>
      </article>

      <article class="card-panel">
        ${photoPanel({
          src: "./product-closeup.png",
          alt: "Rolling C Chin Chin package used as contact page promo image",
          caption: "Use your social pages and direct messages to take orders while the checkout page is coming soon.",
        })}
      </article>
    </section>
  `,
};

function wireInteractiveElements() {
  document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.addToCart);
      updateCartBadge();
      button.textContent = "Added";
      window.setTimeout(() => {
        button.textContent = "Add to Cart";
      }, 800);
    });
  });

  document.querySelectorAll("[data-qty-change]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.qtyChange;
      const direction = Number(button.dataset.direction);
      const cartItem = getCartItem(id);
      if (!cartItem) {
        return;
      }

      updateCartQuantity(id, cartItem.quantity + direction);
      renderPage("checkout");
    });
  });

  document.querySelectorAll("[data-remove-item]").forEach((button) => {
    button.addEventListener("click", () => {
      removeFromCart(button.dataset.removeItem);
      renderPage("checkout");
    });
  });

  const checkoutForm = document.querySelector("#checkout-form");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();
      state.cart = [];
      window.location.hash = "#confirmation";
    });
  }
}

function renderPage(route) {
  const selectedRoute = pages[route] ? route : "home";
  app.innerHTML = pages[selectedRoute]();

  document.querySelectorAll("[data-route]").forEach((link) => {
    const isActive = link.dataset.route === selectedRoute;
    link.classList.toggle("active", isActive);
    if (link.tagName === "A") {
      link.setAttribute("aria-current", isActive ? "page" : "false");
    }
  });

  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  updateCartBadge();
  wireInteractiveElements();
}

function getRouteFromHash() {
  return window.location.hash.replace("#", "") || "home";
}

window.addEventListener("hashchange", () => {
  renderPage(getRouteFromHash());
});

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

renderPage(getRouteFromHash());
