# دليل مذاكرة المشروع — Premium Stays

## 1. الفكرة في دقيقتين

التطبيق عبارة عن موقع حجز فنادق وإقامات تجريبية. الـ Frontend مبني باستخدام HTML للهيكل، CSS للتصميم، وJavaScript للتفاعل. الـ Backend عبارة عن Express على Node.js. البيانات محفوظة في MongoDB، وMongoose يحدد شكل البيانات ويتيح التعامل معها.

المسار الطبيعي للبيانات هو:
```
Browser → fetch('/api/stays') → Express route → Mongoose → MongoDB
Browser ← JSON response ← Express ← result from MongoDB
```

## 2. Phase 1 — ابدأ بالـ Frontend

- `frontend/index.html`: هيكل Landing Page من الـ Figma: Hero، About، Featured Cards، Services، FAQ، Reviews، Locations، Contact، Footer.
- `css/style.css`: ألوان التصميم في CSS variables، Flexbox للمحاذاة، Grid للكروت، media queries للشاشات الصغيرة.
- `js/common.js`: دالة `applyTheme()` تغير `data-theme` على عنصر HTML. المتصفح يحتفظ بالاختيار في localStorage، وليس في قاعدة البيانات.
- `details` و`summary` عناصر HTML أصلية للـ FAQ. لا نحتاج مكتبة خارجية.
- `js/home.js`: تحميل Featured Stays وLocations من API؛ تشغيل أزرار المراجعات والأماكن.
- `stays.html`: عرض الفنادق واختيار نوع الفندق.
- `details.html`: تفاصيل فندق بعينه.
- `booking.html`: Form طلب حجز.
- `manage.html`: Form وجدول للإضافة والتعديل والحذف وعرض الحجوزات.

## 3. Phase 2 — الملفات الأساسية

- `backend/models/Stay.js`: Schema لمجموعة الفنادق. مثل `name` required و`price` رقم موجب. الـ type محصور في أربع قيم.
- `backend/models/Booking.js`: Schema للحجز. الحجز فيه `stay` ObjectId مرتبط بفندق، واسم الضيف والبريد والتواريخ والعدد.
- `backend/data.js`: عشر إقامات تجريبية؛ مصدر بيانات الـ seed فقط وليس مصدر العرض في الواجهة.
- `backend/seed.js`: يفتح اتصال MongoDB، يضيف الفنادق الناقصة ثم يقفل الاتصال.
- `backend/server.js`: يفتح الاتصال بقاعدة البيانات، يعرّف جميع الـ routes، ويعرض frontend باستخدام express.static.
- `package.json`: أسماء المكتبات والـ npm scripts. `npm install` يثبت المكتبات، `npm run seed` يضيف البيانات و`npm run dev` يشغل السيرفر.

## 4. أهم كود ممكن تتسأل فيه

### الـ GET
```js
app.get('/api/stays', async (req, res) => {
  const filter = {};
  // بعد التحقق من نوع الفندق
  if (req.query.type) filter.type = req.query.type;
  res.json(await Stay.find(filter));
});
```
الكود هنا مثال مبسط للفهم. التنفيذ الفعلي فيه validation وفلتر featured وترتيب.
`req.query` يقرأ القيمة بعد علامة ?، و`Stay.find` يجيب المستندات المطابقة. `res.json` يبعت البيانات للـ Browser.

### الـ Details
`details.html?id=...` فيها id جاي من اللينك. JavaScript يقرأه بـ URLSearchParams، ثم يبعث GET /api/stays/:id. السيرفر يقرأ `req.params.id`، ويتأكد من صيغة ObjectId، ثم يبحث بـ findById.

### الـ POST
الـ Manage form يحول القيم إلى Object باستخدام FormData، ثم JSON.stringify، ويرسل POST. السيرفر يستقبل البيانات في req.body وينادي Stay.create. Mongoose يراجع الحقول المطلوبة ويحفظ المستند. 201 تعني Created.

### الـ PUT والـ DELETE
PUT يستخدم findByIdAndUpdate، مع new:true ليرجع النسخة الجديدة وrunValidators:true لتطبيق Validation. DELETE يستخدم findByIdAndDelete. لو الـ ID صحيح شكلاً لكن غير موجود نرجع 404.

