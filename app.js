// ---------- Catalogue ----------
// Prices and variants are placeholders: replace with real ones before launch.
const CARD_VARIANTS = [
  { id: "single", label: "Single card", price: 3.5 },
  { id: "pack4", label: "Pack of 4", price: 12 },
];
const PRINT_VARIANTS = [
  { id: "a4", label: "A4 print", price: 25 },
  { id: "a3", label: "A3 print", price: 40 },
  { id: "a3f", label: "A3 framed", price: 95 },
];

const CARD_DETAILS = [
  "A6 card on textured 300gsm watercolour board",
  "Blank inside for your own message",
  "Recycled kraft envelope, compostable sleeve",
];
const PRINT_DETAILS = [
  "Giclée print on 310gsm cotton rag paper",
  "Signed by the artist",
  "Frames in natural oak with a white mount",
];

const products = [
  { id: "boot-house", title: "The Boot House", type: "card", img: "images/card-boot-house.jpg", tags: ["new"], desc: "A tiny cottage tucked inside a well-worn walking boot, with lavender and wildflowers all around." },
  { id: "the-world", title: "The World", type: "card", img: "images/card-the-world.jpg", tags: [], desc: "Feet up on the dashboard and the whole map ahead. For travellers, leavers and new adventures." },
  { id: "wilderness", title: "Into the Wilderness", type: "card", img: "images/card-wilderness.jpg", tags: ["bestseller"], desc: "The view from the tent: campfire smoke, tall pines and a mug of something hot." },
  { id: "rock-a-poodle", title: "Rock-a-Poodle-Doo!", type: "card", img: "images/card-rock.jpg", tags: [], desc: "A very pink poodle meets an unimpressed cockerel. Good for birthdays and dog lovers." },
  { id: "secret-garden", title: "The Secret Garden", type: "card", img: "images/card-garden.jpg", tags: [], desc: "A walled garden in full summer bloom, painted in loose watercolour." },
  { id: "alresford-ford", title: "Alresford Ford", type: "card", img: "images/card-alresford-ford.jpg", tags: ["new"], desc: "The ford in the Hampshire chalk-stream town of Alresford, where I grew up nearby." },
  { id: "santa", title: "Santa's Coming", type: "card", img: "images/card-santa.jpg", tags: ["seasonal", "new"], desc: "Christmas card with a festive watercolour Father Christmas." },
  { id: "southwold-card", title: "Southwold", type: "card", img: "images/card-southwold.jpg", tags: [], desc: "Beach huts and seaside sky on the Suffolk coast." },
  { id: "st-james-card", title: "St James's Place", type: "card", img: "images/card-st-james.jpg", tags: [], desc: "A pretty Southwold terrace in soft pastel colours." },
  { id: "veg-patch", title: "Veg Patch", type: "card", img: "images/card-veg.jpg", tags: [], desc: "Garden-fresh vegetables. For growers, cooks and allotment heroes." },

  { id: "peckham-ducks", title: "Peckham Rye Ducks", type: "print", img: "images/print-peckham-ducks.jpg", tags: ["local", "bestseller"], desc: "Feeding the ducks on Peckham Rye. A South East London favourite." },
  { id: "southwold-print", title: "St James's Place, Southwold", type: "print", img: "images/print-southwold-framed.jpg", tags: ["bestseller"], desc: "Shown framed. Southwold's colourful cottages in watercolour." },
  { id: "lordship-lane", title: "Lordship Lane", type: "print", img: "images/print-lordship-lane.jpg", tags: ["local"], desc: "The bustle of East Dulwich's high street in pen and watercolour." },
  { id: "the-lordship", title: "The Lordship", type: "print", img: "images/print-the-lordship.jpg", tags: ["local"], desc: "The much-loved Dulwich pub, painted from life." },
  { id: "kings-arms", title: "The Kings Arms", type: "print", img: "images/print-kings-arms.jpg", tags: ["local", "new"], desc: "A characterful local pub, painted in watercolour." },
  { id: "cherry-tree", title: "The Cherry Tree", type: "print", img: "images/print-cherry-tree.jpg", tags: ["local"], desc: "Blossom season outside a favourite South London local." },
  { id: "picture-palace", title: "Picture Palace", type: "print", img: "images/print-picture-palace.jpg", tags: ["local"], desc: "A grand old cinema front, all signage and evening light." },
  { id: "southwold-pier", title: "Southwold Pier", type: "print", img: "images/print-southwold-pier.jpg", tags: [], desc: "The pier stretching out into the North Sea on a bright day." },
  { id: "mighty-oaks", title: "Mighty Oaks", type: "print", img: "images/print-mighty-oaks.jpg", tags: [], desc: "Ancient oak trees in summer leaf." },
  { id: "frog", title: "The Frog", type: "print", img: "images/print-frog.jpg", tags: [], desc: "A small green friend, painted in fine detail." },
  { id: "bunny-wreath", title: "Bunny Wreath", type: "print", img: "images/print-bunny-wreath.jpg", tags: [], desc: "A rabbit in a ring of spring flowers. Lovely for a nursery." },
  { id: "aperol", title: "Aperol Spritz", type: "print", img: "images/print-aperol.jpg", tags: [], desc: "Summer in a glass. For the kitchen or the home bar." },
  { id: "cocktails", title: "Cocktail Hour", type: "print", img: "images/print-cocktails.jpg", tags: [], desc: "A line-up of favourite cocktails in jewel colours." },
  { id: "summer-veg", title: "Summer Veg", type: "print", img: "images/print-summer-veg.jpg", tags: [], desc: "A harvest of summer vegetables, fresh from the plot." },
];

