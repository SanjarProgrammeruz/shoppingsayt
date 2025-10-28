
const addModal = document.getElementById("addModal");
document.getElementById("addBtn").onclick = () => addModal.classList.add("active");
function closeAdd() { addModal.classList.remove("active"); }


function saveProduct() {
  let name = document.getElementById("prodName").value.trim();
  let price = document.getElementById("prodPrice").value.trim();
  let img = document.getElementById("prodImg").value.trim();

  if (!name || !price || !img) return alert("Barcha maydonlarni to‘ldiring!");

  let prodacts = JSON.parse(localStorage.getItem("main")) || [];
  prodacts.push({ name, price, img });
  localStorage.setItem("main", JSON.stringify(prodacts));

  alert(" Mahsulot muvaffaqiyatli qo‘shildi!");
  closeAdd();

  
  if (typeof draw === "function") draw();
}

function deleteProduct(index) {
  let prodacts = JSON.parse(localStorage.getItem("main")) || [];
  prodacts.splice(index, 1);
  localStorage.setItem("main", JSON.stringify(prodacts));
  drawTable();
}

function drawAdminTable() {
  let prodacts = JSON.parse(localStorage.getItem("main")) || [];
  let tbody = "";

  prodacts.forEach((p, i) => {
    tbody += `
      <tr>
        <td>${i + 1}</td>
        <td><img src="${p.img}" alt="${p.name}" width="60"></td>
        <td>${p.name}</td>
        <td>${p.price}</td>
        <td><button onclick="deleteProduct(${i})">O‘chirish</button></td>

      </tr>
    `;
  });

  document.querySelector("tbody").innerHTML = tbody;
}

drawAdminTable();
function deleteProduct(index) {
  let prodacts = JSON.parse(localStorage.getItem("main")) || [];
  if (!confirm("Ushbu mahsulotni o‘chirmoqchimisiz?")) return;
  prodacts.splice(index, 1);
  localStorage.setItem("main", JSON.stringify(prodacts));
  drawAdminTable();
}
