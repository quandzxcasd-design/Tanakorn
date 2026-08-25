// ข้อมูลร้านอาหารและเมนู 10 ร้านในลำปาง
const restaurantsData = [
    { id: 1, name: "OmasGarten Homestay",menus: ["ก๋วยเตี๋ยวบะหมี่แห้ง","สลัดผักรวม"] },
    { id: 2, name: "เรือนแพ ลำปาง",menus: ["ปอเปี๊ยกลาบหมูเมือง"] },
    { id: 3, name: "The Riverside Lampang",menus: ["ยำปลาแห้ง","เนื้อย่าง"] },
    { id: 4, name: "ก๋วยเตี๋ยวป้าแอ๋ว",menus: ["ก๋วยเตี๋ยวเนื้อลวก","เส้นเล็กแห้งเครื่องไทย"] },
    { id: 5, name: "Hug Lampang Cafe",menus: ["ข้าวหมูกระเทียมไข่ดาว","ผัดกระเพราทะเล"] },
    { id: 6, name: "Taanclean - ทานคลีน ลำปาง",menus: ["สลัดสุขภาพ"] },
    { id: 7, name: "ร้านอาหารชาติสมบรูณ์",menus: ["ผัดไทยเส้นยำกุ้ง"] },
    { id: 8, name: "ป ประทีป ก๋วยเตี๋ยวเรือ​ นะ... ลำปาง",menus: ["ก๋วยเตี๋ยวเรือ"] },
    { id: 9, name: "ร้านอาหารเสือป่าลำปาง",menus: ["ผัดกระเพรา"] },
    { id: 10, name: "เกี๋ยวเตี๋ยวบ้านฟ่อน สูตรย่าต่อน สาขา1",menus: ["ก๋วยเตี้ยวลูกชิ้น", "เส้นเล็กน้ำตก", "ลูกชินเนื้อลวก"] }
];

// Function 1: สุ่มร้านอาหารและเมนู ( Random System )
function getRandomRestaurantAndMenu() {
    const randomRestIndex = Math.floor(Math.random() * restaurantsData.length);
    const selectedRest = restaurantsData[randomRestIndex];

    const randomMenuIndex = Math.floor(Math.random() * selectedRest.menus.length);
    const selectedMenu = selectedRest.menus[randomMenuIndex];

    const resultBox = document.getElementById("randomResult");
    if (resultBox) {
        resultBox.innerHTML = `
            <div class="alert alert-success mt-3 animate__animated animate__fadeIn">
                <h4 class="alert-heading">🎉 ร้านที่คุณสุ่มได้: <strong>${selectedRest.name}</strong></h4>
                <p class="mb-1">🏞️ <strong>บรรยากาศ/วิว:</strong> ${selectedRest.view}</p>
                <hr>
                <p class="mb-0">🍽️ <strong>เมนูแนะนำที่ต้องสั่ง:</strong> <span class="badge bg-warning text-dark fs-6">${selectedMenu}</span></p>
            </div>
        `;
    }
}

// Function 2: ค้นหาร้านอาหารในหน้า รายการร้าน
function filterRestaurants() {
    const keyword = document.getElementById("searchInput").value.toLowerCase();
    const cards = document.querySelectorAll(".restaurant-card");

    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(keyword)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// Function 3: บันทึก/ส่งฟอร์มติดต่อ (Contact Form Handler)
function handleContactSubmit(event) {
    event.preventDefault();
    const name = document.getElementById("nameInput").value;
    const email = document.getElementById("emailInput").value;
    const message = document.getElementById("messageInput").value;

    if (name && email && message) {
        const statusBox = document.getElementById("formStatus");
        statusBox.innerHTML = `
            <div class="alert alert-info">
                ขอบคุณครับคุณ <strong>${name}</strong> ทางทีมงานได้รับการติดต่อเรียบร้อยแล้ว!
            </div>
        `;
        document.getElementById("contactForm").reset();
    }
}

function calculateBudget() {
  const total = parseFloat(document.getElementById("totalAmount").value);
  const people = parseInt(document.getElementById("peopleCount").value);

  if (isNaN(total) || isNaN(people) || people <= 0 || total < 0) {
    document.getElementById("calc-result").innerText = "กรุณากรอกตัวเลขที่ถูกต้อง!";
    return;
  }

  const perPerson = (total / people).toFixed(2);
  document.getElementById("calc-result").innerText = `ค่าอาหารเฉลี่ยคนละ: ${perPerson} บาท`;
}

// Function 4: แสดงเวลาปัจจุบันบน Footer
function updateCurrentTime() {
    const timeElement = document.getElementById("clockDisplay");
    if (timeElement) {
        const now = new Date();
        timeElement.textContent = "เวลาปัจจุบัน: " + now.toLocaleTimeString('th-TH');
    }
}
setInterval(updateCurrentTime, 1000);