products.forEach((p, i) => {
  p.order = i;
  p.variants = p.type === "card" ? CARD_VARIANTS : PRINT_VARIANTS;
  p.details = p.type === "card" ? CARD_DETAILS : PRINT_DETAILS;
  p.from = Math.min(...p.variants.map(v => v.price));
});

const FREE_SHIP = 30;
const SHIP_COST = 3.95;
const gbp = n => "£" + n.toFixed(2);
const $ = s => document.querySelector(s);

// ---------- Shop grid ----------
let filter = "all";
let sort = "featured";

function renderGrid() {
  let list = products.filter(p =>
    filter === "all" ? true :
    filter === "card" || filter === "print" ? p.type === filter :
    p.tags.includes(filter));
  const sorters = {
    featured: (a, b) => a.order - b.order,
    low: (a, b) => a.from - b.from || a.order - b.order,
    high: (a, b) => b.from - a.from || a.order - b.order,
    az: (a, b) => a.title.localeCompare(b.title),
  };
  list.sort(sorters[sort]);

  $("#productGrid").innerHTML = list.length ? list.map((p, i) => {
    const badge = p.tags.includes("new") ? '<span class="badge clay">New</span>'
      : p.tags.includes("bestseller") ? '<span class="badge">Bestseller</span>' : "";
    return `
    <article class="product" data-id="${p.id}" style="animation-delay:${Math.min(i, 12) * 40}ms">
      <div class="product-media">
        <img src="${p.img}" alt="${p.title}, ${p.type === "card" ? "greeting card" : "art print"}" loading="lazy">
        ${badge}
        <button class="quick-add" data-quick="${p.id}">Quick add · ${gbp(p.from)}</button>
      </div>
      <div class="product-info">
        <div><h3>${p.title}</h3><p>${p.type === "card" ? "Greeting card" : "Art print"}</p></div>
        <span class="product-price">${p.variants.length > 1 ? "from " : ""}${gbp(p.from)}</span>
      </div>
    </article>`;
  }).join("") : '<p class="empty">Nothing here yet. Try another filter.</p>';
}

function setFilter(f) {
  filter = f;
  document.querySelectorAll("#filters .chip").forEach(c => c.classList.toggle("active", c.dataset.filter === f));
  renderGrid();
}

$("#filters").addEventListener("click", e => {
  const b = e.target.closest(".chip");
  if (b) setFilter(b.dataset.filter);
});
$("#sort").addEventListener("change", e => { sort = e.target.value; renderGrid(); });
document.querySelectorAll("[data-jump]").forEach(a =>
  a.addEventListener("click", () => setFilter(a.dataset.jump)));

$("#productGrid").addEventListener("click", e => {
  const quick = e.target.closest("[data-quick]");
  if (quick) {
    e.stopPropagation();
    const p = products.find(x => x.id === quick.dataset.quick);
    addToCart(p, p.variants[0], 1);
    return;
  }
  const card = e.target.closest(".product");
  if (card) openProduct(card.dataset.id);
});

// ---------- Product modal ----------
let current = null, currentVariant = null;
const modal = $("#productModal");

function openProduct(id) {
  current = products.find(p => p.id === id);
  currentVariant = current.variants[0];
  $("#pmImg").src = current.img;
  $("#pmImg").alt = current.title;
  $("#pmType").textContent = current.type === "card" ? "Greeting card" : "Fine art print";
  $("#pmTitle").textContent = current.title;
  $("#pmDesc").textContent = current.desc;
  $("#pmQty").value = 1;
  $("#pmDetails").innerHTML = current.details.map(d => `<li>${d}</li>`).join("");
  $("#pmOptions").innerHTML = current.variants.map((v, i) =>
    `<button class="chip ${i === 0 ? "active" : ""}" data-variant="${v.id}">${v.label} · ${gbp(v.price)}</button>`).join("");
  updateModalPrice();
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modal.querySelector(".icon-close").focus();
}
function closeProduct() {
  modal.hidden = true;
  document.body.style.overflow = "";
}
function updateModalPrice() {
  $("#pmPrice").textContent = gbp(currentVariant.price);
}
$("#pmOptions").addEventListener("click", e => {
  const b = e.target.closest("[data-variant]");
  if (!b) return;
  currentVariant = current.variants.find(v => v.id === b.dataset.variant);
  $("#pmOptions").querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === b));
  updateModalPrice();
});
modal.addEventListener("click", e => {
  if (e.target.closest("[data-close]")) closeProduct();
  const q = e.target.closest("[data-q]");
  if (q) {
    const input = $("#pmQty");
    input.value = Math.max(1, (parseInt(input.value, 10) || 1) + Number(q.dataset.q));
  }
});
$("#pmAdd").addEventListener("click", () => {
  const qty = Math.max(1, parseInt($("#pmQty").value, 10) || 1);
  addToCart(current, currentVariant, qty);
  closeProduct();
  openCart();
});

