
const items = [
  { id: 1, name: "หนังสือเรียน", category: "หนังสือ", stock: 10 },
  { id: 2, name: "หนังสืออ้างอิง", category: "หนังสือ", stock: 5 },
  { id: 3, name: "เมาส์", category: "คอมพิวเตอร์", stock: 8 },
  { id: 4, name: "คีย์บอร์ด", category: "คอมพิวเตอร์", stock: 6 },
  { id: 5, name: "ไขควง", category: "อุปกรณ์ช่าง", stock: 12 },
  { id: 6, name: "ค้อน", category: "อุปกรณ์ช่าง", stock: 4 }
];

let requests = JSON.parse(localStorage.getItem("requests")) || [];

function showPage(page) {
  document.querySelectorAll(".page").forEach(p => {
    p.classList.add("hidden");
  });

  document.getElementById(page).classList.remove("hidden");

  if (page === "items") renderItems();
  if (page === "borrow") renderSelect();
  if (page === "history") renderHistory();
}

function renderItems(category = "") {
  const search = document.getElementById("search").value.toLowerCase();

  const filtered = items.filter(item =>
    item.name.toLowerCase().includes(search) &&
    (!category || item.category === category)
  );

  document.getElementById("itemList").innerHTML =
    filtered.map(item => `
      <div class="item">
        <h3>${item.name}</h3>
        <p>หมวดหมู่: ${item.category}</p>
        <p>คงเหลือ: ${item.stock} ชิ้น</p>
        <button onclick="selectItem(${item.id})">เลือกยืม</button>
      </div>
    `).join("");
}

function filterItems(category) {
  showPage("items");
  renderItems(category);
}

function renderSelect() {
  document.getElementById("itemSelect").innerHTML =
    items.map(item =>
      `<option value="${item.id}">${item.name} (เหลือ ${item.stock})</option>`
    ).join("");
}

function selectItem(id) {
  showPage("borrow");
  document.getElementById("itemSelect").value = id;
}

document.getElementById("borrowForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const id = Number(document.getElementById("itemSelect").value);
  const item = items.find(i => i.id === id);
  const quantity = Number(document.getElementById("quantity").value);

  if (quantity > item.stock) {
    alert("จำนวนสิ่งของไม่เพียงพอ");
    return;
  }

  const request = {
    borrower: document.getElementById("borrower").value,
    studentId: document.getElementById("studentId").value,
    item: item.name,
    quantity,
    borrowDate: document.getElementById("borrowDate").value,
    returnDate: document.getElementById("returnDate").value,
    purpose: document.getElementById("purpose").value,
    status: "รอตรวจสอบ"
  };

  requests.push(request);
  localStorage.setItem("requests", JSON.stringify(requests));

  alert("ส่งคำขอยืมเรียบร้อยแล้ว");
  this.reset();
  showPage("history");
});

function renderHistory() {
  const list = document.getElementById("historyList");

  if (requests.length === 0) {
    list.innerHTML = "<p>ยังไม่มีประวัติการยืม</p>";
    return;
  }

  list.innerHTML = requests.map(r => `
    <div class="item">
      <h3>${r.item}</h3>
      <p>ผู้ยืม: ${r.borrower}</p>
      <p>จำนวน: ${r.quantity}</p>
      <p>วันที่ยืม: ${r.borrowDate}</p>
      <p>กำหนดคืน: ${r.returnDate}</p>
      <p>สถานะ: ${r.status}</p>
    </div>
  `).join("");
}

showPage("home");
