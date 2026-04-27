let products = [
  {name:"Lipstick", price:500, img:"https://via.placeholder.com/300"},
  {name:"Face Powder", price:800, img:"https://via.placeholder.com/300"}
];

let cart = [];

function displayProducts(){
  const container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach((p,i)=>{
    container.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <div style="padding:10px">
          <h3>${p.name}</h3>
          <p>KES ${p.price}</p>
          <button onclick="addToCart(${i})">Add to Cart</button>
        </div>
      </div>
    `;
  });
}

function addToCart(i){
  cart.push(products[i]);
  updateCart();
}

function updateCart(){
  let total = 0;
  const div = document.getElementById("cartItems");
  div.innerHTML = "";

  cart.forEach(item=>{
    total += item.price;
    div.innerHTML += `<p>${item.name} - ${item.price}</p>`;
  });

  document.getElementById("total").innerText = "Total: KES " + total;
}

function toggleCart(){
  const cartBox = document.getElementById("cart");
  cartBox.style.display = cartBox.style.display === "block" ? "none" : "block";
}

async function checkout(){
  const phone = prompt("Enter phone (2547XXXXXXXX)");
  const total = cart.reduce((sum, item)=>sum + item.price, 0);

  await fetch("http://localhost:5000/pay", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({ phone, amount: total })
  });

  alert("Check your phone for M-Pesa prompt");
}

displayProducts();