# ครัวไข่ข้น EggStation

ระบบร้านอาหารสำหรับแสดงรายการเมนู ค้นหาเมนู เพิ่มเมนูลงตะกร้า ยืนยันคำสั่งซื้อ และจัดการข้อมูลผ่านระบบผู้ดูแล พัฒนาด้วย Node.js, Express, EJS และ MongoDB

## รายละเอียดโครงงาน

**รายวิชา:** Full Stack Development

**ชื่อโครงงาน:** EggShop MongoDB Full Stack

**ชื่อระบบ:** ครัวไข่ข้น EggStation

## สมาชิกกลุ่ม

| รหัสนักศึกษา | ชื่อ - นามสกุล |
|---|---|
| 6840060624 | นายไพโรจน์ แซ่ส่ง Frontend & Responsive UI|
| 6840060616 | นายพงศกร แซ่โซ่ง Backend / REST API|
| 6840060632 | นายอนุตร ลีรัตนะกุลวงศ์ JavaScript / DOM & ระบบตะกร้า|
| 6840010635 | นายธนภัทร มัณฑะ Database (MongoDB & Mongoose)|
| 6840085139 | นายสุวัจน์ พิมประวัติ ระบบ Admin & เอกสาร / GitHub|

## ฟังก์ชันหลักของระบบ

### ฝั่งลูกค้า

- แสดงรายการเมนูจาก MongoDB
- ค้นหาเมนูด้วยชื่อและกรองตามหมวดหมู่
- ดูรายละเอียดเมนู ราคา คำอธิบาย สต็อก และรูปภาพ
- เพิ่มหรือปรับจำนวนเมนูในตะกร้า
- ตรวจสอบสต็อกก่อนยืนยันคำสั่งซื้อ
- บันทึกคำสั่งซื้อและตัดสต็อกอัตโนมัติ
- แสดงหน้าชำระหรือสั่งซื้อสำเร็จ พร้อมข้อมูลคำสั่งซื้อ

### ฝั่งผู้ดูแลระบบ

- เข้าสู่ระบบและออกจากระบบด้วยบัญชี Admin
- เพิ่ม แก้ไข ค้นหา และลบข้อมูลเมนู
- ดูรายการคำสั่งซื้อทั้งหมด
- แก้ไขคำสั่งซื้อและปรับสต็อกให้สอดคล้องกับข้อมูล
- ลบคำสั่งซื้อและคืนสต็อกเมนูอัตโนมัติ
- เข้าถึง REST API สำหรับจัดการเมนู

## เทคโนโลยีที่ใช้

| ส่วนของระบบ | เทคโนโลยี |
|---|---|
| Runtime | Node.js |
| Web Framework | Express.js |
| Template Engine | EJS |
| Database | MongoDB |
| ODM | Mongoose |
| Frontend | HTML, CSS, JavaScript, Bootstrap |
| Authentication | express-session และ bcryptjs |
| Environment Config | dotenv |

## โครงสร้างฐานข้อมูล

ระบบใช้ฐานข้อมูล MongoDB และมี Collections หลักดังนี้

### `products`

เก็บข้อมูลเมนูและสต็อกสินค้า

| Field | ประเภท | รายละเอียด |
|---|---|---|
| `name` | String | ชื่อเมนู |
| `category` | String | หมวดหมู่เมนู |
| `price` | Number | ราคาต่อจาน |
| `stock` | Number | จำนวนคงเหลือ |
| `description` | String | รายละเอียดเมนู |
| `imageUrl` | String | URL รูปภาพ |

### `orders`

เก็บข้อมูลคำสั่งซื้อ ลูกค้า และรายการเมนูที่สั่ง

| Field | ประเภท | รายละเอียด |
|---|---|---|
| `customerName` | String | ชื่อลูกค้า |
| `phone` | String | เบอร์โทรศัพท์ |
| `address` | String | ที่อยู่หรือรับที่ร้าน |
| `items` | Array | รายการเมนู รายละเอียดและจำนวน |
| `total` | Number | ยอดรวม |
| `status` | String | สถานะคำสั่งซื้อ |

### `users`

เก็บบัญชีผู้ดูแลระบบ

| Field | ประเภท | รายละเอียด |
|---|---|---|
| `email` | String | อีเมลสำหรับเข้าสู่ระบบ |
| `passwordHash` | String | รหัสผ่านที่เข้ารหัสด้วย bcrypt |
| `role` | String | สิทธิ์ผู้ใช้งาน |

