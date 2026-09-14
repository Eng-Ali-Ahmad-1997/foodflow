# 🍽️ FoodFlow - نظام إدارة المطاعم والمقاهي

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" />
  <img src="https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss" />
  <img src="https://img.shields.io/badge/Node.js-20+-339933?logo=nodedotjs" />
  <img src="https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript" />
  <img src="https://img.shields.io/badge/PWA-Ready-5A0FC8?logo=pwa" />
  <img src="https://img.shields.io/badge/RTL-Arabic-FF6B35" />
</p>

## 🌟 المميزات الرئيسية

### ⚡ نقاط البيع السريعة (POS)
- إضافة طلب + دفع في 3 خطوات كحد أقصى
- واجهة سريعة وبديهية
- دعم الطلبات الداخلية والسفري والتوصيل

### 🪑 إدارة الطاولات
- تقسيم المناطق (صالة، تراس، VIP)
- حالات الطاولات: فارغة/مشغولة/محجوزة/تنظيف
- QR Code لكل طاولة

### 📋 قائمة ديناميكية
- تتغير حسب توفر المكونات
- صور كبيرة وتصنيفات ملونة
- تعديلات وإضافات

### 🔔 إشعارات فورية
- WebSocket/Socket.io للتحديثات اللحظية
- إشعارات الطلبات الجديدة
- تنبيهات المخزون

### 📊 تقارير وإحصائيات
- إيرادات يومية/أسبوعية/شهرية
- أكثر الأصناف مبيعاً
- أوقات الذروة
- أداء الموظفين

### 📦 إدارة المخزون
- تتبع المكونات
- تنبيهات انخفاض المخزون
- حساب التكلفة التلقائي

### 🎁 برنامج الولاء
- نظام نقاط
- اشتراكات شهرية
- مكافآت حصرية

### 🤖 توصيات AI
- يتعلم عادات الزبون
- يقترح الطلبات المفضلة
- تحليل الأنماط

## 🚀 التشغيل السريع

### المتطلبات
- Node.js 20+
- npm أو yarn

### تثبيت المشروع

```bash
# استنساخ المستودع
git clone https://github.com/yourusername/foodflow.git
cd foodflow

# تثبيت وتشغيل الواجهة الأمامية
cd frontend
npm install
npm run dev

# في نافذة أخرى - تثبيت وتشغيل الخادم
cd ../backend
npm install
npm run dev
```

### الوصول للتطبيق
- **الواجهة الأمامية**: http://localhost:3000
- **الخادم**: http://localhost:5000
- **API Docs**: http://localhost:5000/api

## 👥 الحسابات التجريبية

| الدور | البريد الإلكتروني | كلمة المرور |
|-------|------------------|-------------|
| مدير | manager@foodflow.app | manager123 |
| كاشير | cashier@foodflow.app | cashier123 |
| طباخ | chef@foodflow.app | chef123 |
| مالك | owner@foodflow.app | owner123 |

## 🛠️ التقنيات المستخدمة

### الواجهة الأمامية
- **React 19** - إطار العمل
- **Tailwind CSS v4** - التصميم
- **Framer Motion** - الرسوم المتحركة
- **Zustand** - إدارة الحالة
- **React Query** - جلب البيانات
- **Recharts** - الرسوم البيانية
- **Socket.io Client** - الاتصال الفوري
- **QRCode.react** - إنشاء QR Codes

### الخلفية
- **Node.js + Express** - الخادم
- **Socket.io** - الاتصال الفوري
- **MongoDB + Mongoose** - قاعدة البيانات
- **JWT** - المصادقة
- **bcryptjs** - تشفير كلمات المرور

## 📱 PWA - تطبيق ويب تقدمي

- يعمل بدون إنترنت
- تثبيت على الشاشة الرئيسية
- إشعارات Push
- تحديث في الخلفية

## 🎨 التصميم

- **Dark Mode** افتراضي
- ألوان Primary: `#FF6B35`
- خلفية: `#0F0F1A`
- خطوط عربية: Tajawal + Cairo
- تصميم Bento Grid
- رسوم متحركة سلسة

## 📄 الترخيص

MIT License - مفتوح المصدر

---

<p align="center">
  صنع ب❤️ لفريق FoodFlow
</p>