### الـ Booking
الـ Frontend يرسل stay ID واسم الضيف وبريده وتاريخ الوصول والمغادرة وعدد الضيوف. السيرفر يتحقق أن الفندق موجود، التواريخ منطقية والعدد في حدود السعة. بعدها Booking.create يحفظ الطلب. الـ GET /api/bookings يعرض الطلبات في الـ Manage page.

### الـ Error handling
- 400: البيانات ناقصة أو ID شكله غلط أو validation failed.
- 404: الـ ID صحيح شكلاً لكن الفندق مش موجود.
- 500: خطأ غير متوقع في السيرفر.
- Express 5 يرسل أخطاء async تلقائياً للـ error middleware.

## 5. أسئلة المناقشة وإجاباتها

| السؤال | إجابة مختصرة |
|---|---|
| الفرق بين HTML وCSS وJS؟ | الهيكل، الشكل، والتفاعل. |
| ما هو DOM؟ | تمثيل عناصر صفحة HTML داخل المتصفح، ويمكن تعديلها من JS. |
| لماذا استخدمنا fetch؟ | لإرسال HTTP requests للـ API واستقبال JSON من غير إعادة تحميل الصفحة. |
| لماذا async/await؟ | انتظار نتيجة عملية غير فورية، مثل fetch أو استعلام قاعدة البيانات. |
| ما الفرق بين params وquery وbody؟ | params جزء من URL، query بعد ?، body بيانات POST أو PUT. |
| ما هو CRUD؟ | Create, Read, Update, Delete: POST, GET, PUT, DELETE. |
| لماذا MongoDB؟ | تخزن البيانات في Documents داخل Collections وتحتفظ بها بعد توقف السيرفر. |
| ما وظيفة Mongoose؟ | ربط Node.js بـ MongoDB وتعريف Schema وValidation وإجراء الاستعلامات. |
| ما وظيفة seed؟ | إضافة بيانات تجريبية أولية للعرض. |
| أين محفوظ الثيم؟ | في localStorage في المتصفح وليس MongoDB. |
| لماذا لا نرفع .env؟ | حتى لا نرفع الأسرار مثل connection string. |
| لماذا لا نرفع node_modules؟ | npm install يعيد تثبيتها من package.json والـ lock file. |
| لماذا نستخدم encodeURIComponent؟ | لترميز قيمة ID أو filter عند تركيب URL. |
| لماذا نستخدم escapeHtml؟ | لعرض بيانات الـ API كنص بدل تفسيرها كـ HTML عند بناء الكروت. |
| هل يوجد دفع أو Login؟ | لا، المطلوب نظام عرض وحجز تجريبي وCRUD، وليس نظام إنتاج حقيقي. |

## 6. توزيع مذاكرة مقترح لـ 7 أشخاص

1. Landing HTML: فهم كل Section وعلاقته بالـ Figma.
2. CSS وTheme: فهم CSS variables وGrid/Flex وResponsive.
3. Listing وDetails: فهم GET وFilter وURL parameters.
4. Booking: فهم FormData والتحقق من التواريخ وPOST.
5. Database: فهم الـ Schema والـ required fields والـ seed.
6. Backend API: فهم Express routes والـ CRUD وأكواد الحالة.
7. Manage + Testing + README: شرح الوضع بين Add/Edit، تحديث الجدول، Delete وتجربة النظام.

لازم كل شخص يقدر يشرح الـ flow العام بالإضافة للجزء اللي عمله.

## 7. عرض عملي للمناقشة

1. شغل MongoDB ثم `npm run dev` وافتح localhost:3000.
2. بدّل Light/Dark؛ افتح الـ FAQ وجرّب أزرار السلايدر.
3. افتح Explore stays وفلتر Hotel ثم افتح التفاصيل.
4. احجز إقامة ببيانات تجريبية وتواريخ مستقبلية.
5. افتح Manage وتأكد إن الحجز ظهر.
6. أضف إقامة، عدّل سعرها، ثم احذفها.
7. أوقف السيرفر وشغله مرة تانية وتأكد إن الحجز ما زال موجوداً.
8. افتح /api/stays في المتصفح لعرض JSON، و/api/stays/not-an-id لرؤية رسالة 400.