## โครงสร้างโฟลเดอร์

```text
egg-shop-mongodb_Full_Stack/
├── app.js                  # จุดเริ่มต้นและตั้งค่า Express Server
├── seed.js                 # สร้างบัญชี Admin
├── routes/
│   ├── shop.js             # หน้าร้านและระบบตะกร้าสินค้า
│   ├── admin.js            # ระบบจัดการสินค้าและคำสั่งซื้อ
│   └── apiProducts.js      # REST API สำหรับเมนู
├── models/
│   ├── Product.js
│   ├── Order.js
│   └── User.js
├── middleware/
│   └── requireAdmin.js
├── utils/
│   └── validateProduct.js
├── public/
│   ├── css/
│   └── js/
└── views/
    ├── shop/
    ├── admin/
    └── partials/
```

## ความต้องการของระบบ

- Node.js เวอร์ชัน 18 หรือใหม่กว่า
- npm
- MongoDB ที่เปิดใช้งานในเครื่อง หรือ MongoDB Atlas

## การติดตั้งและใช้งาน

### 1. ติดตั้ง Dependencies

```bash
npm install
```

### 2. กำหนดค่าตัวแปรสภาพแวดล้อม

สร้างไฟล์ `.env` ที่โฟลเดอร์หลักของโปรเจกต์ แล้วกำหนดค่าต่อไปนี้

```env
MONGODB_URI=mongodb://127.0.0.1:27017/eggshop
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-this-password
SESSION_SECRET=replace-with-a-long-random-secret
PORT=3000
```

สำหรับ MongoDB Atlas ให้ใส่ Connection String ที่ได้รับจาก MongoDB Atlas ใน `MONGODB_URI`

> ไม่ควรส่งไฟล์ `.env` และข้อมูลรหัสผ่านขึ้น GitHub

### 3. สร้างบัญชีผู้ดูแลระบบ

```bash
npm run seed
```

คำสั่งนี้จะสร้างหรืออัปเดตบัญชี Admin จากค่า `ADMIN_EMAIL` และ `ADMIN_PASSWORD`

### 4. เปิดใช้งานเซิร์ฟเวอร์

```bash
npm start
```

เปิดใช้งานได้ที่:

- หน้าร้าน: `http://localhost:3000`
- หน้าเข้าสู่ระบบผู้ดูแล: `http://localhost:3000/admin/login`
- จัดการสินค้า: `http://localhost:3000/admin`

ระบบฐานข้อมูลเริ่มต้นไม่มีข้อมูลสินค้า ควรเพิ่มเมนูผ่านหน้าจัดการ Admin หรือ REST API

## REST API จัดการสินค้า

API ทั้งหมดต้องเข้าสู่ระบบผู้ดูแลระบบผ่าน session เดียวกับหน้าเว็บ

| Method | Endpoint | รายละเอียด |
|---|---|---|
| `GET` | `/api/products` | อ่านเมนูทั้งหมด รองรับ `?q=คำค้น` |
| `GET` | `/api/products/:id` | อ่านเมนูตาม MongoDB ID |
| `POST` | `/api/products` | เพิ่มเมนู |
| `PUT` | `/api/products/:id` | แก้ไขเมนู |
| `DELETE` | `/api/products/:id` | ลบเมนู |

เมนูในคำขอ `POST` และ `PUT` ใช้รูปแบบ JSON ดังนี้

```json
{
  "name": "ข้าวไข่ข้น",
  "category": "ข้าวไข่ข้น",
  "price": 50,
  "stock": 10,
  "description": "ข้าวเหนียวหอมไข่ข้น",
  "imageUrl": "https://example.com/egg-menu.jpg"
}
```

- `name`, `price`, และ `stock` เป็นข้อมูลที่จำเป็น
- `category` หากไม่ได้ระบุจะใช้ค่า `ข้าวไข่ข้น`
- `description` หากไม่ได้ระบุจะใช้ข้อความว่าง
- `imageUrl` หากไม่ได้ระบุจะใช้รูปตัวอย่างเริ่มต้น
- `POST` สำเร็จจะตอบสถานะ `201`
- ข้อมูลไม่ถูกต้องจะตอบสถานะ `400`
- ไม่พบเมนูหรือ MongoDB ID ไม่ถูกต้องจะตอบสถานะ `404`
- ไม่ได้เข้าสู่ระบบ Admin จะตอบสถานะ `401`
