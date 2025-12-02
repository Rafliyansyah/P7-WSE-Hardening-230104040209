# 🌐 UTS Web Service Engineering 20251

## 📘 Identitas Mahasiswa
- **Nama:** Raflyansyah Ismail  
- **NIM:** 230104040209  
- **Kelas:** TI23A  
- **Mata Kuliah:** Web Service Engineering  
- **Dosen Pengampu:** Muhayat, M.IT  
- **Tanggal:** 10 November 2025  

---

## 🧩 Deskripsi Proyek
Proyek ini merupakan implementasi **RESTful API** menggunakan **Node.js** dan **Express.js** untuk memenuhi tugas **Ujian Tengah Semester (UTS)** pada mata kuliah *Web Service Engineering*.  
Resource yang digunakan berdasarkan digit akhir NIM adalah **`tasks`**, yang merepresentasikan data tugas dengan field utama:

| Field | Tipe Data | Deskripsi |
|-------|------------|-----------|
| `id` | Number | ID unik tugas |
| `title` | String | Judul atau nama tugas |
| `deadline` | String (YYYY-MM-DD) | Tenggat waktu tugas |
| `status` | String | Status tugas (`pending` / `done`) |

---

## 🏗️ Teknologi yang Digunakan
- **Node.js**
- **Express.js**
- **Postman** (untuk pengujian API)
- **Nodemon** (auto-restart server)
- **Visual Studio Code**

---

## 📁 Struktur Folder

```

UTS-WSE-230104040209/
│
├── app.js
├── package.json
├── package-lock.json
│
├── controllers/
│   └── tasksController.js
│
├── routes/
│   └── tasksRoutes.js
│
├── data/
│   └── tasks.js
│
├── screenshots/
│   ├── get-all.png
│   ├── get-by-id.png
│   ├── post.png
│   ├── post-validation-error.png
│   ├── put.png
│   ├── delete.png
│   └── info.png
│
└── README.md

````

---

## ⚙️ Cara Menjalankan Proyek
1. Buka folder proyek di **VS Code**.  
2. Buka terminal, lalu jalankan:
   ```bash
   npm install
   npm run dev
````

3. Akses API di browser atau Postman:
   [http://localhost:3000/api/tasks](http://localhost:3000/api/tasks)

---

## 🌐 Daftar Endpoint RESTful API

| Method | Endpoint         | Deskripsi                  | Status Code     |
| ------ | ---------------- | -------------------------- | --------------- |
| GET    | `/api/tasks`     | Ambil semua data tugas     | 200             |
| GET    | `/api/tasks/:id` | Ambil data berdasarkan ID  | 200 / 404       |
| POST   | `/api/tasks`     | Tambah data baru           | 201 / 400       |
| PUT    | `/api/tasks/:id` | Update data berdasarkan ID | 200 / 400 / 404 |
| DELETE | `/api/tasks/:id` | Hapus data                 | 204 / 404       |
| GET    | `/api/info`      | Informasi API              | 200             |

---

## 🧠 Contoh Body JSON (POST / PUT)

```json
{
  "title": "Belajar REST API",
  "deadline": "2025-11-25",
  "status": "pending"
}
```

---

## 📸 Screenshot Hasil Uji di Postman

### 1️⃣ GET Semua Data

![GET All](screenshots/get-all.png)

### 2️⃣ GET Berdasarkan ID

![GET By ID](screenshots/get-by-id.png)

### 3️⃣ POST Data Baru

![POST Task](screenshots/post.png)

### ⚠️ POST Validation Error (Field 'title' kosong)

![POST Validation Error](screenshots/post-validation-error.png)

> Contoh hasil validasi ketika field `title` tidak diisi.
> API memberikan response dengan status `400 Bad Request` dan pesan error:
> `"Field 'title' wajib diisi"`

### 4️⃣ PUT Update Data

![PUT Task](screenshots/put.png)

### 5️⃣ DELETE Data

![DELETE Task](screenshots/delete.png)

### 6️⃣ INFO Endpoint

![INFO API](screenshots/info.png)

````

---

## ✨ Penjelasan Perbaikan

| Bagian | Perbaikan | Alasan |
|--------|------------|--------|
| Struktur Folder | Dimasukkan ke dalam blok kode (``` ... ```) | Supaya tampil seperti pohon folder rapi |
| Blok JSON | Ditutup dengan ``` di bawahnya | Di versi kamu tadi bloknya belum ditutup, jadi bagian bawahnya ikut ke dalam blok |
| Link API | Dibuat `[teks](url)` | Agar bisa diklik langsung di preview |
| Path Gambar | Diganti dari `./screenshots/...` ke `screenshots/...` | Lebih stabil di Windows & VS Code |
| Spasi antar bagian | Ditambah baris kosong (`Enter`) | Biar ada jarak antar judul dan konten |
| Screenshot tambahan | Tambahkan `post-validation-error.png` di struktur folder | Biar sesuai sama hasil tesmu di Postman |