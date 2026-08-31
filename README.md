# 🚀 Event Management API

RESTful API متكامل ونظام تواصل لحظي (Real-time) لإدارة الفعاليات والمؤتمرات، مصمم باستخدام **Node.js, Express, MongoDB, و Socket.io**.

---

## 📋 المميزات الأساسية (Features)

1. **إدارة المستخدمين والصلاحيات (Authentication & RBAC):**
   - تسجيل الحسابات وتسجيل الدخول مع تشفير كلمة المرور باستخدام `bcryptjs`.
   - التوثيق والصلاحيات بواسطة `JWT`.
   - أدوار المستخدمين: `user` (مستخدم عادي)، `organizer` (منظم فعاليات)، `admin` (مدير النظام).

2. **إدارة الفعاليات (Events Management):**
   - إنشاء، تعديل، وحذف الفعاليات (للمنظمين والمدراء فقط).
   - البحث عن الفعاليات بالكلمات المفتاحية (`title`, `description`, `location`).
   - تصفية الفعاليات حسب التصنيف (`Category`) أو النطاق الزمني (`startDate`, `endDate`).
   - دعم التصفح المقسّم صفحات (`Pagination`).

3. **الحجز والسعة الإستيعابية (Registrations):**
   - إمكانية الحجز في الفعاليات وإلغاء الحجز.
   - التحقق اللحظي من السعة الإستيعابية المتاحة لمنع الحجز الزائد (`Overbooking`).

4. **التحديثات اللحظية والإشعارات (Real-Time WebSockets):**
   - إرسال الإعلانات والرسائل اللحظية للمشاركين في فعالية معينة عبر غرف `Socket.io`.
   - حفظ سجل الرسائل الإعلانية في قاعدة البيانات (`Message Model`).

5. **التوثيق والاختبارات (Docs & Testing):**
   - توثيق تفاعلي كامل للـ API باستخدام **Swagger UI**.
   - اختبارات تكاملية جاهزة باستخدام **Jest** و **Supertest**.
   - معالجة مركزية للأخطاء والتحقق من البيانات (`express-validator`).

---

## 🛠️ التقنيات المستخدمة (Tech Stack)

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose ORM
- **Real-Time:** Socket.io
- **Authentication:** JSON Web Tokens (JWT), Bcrypt.js
- **Validation:** Express-Validator
- **Documentation:** Swagger UI Express
- **Testing:** Jest, Supertest

---

## 📁 هيكل المشروع (Project Structure)

```text
event-management-api/
├── src/
│   ├── config/
│   │   └── db.js                 # الاتصال بقاعدة البيانات MongoDB
│   ├── controllers/              # منطق التحكم للروابط (Controllers)
│   ├── middleware/               # Auth, Validation, Error Handler
│   ├── models/                   # المخططات (User, Event, Category, Registration, Message)
│   ├── routes/                   # مسارات الـ API
│   ├── sockets/                  # إعدادات وأحداث Socket.io
│   ├── seed.js                   # سكربت إضافة بيانات تجريبية
│   ├── server.js                 # نقطة البداية وتشغيل السيرفر
│   └── swagger.json              # ملف توثيق OpenAPI/Swagger
├── tests/
│   └── auth.test.js              # اختبارات المسارات
├── .env.example                  # المتغيرات البيئية النموذجية
├── package.json
└── README.md
```

---

## ⚙️ طريقة التشغيل والتهيئة (Setup & Installation)

### 1. تثبيت الحزم (Install Dependencies)
```bash
npm install
```

### 2. إعداد المتغيرات البيئية (Environment Variables)
قم بإنشاء ملف `.env` بناءً على `.env.example`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/event_db
JWT_SECRET=super_secret_jwt_key_12345
NODE_ENV=development
```

### 3. إضافة بيانات تجريبية (Seed Data)
```bash
npm run seed
```

### 4. تشغيل السيرفر (Run Server)
- **وضع التطوير (Development):**
  ```bash
  npm run dev
  ```
- **وضع الإنتاج (Production):**
  ```bash
  npm start
  ```

### 5. تشغيل الاختبارات (Run Tests)
```bash
npm test
```

---

## 📖 توثيق الـ API (Swagger Documentation)

بعد تشغيل السيرفر، يمكنك تصفح واختبار جميع مسارات الـ API مباشرة من المتصفح عبر الرابط:
👉 **`http://localhost:5000/api-docs`**

---

## 🔗 مسارات الـ API الرئيسية (API Endpoints)

| Route | Method | Access | Description |
|---|---|---|---|
| `/api/auth/register` | `POST` | Public | تسجيل حساب جديد |
| `/api/auth/login` | `POST` | Public | تسجيل الدخول والحصول على Token |
| `/api/auth/me` | `GET` | Private | جلب بيانات المستخدم الحالي |
| `/api/events` | `GET` | Public | عرض الفعاليات مع البحث والتصفية |
| `/api/events` | `POST` | Organizer/Admin | إنشاء فعالية جديدة |
| `/api/events/:id` | `GET` | Public | تفاصيل فعالية معينة المقاعد المتاحة |
| `/api/events/:id` | `PUT` / `DELETE` | Organizer/Admin | تعديل أو حذف فعالية |
| `/api/events/:eventId/register` | `POST` | Private | الحجز في فعالية |
| `/api/events/:eventId/cancel` | `POST` | Private | إلغاء الحجز في فعالية |
| `/api/registrations/my-registrations` | `GET` | Private | عرض حجوزات المستخدم |
| `/api/categories` | `GET` / `POST` | Public / Admin | عرض وإضافة التصنيفات |

---

## 🔌 أحداث الـ WebSockets (Socket.io)

- **`joinEventRoom`**: للانضمام لغرفة الفعالية (`{ eventId }`).
- **`leaveEventRoom`**: للمغادرة من غرفة الفعالية (`{ eventId }`).
- **`sendAnnouncement`**: لإرسال إعلان/رسالة لحظية (`{ eventId, senderId, text }`).
- **`newAnnouncement`**: الاستماع للرسائل والإعلانات الجديدة القادمة من السيرفر.
