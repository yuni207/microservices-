const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let users = [];

function validateUser(data) {
  const { name, email, role } = data;

  if (!name || !email || !role) {
    return "Semua field wajib diisi";
  }

  if (typeof name !== "string" || name.length < 3 || name.length > 50) {
    return "Nama harus berupa teks dan 3-50 karakter";
  }

  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(email)) {
    return "Email tidak valid";
  }

  const validRoles = ["customer", "seller", "admin"];
  if (!validRoles.includes(role)) {
    return `Role hanya boleh: ${validRoles.join(", ")}`;
  }

  // Check email unik
  if (users.some(u => u.email === email)) {
    return "Email sudah digunakan";
  }

  return null; // valid
}

app.get('/users', (req, res) => {
  res.json({
    success: true,
    message: "Berhasil mengambil semua users",
    data: users
  });
});


app.get('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User tidak ditemukan"
    });
  }

  res.json({
    success: true,
    message: "Berhasil mengambil user",
    data: user
  });
});


app.post('/users', (req, res) => {
  const error = validateUser(req.body);
  if (error) {
    return res.status(400).json({ success: false, message: error });
  }

  const { name, email, role } = req.body;
  const id = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
  const newUser = { id, name, email, role };
  users.push(newUser);

  res.status(201).json({
    success: true,
    message: "User berhasil ditambahkan",
    data: newUser
  });
});

app.get('/', (req, res) => res.send('User service running...'));

app.listen(4000, () => console.log('User service running on port 4000'));
