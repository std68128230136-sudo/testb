const products = [
  {id:1,name:"ผ้าไหมอยุธยา",price:450,description:"ผ้าไหมทอมือ ลวดลายสวยงาม",images:["images/product1.jpg"],additional:["วัสดุ: ไหม 100%","ขนาด: 150x50 ซม."]},
  {id:2,name:"ทองม้วนกรอบ",price:120,description:"ขนมไทยโบราณกรอบอร่อย",images:["images/product2.jpg"],additional:["ส่วนผสม: แป้งสาลี น้ำตาล ไข่"]},
  {id:3,name:"ชากุหลาบอยุธยา",price:250,description:"ชากุหลาบอบแห้ง หอมอ่อนๆ",images:["images/product3.jpg"],additional:["บรรจุ: 50 กรัม/ถุง"]},
  {id:4,name:"เครื่องเคลือบลายทอง",price:350,description:"เครื่องปั้นดินเผา ลายทองสวยงาม",images:["images/product4.jpg"],additional:["วัสดุ: ดินเผา"]},
  {id:5,name:"หัตถกรรมไม้สัก",price:500,description:"งานแกะสลักไม้สักโบราณ",images:["images/product5.jpg"],additional:["วัสดุ: ไม้สัก"]},
  {id:6,name:"น้ำมันมะพร้าวสกัดเย็น",price:180,description:"น้ำมันมะพร้าว 100% สำหรับอาหารและผิว",images:["images/product6.jpg"],additional:["ปริมาณ: 200 มล."]},
  {id:7,name:"ข้าวเกรียบอยุธยา",price:90,description:"ข้าวเกรียบกรอบทำมือ",images:["images/product7.jpg"],additional:["น้ำหนัก: 200 กรัม"]},
  {id:8,name:"กระเป๋าผ้าทอมือ",price:350,description:"กระเป๋าผ้าไหม+ผ้าฝ้ายทอมือ",images:["images/product8.jpg"],additional:["ขนาด: 30x25x10 ซม."]},
  {id:9,name:"เครื่องประดับเงินช่างทองอยุธยา",price:650,description:"แหวน/สร้อย/ต่างหู ลวดลายไทย",images:["images/product9.jpg"],additional:["วัสดุ: เงิน 92.5%"]},
  {id:10,name:"หมอนผ้าไหมปักลายไทย",price:400,description:"หมอนปักลายไทยสวยงาม",images:["images/product10.jpg"],additional:["ขนาด: 40x40 ซม."]}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ฟังก์ชันเพิ่มสินค้าลงตะกร้า (เก็บแค่ชื่อและราคา)
function addToCart(name, price){
  cart.push({name, price}); 
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(name + " ถูกเพิ่มลงตะกร้าแล้ว!");
}

function updateCartCount(){
  const el = document.getElementById("cart-count");
  if(el) el.textContent = cart.length;
}

// โหลดรายละเอียดสินค้า (หน้า Product Detail ยังคงมีรูปภาพปกติ)
function loadProductDetail(){
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("product"));
  const product = products.find(p => p.id === id);
  if(!product) return;

  document.querySelector(".details h2").textContent = product.name;
  document.querySelector(".details .price").textContent = "ราคา: " + product.price + " บาท";
  document.querySelector(".details .description").textContent = product.description;

  const mainImg = document.getElementById("main-image");
  if(mainImg) mainImg.src = product.images[0];

  const btn = document.querySelector(".details button");
  if(btn) btn.onclick = () => addToCart(product.name, product.price);
}

// ฟังก์ชันแสดงรายการตะกร้าสินค้า (แสดงเฉพาะชื่อ ราคา และที่อยู่)
function renderCart(){
  const cartItemsDiv = document.getElementById("cart-items");
  if(!cartItemsDiv) return;
  
  cartItemsDiv.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p style='text-align:center; padding: 20px; color: #888;'>ตะกร้าสินค้าว่างเปล่า</p>";
  } else {
    cart.forEach((item, index) => {
      total += item.price;
      const div = document.createElement("div");
      div.className = "cart-item";
      
      // แสดงเฉพาะ ชื่อสินค้า ราคา และปุ่มลบ
      div.innerHTML = `
        <div style="flex-grow: 1;">
          <h4 style="margin: 0; font-size: 16px;">${item.name}</h4>
          <span style="color: #ff6600;">${item.price} บาท</span>
        </div>
        <button onclick="removeFromCart(${index})" style="background:#ff4d4d; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;">ลบ</button>
      `;
      
      div.style = "display:flex; align-items:center; padding:15px; border-bottom:1px solid #eee;";
      cartItemsDiv.appendChild(div);
    });

    // ส่วนของที่อยู่จัดส่ง (เพิ่มลงไปท้ายรายการสินค้า)
    const addressDiv = document.createElement("div");
    addressDiv.style = "padding: 20px; background: #f9f9f9; border-radius: 8px; margin-top: 20px;";
    addressDiv.innerHTML = `
      <h3 style="margin-top: 0;">ที่อยู่จัดส่ง</h3>
      <textarea id="customer-address" placeholder="กรอกชื่อ-นามสกุล เบอร์โทร และที่อยู่จัดส่งที่นี่..." style="width: 100%; height: 80px; padding: 10px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;"></textarea>
    `;
    cartItemsDiv.appendChild(addressDiv);
  }

  const totalEl = document.getElementById("cart-total");
  if(totalEl) totalEl.textContent = "ราคารวมทั้งหมด: " + total + " บาท";
}

// ฟังก์ชันลบสินค้า
function removeFromCart(index){
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

// ฟังก์ชันยืนยันการสั่งซื้อ
function checkout(){
  const address = document.getElementById("customer-address")?.value;
  
  if(cart.length === 0) return alert("กรุณาเลือกสินค้าก่อน");
  if(!address || address.trim() === "") return alert("กรุณากรอกที่อยู่จัดส่ง");

  alert("รับทราบ! ข้อมูลจะถูกส่งไปยังระบบการสั่งซื้อ\nขอบคุณสำหรับการสั่งซื้อครับ!");
  
  // ล้างตะกร้าหลังสั่งซื้อ
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  if(document.querySelector(".details h2")) loadProductDetail();
  if(document.getElementById("cart-items")) renderCart();
});