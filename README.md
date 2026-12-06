# ครัวไข่ข้น EggStation

เว็บแอปร้านอาหารสำหรับดูเมนู สั่งอาหาร และจัดการสินค้า/คำสั่งซื้อ พัฒนาด้วย Node.js, Express, EJS และ MongoDB (Mongoose)

## สมาชิกและหน้าที่

| ชื่อสมาชิก | หน้าที่รับผิดชอบ |
|---|---|
| [6840060624	ไพโรจน์ แซ่ส่ง] | [กรอกหน้าที่ เช่น Frontend, Backend, Database หรือเอกสาร] |
| [6840060616	พงศกร แซ่โซ่ง] | [กรอกหน้าที่ เช่น Frontend, Backend, Database หรือเอกสาร] |
| [6840060632	อนุตร ลีรัตนะกุลวงศ์] | [กรอกหน้าที่ เช่น Frontend, Backend, Database หรือเอกสาร] |
| [6840010635	ธนภัทร มัณฑะ] | [กรอกหน้าที่ เช่น Frontend, Backend, Database หรือเอกสาร] |
| [6840085139	สุวัจน์ พิมประวัติ] | [กรอกหน้าที่ เช่น Frontend, Backend, Database หรือเอกสาร] |

## ความสามารถ

- แสดง ค้นหา และกรองรายการเมนู
- เพิ่มสินค้าใส่ตะกร้าและส่งคำสั่งซื้อ
- Admin จัดการสินค้าและคำสั่งซื้อ
- REST API สำหรับอ่าน เพิ่ม แก้ไข และลบสินค้า โดยบันทึกข้อมูลใน MongoDB

## เทคโนโลยี

- Node.js และ Express
- EJS, HTML, CSS, Bootstrap และ JavaScript
- MongoDB และ Mongoose
- express-session สำหรับ session ของ Admin และตะกร้าสินค้า

## สิ่งที่ต้องติดตั้ง

- Node.js และ npm
- MongoDB ที่ใช้งานได้ (เช่น MongoDB ในเครื่อง หรือ MongoDB Atlas)

## ติดตั้งและเริ่มใช้งาน

1. ติดตั้ง dependencies:

   ```bash
   npm install
   ```

2. สร้างไฟล์ `.env` ที่โฟลเดอร์หลักของโปรเจกต์ โดยกำหนดค่าของ MongoDB และบัญชี Admin:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/eggshop
   ADMIN_EMAIL=admin@example.com
   ADMIN_PASSWORD=change-this-password
   SESSION_SECRET=replace-with-a-long-random-secret
   PORT=3000
   ```

   หากใช้ MongoDB Atlas ให้ใส่ connection string ของฐานข้อมูลที่ได้รับอนุญาตใน `MONGODB_URI` แทนค่าตัวอย่าง อย่า commit หรือส่งไฟล์ `.env` ขึ้น GitHub

3. สร้างหรืออัปเดตบัญชี Admin ใน MongoDB:

   ```bash
   npm run seed
   ```

4. เปิดเว็บ:

   ```bash
   npm start
   ```

5. เปิด `http://localhost:3000` สำหรับหน้าร้าน หรือ `http://localhost:3000/admin/login` เพื่อล็อกอิน Admin แล้วเพิ่มสินค้า

> สคริปต์ seed สร้างบัญชี Admin เท่านั้น ไม่ได้เพิ่มข้อมูลสินค้า หากฐานข้อมูลยังไม่มีสินค้า ให้เพิ่มจากหน้าจัดการ Admin

## REST API สินค้า

ทุก endpoint ต้องล็อกอิน Admin และใช้ session เดียวกับเว็บ เมื่อไม่ได้ล็อกอิน API จะตอบ `401 Unauthorized`

| Method | Endpoint | รายละเอียด |
|---|---|---|
| `GET` | `/api/products` | อ่านสินค้าทั้งหมด รองรับ `?q=คำค้น` เพื่อค้นหาชื่อหรือหมวดหมู่ |
| `GET` | `/api/products/:id` | อ่านสินค้าตาม MongoDB ID |
| `POST` | `/api/products` | เพิ่มสินค้า |
| `PUT` | `/api/products/:id` | แก้ไขสินค้าตาม MongoDB ID |
| `DELETE` | `/api/products/:id` | ลบสินค้าตาม MongoDB ID |

ข้อมูลสินค้าในคำขอ `POST` และ `PUT` ใช้ JSON รูปแบบนี้:

```json
{
  "name": "ข้าวไข่ข้น",
  "category": "ข้าวไข่ข้น",
  "price": 50,
  "stock": 10,
  "description": "เมนูไข่ข้น",
  "imageUrl": "https://example.com/egg-menu.jpg"
}
```

ข้อมูลหลักประกอบด้วย `name`, `category`, `price`, `stock`, `description` และ `imageUrl` คำตอบสำเร็จเป็น JSON; หากข้อมูลไม่ถูกต้องจะได้ `400` และหากไม่พบสินค้าหรือ ID ไม่ถูกต้องจะได้ `404`
