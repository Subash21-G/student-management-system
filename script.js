let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

const nameInput = document.getElementById("name");
const departmentInput = document.getElementById("department");
const emailInput = document.getElementById("email");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const tableBody = document.getElementById("studentTableBody");

// Save to localStorage
function saveToLocalStorage() {
  localStorage.setItem("students", JSON.stringify(students));
}

// Render students
function renderStudents() {
  tableBody.innerHTML = "";

  if (students.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" class="no-data">No students added yet</td>
      </tr>
    `;
    return;
  }

  students.forEach((student, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.department}</td>
      <td>${student.email}</td>
      <td>
        <button class="edit-btn" onclick="editStudent(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

// Validate form
function validateForm() {
  const name = nameInput.value.trim();
  const department = departmentInput.value.trim();
  const email = emailInput.value.trim();

  if (name === "" || department === "" || email === "") {
    alert("Please fill all fields");
    return false;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Enter valid email");
    return false;
  }

  return true;
}

// Clear form
function clearForm() {
  nameInput.value = "";
  departmentInput.value = "";
  emailInput.value = "";

  editIndex = -1;
  saveBtn.textContent = "Add Student";
  cancelBtn.style.display = "none";
}

// Add / Update student
saveBtn.addEventListener("click", function () {
  if (!validateForm()) return;

  const studentData = {
    id: editIndex === -1 ? students.length + 1 : students[editIndex].id,
    name: nameInput.value.trim(),
    department: departmentInput.value.trim(),
    email: emailInput.value.trim()
  };

  if (editIndex === -1) {
    students.push(studentData);
  } else {
    students[editIndex] = studentData;
  }

  saveToLocalStorage();
  renderStudents();
  clearForm();
});

// Cancel edit
cancelBtn.addEventListener("click", function () {
  clearForm();
});

// Edit function
function editStudent(index) {
  const student = students[index];

  nameInput.value = student.name;
  departmentInput.value = student.department;
  emailInput.value = student.email;

  editIndex = index;
  saveBtn.textContent = "Update Student";
  cancelBtn.style.display = "inline-block";
}

// Delete function
function deleteStudent(index) {
  const confirmDelete = confirm("Are you sure you want to delete?");
  if (!confirmDelete) return;

  students.splice(index, 1);

  // Reset IDs
  students = students.map((student, i) => ({
    ...student,
    id: i + 1
  }));

  saveToLocalStorage();
  renderStudents();
  clearForm();
}

// Initial render
renderStudents();