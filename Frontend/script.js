let users = [];
let editIndex = null;

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const roleInput = document.getElementById("role");
const addBtn = document.getElementById("addBtn");
const userTable = document.getElementById("userTable");

// Function to display users in table
function renderTable() {
  userTable.innerHTML = "";
  users.forEach((user, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.role}</td>
      <td>
        <button class="action-btn edit" onclick="editUser(${index})">Edit</button>
        <button class="action-btn delete" onclick="deleteUser(${index})">Delete</button>
      </td>
    `;

    userTable.appendChild(row);
  });
}

// Add or Update User
addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const role = roleInput.value.trim();

  if (!name || !email || !role) {
    alert("Please fill all fields!");
    return;
  }

  if (editIndex === null) {
    // Add new user
    users.push({ name, email, role });
  } else {
    // Update existing user
    users[editIndex] = { name, email, role };
    editIndex = null;
    addBtn.textContent = "Add User";
  }

  nameInput.value = "";
  emailInput.value = "";
  roleInput.value = "";

  renderTable();
});

// Edit User
function editUser(index) {
  const user = users[index];
  nameInput.value = user.name;
  emailInput.value = user.email;
  roleInput.value = user.role;
  editIndex = index;
  addBtn.textContent = "Update User";
}

// Delete User
function deleteUser(index) {
  if (confirm("Are you sure you want to delete this user?")) {
    users.splice(index, 1);
    renderTable();
  }
}

// Initial render
renderTable();
