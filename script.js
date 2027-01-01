
let products=[];

async function loadProducts() {
  const container=document.getElementById("products")
  container.innerHTML="<p>Loading products...</p>"

  try {
      const res= await fetch("https://fakestoreapi.com/products");
      products=await res.json();
      console.log(products.name)
      renderProducts()
  } catch (error) {
    container.innerHTML="<p>Faled to load.Check internet</p>"
    console.log(error)
  }
}

loadProducts()


let cart=JSON.parse(localStorage.getItem("cart"))||[]

function saveCart(){
    localStorage.setItem("cart",JSON.stringify(cart))
}

function addToCart(id){
    const product=products.find(p=>p.id===id)
    const exists=cart.find(item=>item.id===id);

if(exists){
    exists.qty+=1
}else{
    cart.push({...product,qty:1});
}
saveCart()
renderCart()
}

function removeFromCart(id){
    cart=cart.filter(item=>item.id!==id)
    saveCart()
    renderCart()
}

function updateQty(id,newQty){
    if(newQty<=0){
        removeFromCart(id);
        return;
    }
    const item=cart.find(i=>i.id===id);
    if(item)item.qty=newQty;
    saveCart()
    renderCart()
}

function clearCart(){
    cart=[]
    saveCart()
    renderCart()
}


function renderProducts() {
  const search = document.getElementById("search").value.toLowerCase();
  const category = document.getElementById("category").value;
  const sort = document.getElementById("sort").value;

  let filtered = products.filter(p => p.title.toLowerCase().includes(search));

  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  if (sort === "low-high") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sort === "high-low") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  document.getElementById("count").textContent = `Showing ${filtered.length} of ${products.length} products`;

  const container = document.getElementById("products");
  container.innerHTML = "";
  filtered.forEach(p => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${p.image}" />
      <h4>${p.title}</h4>
      <p>₹ ${p.price}</p>
      <p>${p.category}</p>
      <button onclick="addToCart(${p.id})">Add to Cart 🛒</button>
    `;
    container.appendChild(div);
  });
}

function clearFilters() {
  document.getElementById("search").value = "";
  document.getElementById("category").value = "all";
  document.getElementById("sort").value = "default";
  renderProducts();
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const countEl = document.getElementById("cartCount");
  const totalEl = document.getElementById("cartTotal");

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  countEl.textContent = totalItems;
  totalEl.textContent = totalPrice.toFixed(2);

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty 😢</p>";
    return;
  }

  container.innerHTML = "";
  cart.forEach(item => {
    const div = document.createElement("div");
    div.style.border = "1px solid #ccc";
    div.style.padding = "10px";
    div.style.margin = "10px 0";
    div.innerHTML = `
      <b>${item.title}</b> - ₹ ${item.price} x ${item.qty} = ₹ ${(item.price * item.qty).toFixed(2)}
      <button onclick="updateQty(${item.id}, ${item.qty - 1})">-</button>
      <span> ${item.qty} </span>
      <button onclick="updateQty(${item.id}, ${item.qty + 1})">+</button>
      <button onclick="removeFromCart(${item.id})">Remove</button>
    `;
    container.appendChild(div);
  });
}

function Checkout(){
  const msg=document.getElementById("checkout-message");
  if(cart.length===0){
    msg.innerHTML="<p>Your cart is emty! Add something first </p>"
    return;
  }
  const totalItems=cart.reduce((sum,item)=>sum + item.qty,0)
  const totalPrice=cart.reduce((sum,item)=>sum + item.price * item.qty,0)

  msg.innerHTML=`
    <h3>Thank You! Order placed</h3>
    <p>You ordered ${totalItems} items</p>
    <p>Total Paid: ${totalPrice.toFixed(2)}</p>
    <p>Your order will arrive in 3-5 days</p>
  `;

  cart=[];
  saveCart();
  renderCart()
}

renderProducts();
renderCart();