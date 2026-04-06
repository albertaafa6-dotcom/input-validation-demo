# Input Validation Demo — Express.js

Praktikum Input Validation menggunakan Node.js dan Express.js.

## Struktur Folder

```
input-validation-demo/
├── middleware/
│   └── validateRegister.js   # Validation middleware (Step 4)
├── index.js                  # Express server & route (Step 2)
├── package.json
└── README.md
```

## Cara Menjalankan

```bash
npm install
node index.js
```

Server berjalan di: `http://localhost:3000`

---

## API Endpoint

### POST /register

Menerima data registrasi user dan memvalidasi input sebelum diproses.

**Request Body (JSON):**

| Field    | Type   | Rules                          |
|----------|--------|--------------------------------|
| name     | string | Required                       |
| email    | string | Required, format valid         |
| password | string | Required, minimal 8 karakter   |

---

## Testing dengan Postman (Step 5)

Buka Postman → New Request → Method: **POST** → URL: `http://localhost:3000/register`

Pilih tab **Body → raw → JSON**

---

### Skenario 1: Missing Fields (Field Kosong)

```json
{}
```

**Expected Response — 400 Bad Request:**
```json
{
  "success": false,
  "message": "Invalid input data",
  "errors": [
    "Name is required",
    "Email is required",
    "Password is required"
  ]
}
```

---

### Skenario 2: Invalid Email Format

```json
{
  "name": "Afa",
  "email": "bukan-email",
  "password": "password123"
}
```

**Expected Response — 400 Bad Request:**
```json
{
  "success": false,
  "message": "Invalid input data",
  "errors": [
    "Email format is not valid"
  ]
}
```

---

### Skenario 3: Password Terlalu Pendek

```json
{
  "name": "Afa",
  "email": "afa@example.com",
  "password": "123"
}
```

**Expected Response — 400 Bad Request:**
```json
{
  "success": false,
  "message": "Invalid input data",
  "errors": [
    "Password must be at least 8 characters long"
  ]
}
```

---

### Skenario 4: Valid Input

```json
{
  "name": "Afa",
  "email": "afa@example.com",
  "password": "password123"
}
```

**Expected Response — 201 Created:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "name": "Afa",
    "email": "afa@example.com"
  }
}
```

---

## HTTP Status Codes yang Digunakan

| Kode | Kondisi                            |
|------|------------------------------------|
| 201  | Registrasi berhasil                |
| 400  | Input tidak valid (gagal validasi) |
