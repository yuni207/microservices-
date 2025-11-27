const baseUrl = 'http://localhost:4000'; // karena kita expose user-service ke host:4000

async function fetchUsers() {
  try {
    const res = await fetch(`${baseUrl}/users`);
    const data = await res.json();
    populateTable(data.data || []); // Sesuai format response server
  } catch (err) {
    console.error(err);
    alert('Gagal mengambil user. Pastikan service berjalan.');
  }
}

function populateTable(users) {
  const tbody = document.querySelector('#userTable'); // id userTable sesuai HTML
  tbody.innerHTML = '';
  users.forEach(u => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${u.id}</td><td>${u.name}</td><td>${u.email}</td><td>${u.role}</td>`;
    tbody.appendChild(tr);
  });
}

document.getElementById('userForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const role = document.getElementById('role').value;

  const msgEl = document.getElementById('formMsg');
  msgEl.innerHTML = '';

  // Validasi sederhana
  if (!name || !email || !role) {
    msgEl.innerHTML = `<div class="text-danger">Semua field wajib diisi.</div>`;
    return;
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    msgEl.innerHTML = `<div class="text-danger">Email tidak valid.</div>`;
    return;
  }

  try {
    const res = await fetch(`${baseUrl}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, role })
    });

    const result = await res.json();

    if (!res.ok) {
      msgEl.innerHTML = `<div class="text-danger">Error: ${result.message || res.statusText}</div>`;
      return;
    }

    msgEl.innerHTML = `<div class="text-success">User ${result.data.name} ditambahkan (id ${result.data.id}).</div>`;

    // reset form
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('role').value = 'customer';

    // update table (fetch ulang)
    fetchUsers();
  } catch (err) {
    console.error(err);
    msgEl.innerHTML = `<div class="text-danger">Gagal menyimpan user.</div>`;
  }
});

// init
fetchUsers();
