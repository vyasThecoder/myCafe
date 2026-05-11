const menuItems = [
  // Fries
  { name: "Plain Fries", price: "₹80" },
  { name: "Peri Peri Fries", price: "₹100" },
  { name: "Tandoori Fries", price: "₹100" },
  { name: "Cheese Mayo Fries", price: "₹140" },
  { name: "Pizza Baked Fries", price: "₹160" },
  { name: "Cheese Ball", price: "₹160" },

  // Maggi
  { name: "Plain Maggi", price: "₹70" },
  { name: "Veg Double Masala Maggi", price: "₹100" },
  { name: "Veg Schezwan Maggi", price: "₹100" },
  { name: "Veg Tandoori Maggi", price: "₹100" },
  { name: "Veg Punjabi Tadka Maggi", price: "₹100" },
  { name: "Cheese Corn Maggi", price: "₹100" },
  { name: "Chinese Maggi", price: "₹120" },

  // Pasta
  { name: "White Sauce Pasta", price: "₹180" },
  { name: "Red Sauce Pasta", price: "₹180" },
  { name: "Mix Sauce Pasta", price: "₹200" },
  { name: "Cheese Corn Pasta", price: "₹200" },
  { name: "Spaghetti Alfredo Pasta", price: "₹200" },
  { name: "Spaghetti Aglio Olio Pasta", price: "₹200" },
  { name: "Baked Spaghetti Pasta", price: "₹220" },
  { name: "Baked Pasta", price: "₹220" },
  { name: "Creamy Mushroom Spaghetti", price: "₹220" },

  // Chinese
  { name: "Veg Hakka Noodles", price: "₹140" },
  { name: "Veg Noodles", price: "₹160" },
  { name: "Schezwan Noodles", price: "₹160" },
  { name: "Honey Chilly Potato", price: "₹180" },
  { name: "Manchurian", price: "₹180" },
  { name: "Chilly Paneer", price: "₹180" },
  { name: "Chilly Mushroom", price: "₹200" },
  { name: "Crispy Corn", price: "₹160" },

  // Jain Food
  { name: "Sandwich", price: "₹100" },
  { name: "Pizza", price: "₹180" },
  { name: "Pasta", price: "₹180" },
  { name: "Cheese Toast", price: "₹130" },
  { name: "Pav Bhaji", price: "₹120" },
  { name: "Paneer Burger", price: "₹120" },

  // Fresh Pizzas
  { name: "Cheese Yummy Pizza", price: "₹160 / ₹200" },
  { name: "CTC Pizza", price: "₹160 / ₹200" },
  { name: "Peppy Paneer Pizza", price: "₹180 / ₹220" },
  { name: "Farm Fresh Pizza", price: "₹180 / ₹220" },
  { name: "Spicy Taka Tak Pizza", price: "₹180 / ₹220" },
  { name: "Spicy Gold Pizza", price: "₹180 / ₹220" },
  { name: "Capsicum & Corn Pizza", price: "₹180 / ₹220" },
  { name: "Cheese Corn Pizza", price: "₹180 / ₹220" },
  { name: "Paneer Tikka Pizza", price: "₹180 / ₹220" },
  { name: "Five Cheese Pizza", price: "₹220 / ₹260" },
  { name: "Cheese Blanket Pizza", price: "₹300 / ₹340" },

  // Special Items
  { name: "Calzone", price: "₹100" },
  { name: "Burcizza", price: "₹100" },
];

const popularItems = [
  "Peri Peri Fries",
  "White Sauce Pasta",
  "Spicy Paneer Pizza",
  "Honey Chilly Potato",
  "Paneer Burger",
  "Cheese Blanket Pizza",
];

const galleryImages = [
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?q=80&w=1200&auto=format&fit=crop",
];

const menuContainer = document.getElementById("menuContainer");

const popularMenuContainer = document.getElementById("popularMenuContainer");

menuItems.forEach((item) => {
  const card = `
        <div class="menu-card bg-zinc-900 border border-zinc-800 hover:border-yellow-400/50 p-8 rounded-[30px] duration-300">

          <div class="flex items-center justify-between mb-6 gap-4">
            <h3 class="text-2xl font-bold">${item.name}</h3>
            <span class="text-yellow-400 font-black text-xl whitespace-nowrap">${item.price}</span>
          </div>

          <p class="text-gray-400 leading-relaxed mb-6">
            Premium quality ingredients with cafe-style presentation.
          </p>

          <button class="w-full bg-yellow-400 text-black py-3 rounded-xl font-bold hover:scale-105 duration-300">
            Order Now
          </button>

        </div>
      `;

  menuContainer.innerHTML += card;

  if (popularItems.includes(item.name)) {
    popularMenuContainer.innerHTML += card;
  }
});

const gallerySection = document.getElementById("gallerySection");

galleryImages.forEach((image) => {
  gallerySection.innerHTML += `
   <div class="overflow-hidden rounded-[30px]">
          <img
            src="${image}"
            class="gallery-img duration-500 h-[350px] w-full object-cover"
            alt="Gallery"
          />
        </div>
  `;
});

const exploreMenuBtn = document.querySelectorAll(".exploreMenuBtn");
const fullMenuSection = document.getElementById("fullMenuSection");
const closeMenuBtn = document.getElementById("closeMenuBtn");

exploreMenuBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    fullMenuSection.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  });
});

closeMenuBtn.addEventListener("click", () => {
  fullMenuSection.classList.add("hidden");
  document.body.style.overflow = "auto";
});

const visitCafeBtn = document.getElementById("visitCafeBtn");

const locationSection = document.getElementById("locationSection");
const closeLocationBtn = document.getElementById("closeLocationBtn");

visitCafeBtn.addEventListener("click", () => {
  locationSection.classList.remove("hidden");
  document.body.style.overflow = "hidden";
});

closeLocationBtn.addEventListener("click", () => {
  locationSection.classList.add("hidden");
  document.body.style.overflow = "auto";
});
