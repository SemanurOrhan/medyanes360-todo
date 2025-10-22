## Medyanes 360 – Görev Yöneticisi (Backend rehberi)

Bu proje Pages Router kullanan Next.js 16, Tailwind CSS 4 ve Prisma (MongoDB) ile bir görev yöneticisi (todo app) içerir. Aşağıda backend (API) katmanını çalıştırma adımları yer alır.

### 1) Ortam değişkeni
`.env` dosyası oluşturun (bkz. `.env.example`) ve MongoDB bağlantı adresinizi girin:

```
DATABASE_URL="mongodb://localhost:27017/medyanes360"
```

Atlas örneği:

```
DATABASE_URL="mongodb+srv://<user>:<pass>@cluster0.abcde.mongodb.net/medyanes360?retryWrites=true&w=majority"
```

### 2) Prisma Client üret ve şemayı uygula

```powershell
npm run prisma:generate
npm run prisma:push
```

### 3) Geliştirme sunucusu

```powershell
npm run dev
```

### 4) API uçları

- GET    `/api/todos`            -> listeleme (opsiyonel `q`, `status` query)
- POST   `/api/todos`            -> oluşturma (Zod doğrulama)
- GET    `/api/todos/:id`        -> tek kayıt
- PATCH  `/api/todos/:id`        -> güncelleme (kısmi, Zod)
- DELETE `/api/todos/:id`        -> silme

Model: `Todo { id, title, description, status, createdAt, updatedAt }`

