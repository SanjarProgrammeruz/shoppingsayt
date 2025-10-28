    let prodacts = JSON.parse(localStorage.getItem("main")) || []

   
  localStorage.setItem("products",JSON.stringify(prodacts))
    if (localStorage.getItem("loggedIn") !== "true") {
    window.location = "login.html"; // agar kirmagan bo‘lsa, login sahifaga qaytaradi
  }

const modal = document.getElementById("loginModal");
document.getElementById("loginBtn").onclick = () => modal.classList.add("active");
function closeModal() { modal.classList.remove("active"); }
 let username = "sanjar"
 let parol = "1234"
function login() {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
 if(user==username || pass==parol){
    window.location.href="./adminka.html"
  alert ("xush kelibsiz")

 } else{
    alert("togri kiriting")
 }
 

  closeModal();
}
function draw(){
    let s=``
    for(let i=0;i<prodacts.length;i++){
         let p = prodacts[i]
        s+=`<div class="card">
            <img src="${p.img}" alt="${p.name}">
            <div class="card-content">
              <h3>${p.name}</h3>
              <div class="price">${p.price}</div>
              <button onclick="addToCart('${p.name}')">Savatga</button>
            </div>
          </div>`

  }
  document.querySelector(".prodacts").innerHTML=s
      console.log(s)
}

draw()




// === SAVAT (CART) FUNKSIYALARI ===
const cartBtn = document.querySelector(".header-buttons button:first-child");
const cartModal = document.getElementById("cartModal");
const cartItemsDiv = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");

let cart = JSON.parse(localStorage.getItem("cart")) || [];


cartBtn.onclick = () => {
  drawCart();
  cartModal.classList.add("active");
};


window.onclick = (e) => {
  if (e.target === cartModal) cartModal.classList.remove("active");
};


function addToCart(name) {
  let prod = prodacts.find(p => p.name === name);
  if (!prod) return alert("Mahsulot topilmadi!");

  cart.push(prod);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

}


function drawCart() {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>Savat bo‘sh.</p>";
    return;
  }

  let html = "";
  for (let i = 0; i < cart.length; i++) {
    let p = cart[i];
    html += `
      <div class="cart-item" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
        <span>${p.name}</span>
        <b>${p.price}</b>
        <button onclick="removeFromCart(${i})">❌</button>
      </div>
    `;
  }
  cartItemsDiv.innerHTML = html;
}

function removeFromCart(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  drawCart();
  updateCartCount();
}


function updateCartCount() {
  cartCount.textContent = cart.length;
  cartCount.style.display = cart.length > 0 ? "inline-block" : "none";
}


updateCartCount();


function doSearch() {
  let query = document.getElementById("search-input").value.trim().toLowerCase();
  let allProducts = JSON.parse(localStorage.getItem("products")) || [];

 
  if (!query) {
    prodacts = allProducts;
    draw();
    return;
  }


  let result = allProducts.filter(p => 
    p.name.toLowerCase().includes(query)
  );

  prodacts = result;
  draw();
}












