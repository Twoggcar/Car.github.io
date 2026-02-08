const cars = [
    {
        name: "911 Carrera S",
        desc: "ยนตรกรรมสปอร์ตในตำนานที่ได้รับการพัฒนาให้สมบูรณ์แบบในทุกรายละเอียด ดีไซน์ที่ยังคงเอกลักษณ์เดิมแต่แฝงไว้ด้วยเทคโนโลยีการขับขี่ที่ล้ำหน้าที่สุด",
        price: "฿ 12,500,000",
        img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
        specs: { engine: "3.0L Flat-6 Turbo", hp: "450 HP", acc: "3.5 วินาที", fuel: "เบนซิน 95" }
    },
    {
        name: "M8 Competition",
        desc: "ความดุดันที่แฝงมาในรูปลักษณ์อันโฉบเฉี่ยว BMW M8 คือจุดสูงสุดของตระกูล M ที่มุ่งเน้นทั้งความแรงในสนามแข่งและความสะดวกสบายบนท้องถนน",
        price: "฿ 10,800,000",
        img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
        specs: { engine: "4.4L V8 TwinPower Turbo", hp: "625 HP", acc: "3.2 วินาที", fuel: "เบนซิน 95" }
    },
    {
        name: "Range Rover Autobiography",
        desc: "นิยามใหม่ของความหรูหราแบบ SUV ที่มาพร้อมความสามารถรอบด้าน ไม่ว่าจะเป็นการเดินทางในเมืองที่เงียบสงบ หรือการผจญภัยในพื้นที่ท้าทาย",
        price: "฿ 9,200,000",
        img: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=800&q=80",
        specs: { engine: "3.0L Diesel mild-hybrid", hp: "350 HP", acc: "6.1 วินาที", fuel: "ดีเซล" }
    }
];

// ฟังก์ชันเปิด Modal รายละเอียดรถ
function openCarDetail(index) {
    const car = cars[index];
    document.getElementById('modalCarTitle').innerText = car.name;
    document.getElementById('modalCarDesc').innerText = car.desc;
    document.getElementById('modalPrice').innerText = car.price;
    document.getElementById('modalCarImg').src = car.img;

    // ใส่สเปก
    document.getElementById('specEngine').innerText = car.specs.engine;
    document.getElementById('specHp').innerText = car.specs.hp;
    document.getElementById('specAcceleration').innerText = car.specs.acc;
    document.getElementById('specFuel').innerText = car.specs.fuel;

    document.getElementById('carDetailModal').style.display = 'flex';
    document.body.style.overflow = 'hidden'; // กันเลื่อนหน้าเว็บข้างหลัง
}

// ฟังก์ชันเปิด Modal ติดต่อ
function openContactModal() {
    // ปิด Modal รถก่อน (ถ้าเปิดอยู่)
    document.getElementById('carDetailModal').style.display = 'none';
    document.getElementById('contactModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// ฟังก์ชันปิด Modal
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    document.body.style.overflow = 'auto';
}

// คลิกพื้นที่ว่างข้างนอกเพื่อปิด
window.onclick = function (event) {
    if (event.target.className === 'modal-overlay') {
        event.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}