// ---------- Cart ----------
const CART_KEY = "jk-cart-v1";
let cart = [];
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { cart = []; }
// Drop anything no longer in the catalogue
cart = cart.filter(l => products.some(p => p.id === l.pid && p.variants.some(v => v.id === l.vid)));

const lineKey = (pid, vid) => pid + ":" + vid;
const save = () => localStorage.setItem(CART_KEY, JSON.stringify(cart));

function addToCart(p, v, qty) {
  const key = lineKey(p.id, v.id);
  const line = cart.find(l => lineKey(l.pid, l.vid) === key);
  if (line) line.qty += qty; else cart.push({ pid: p.id, vid: v.id, qty });
  save();
  renderCart();
  toast(`Added ${p.title} (${v.label}) to your basket`);
  const c = $("#cartCount");
  c.classList.add("bump");
  setTimeout(() => c.classList.remove("bump"), 200);
}

function lineInfo(l) {
  const p = products.find(x => x.id === l.pid);
  const v = p.variants.find(x => x.id === l.vid);
  return { p, v, total: v.price * l.qty };
}

function renderCart() {
  const count = cart.reduce((n, l) => n + l.qty, 0);
  const subtotal = cart.reduce((s, l) => s + lineInfo(l).total, 0);
  const shipping = subtotal === 0 ? 0 : subtotal >= FREE_SHIP ? 0 : SHIP_COST;

  $("#cartCount").textContent = count;
  $("#cartSubtotal").textContent = gbp(subtotal);
  $("#cartShipping").textContent = subtotal === 0 ? "–" : shipping === 0 ? "Free" : gbp(shipping);
  $("#cartTotal").textContent = gbp(subtotal + shipping);
  $("#checkoutBtn").disabled = count === 0;

  const left = FREE_SHIP - subtotal;
  $("#shipMsg").innerHTML = left > 0
    ? `You're <strong>${gbp(left)}</strong> away from free UK delivery`
    : "You've unlocked <strong>free UK delivery</strong>";
  $("#shipFill").style.width = Math.min(100, (subtotal / FREE_SHIP) * 100) + "%";

  $("#cartItems").innerHTML = cart.length ? cart.map(l => {
    const { p, v, total } = lineInfo(l);
    const key = lineKey(l.pid, l.vid);
    return `
    <li class="cart-item">
      <img src="${p.img}" alt="">
      <div>
        <h4>${p.title}</h4>
        <small>${v.label} · ${gbp(v.price)}</small>
        <div class="qty">
          <button data-dec="${key}" aria-label="Decrease">−</button>
          <span>${l.qty}</span>
          <button data-inc="${key}" aria-label="Increase">+</button>
        </div>
        <button class="remove" data-remove="${key}">Remove</button>
      </div>
      <span class="line-price">${gbp(total)}</span>
    </li>`;
  }).join("") : `<li class="cart-empty"><p>Your basket is empty.</p><a href="#shop" class="btn btn-ghost" data-close-cart>Browse the shop</a></li>`;
}

$("#cartItems").addEventListener("click", e => {
  const t = e.target.closest("button");
  if (!t) return;
  const find = k => cart.find(l => lineKey(l.pid, l.vid) === k);
  if (t.dataset.inc) find(t.dataset.inc).qty++;
  if (t.dataset.dec) {
    const l = find(t.dataset.dec);
    l.qty--;
    if (l.qty < 1) cart = cart.filter(x => x !== l);
  }
  if (t.dataset.remove) cart = cart.filter(l => lineKey(l.pid, l.vid) !== t.dataset.remove);
  save();
  renderCart();
});

const drawer = $("#cartDrawer");
function openCart() { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; }
function closeCart() { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
$("#cartOpen").addEventListener("click", openCart);
drawer.addEventListener("click", e => { if (e.target.closest("[data-close-cart]")) closeCart(); });

$("#checkoutBtn").addEventListener("click", () => {
  // Hook point: send `cart` to Stripe Checkout / Shopify Buy Button / Snipcart here.
  toast("Checkout isn't connected yet. Hook up a payment provider in app.js.");
});

document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (!modal.hidden) closeProduct();
  else if (drawer.classList.contains("open")) closeCart();
});

// ---------- Misc ----------
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

$("#newsForm").addEventListener("submit", e => {
  e.preventDefault();
  $("#newsForm").hidden = true;
  $("#newsThanks").hidden = false;
});

$("#year").textContent = new Date().getFullYear();

renderGrid();
renderCart();
