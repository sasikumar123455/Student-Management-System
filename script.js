// ======================================
// Student Management System
// Part 3 (Tasks 1 - 6)
// ======================================

// Array to store student records
let students = JSON.parse(localStorage.getItem("students")) || [];

// Selected index for updating
let selectedIndex = -1;

// Generate Unique ID
function generateID() {
    return "STU" + Date.now();
}

// Input Elements
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const mobileInput = document.getElementById("mobile");

const tableBody = document.getElementById("tableBody");

// ======================================
// Validation
// ======================================

function validateForm() {

    let isValid = true;

    document.querySelectorAll("input").forEach(input => {
        input.classList.remove("invalid");
    });

    // Name
    if (
        nameInput.value.trim() === "" ||
        !/^[A-Za-z ]+$/.test(nameInput.value)
    ) {
        nameInput.classList.add("invalid");
        isValid = false;
    }

    // Age
    if (
        ageInput.value === "" ||
        Number(ageInput.value) <= 18
    ) {
        ageInput.classList.add("invalid");
        isValid = false;
    }

    // Email
    if (
        emailInput.value.trim() === "" ||
        !emailInput.value.includes("@")
    ) {
        emailInput.classList.add("invalid");
        isValid = false;
    }

    // Course
    if (courseInput.value.trim() === "") {
        courseInput.classList.add("invalid");
        isValid = false;
    }

    // Mobile
    if (
        !/^[0-9]{10}$/.test(mobileInput.value)
    ) {
        mobileInput.classList.add("invalid");
        isValid = false;
    }

    return isValid;
}

// ======================================
// Clear Form
// ======================================

function clearForm() {

    nameInput.value = "";
    ageInput.value = "";
    emailInput.value = "";
    courseInput.value = "";
    mobileInput.value = "";

    selectedIndex = -1;

}

// ======================================
// Save Local Storage
// ======================================

function saveData() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

}

// ======================================
// Success Message
// ======================================

function showMessage(message) {

    const div = document.createElement("div");

    div.className = "success";

    div.innerText = message;

    document.querySelector(".container").prepend(div);

    setTimeout(() => {

        div.remove();

    }, 2000);

}

// ======================================
// Display Table
// ======================================

function displayStudents(data = students) {

    tableBody.innerHTML = "";

    data.forEach((student, index) => {

        tableBody.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>${student.id}</td>

            <td>${student.name}</td>

            <td>${student.age}</td>

            <td>${student.email}</td>

            <td>${student.course}</td>

            <td>${student.mobile}</td>

            <td>

                <button
                    class="editBtn"
                    onclick="editStudent(${index})">
                    Edit
                </button>

                <button
                    class="deleteBtn"
                    onclick="deleteStudent(${index})">
                    Delete
                </button>

            </td>

        </tr>

        `;

    });

    document.getElementById("totalStudents").innerHTML =
        "Total Students : " + students.length;

}

// ======================================
// Add Student
// ======================================

document
    .getElementById("addBtn")
    .addEventListener("click", () => {

        if (!validateForm()) {

            alert("Please Enter Valid Data");

            return;

        }

        let student = {

            id: generateID(),

            name: nameInput.value,

            age: ageInput.value,

            email: emailInput.value,

            course: courseInput.value,

            mobile: mobileInput.value

        };

        students.push(student);

        saveData();

        displayStudents();

        clearForm();

        showMessage("Student Added Successfully");

    });

// ======================================
// Edit Student
// ======================================

function editStudent(index) {

    selectedIndex = index;

    let student = students[index];

    nameInput.value = student.name;

    ageInput.value = student.age;

    emailInput.value = student.email;

    courseInput.value = student.course;

    mobileInput.value = student.mobile;

}

// ======================================
// Update Student
// ======================================

document
    .getElementById("updateBtn")
    .addEventListener("click", () => {

        if (selectedIndex == -1) {

            alert("Select a Student");

            return;

        }

        if (!validateForm()) {

            return;

        }

        students[selectedIndex].name = nameInput.value;
        students[selectedIndex].age = ageInput.value;
        students[selectedIndex].email = emailInput.value;
        students[selectedIndex].course = courseInput.value;
        students[selectedIndex].mobile = mobileInput.value;

        saveData();

        displayStudents();

        clearForm();

        showMessage("Student Updated Successfully");

    });

// ======================================
// Delete Student
// ======================================

function deleteStudent(index) {

    if (confirm("Are you sure you want to delete this record?")) {

        students.splice(index, 1);

        saveData();

        displayStudents();

        showMessage("Student Deleted Successfully");

    }

}

// ======================================
// Reset Button
// ======================================

document
    .getElementById("resetBtn")
    .addEventListener("click", clearForm);

// ======================================
// Load Data
// ======================================

displayStudents();







// ======================================
// PART 4 (Tasks 7 - 15)
// ======================================

// ======================================
// Search Student
// ======================================

const searchInput = document.getElementById("search");

searchInput.addEventListener("keyup", function () {

    let keyword = searchInput.value.toLowerCase();

    let filteredStudents = students.filter(student =>

        student.name.toLowerCase().includes(keyword) ||

        student.course.toLowerCase().includes(keyword) ||

        student.mobile.includes(keyword)

    );

    displayStudents(filteredStudents);

});

// ======================================
// Sort Students
// ======================================

const sort = document.getElementById("sort");

sort.addEventListener("change", function () {

    let value = this.value;

    if (value === "name") {

        students.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

    }

    if (value === "age") {

        students.sort((a, b) =>
            Number(a.age) - Number(b.age)
        );

    }

    saveData();

    displayStudents();

});

// ======================================
// Live Date and Time
// ======================================

function showDateTime() {

    let now = new Date();

    document.getElementById("dateTime").innerHTML =
        now.toLocaleString();

}

showDateTime();

setInterval(showDateTime, 1000);

// ======================================
// Dark Mode
// ======================================

const darkBtn = document.getElementById("darkBtn");

// Load saved mode
if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    darkBtn.innerHTML = "Light Mode";

}

darkBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        darkBtn.innerHTML = "Light Mode";

    } else {

        localStorage.setItem("theme", "light");

        darkBtn.innerHTML = "Dark Mode";

    }

});

// ======================================
// Press Enter to Add Student
// ======================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        document.getElementById("addBtn").click();

    }

});

// ======================================
// Clear Invalid Highlight
// ======================================

document.querySelectorAll("input").forEach(input => {

    input.addEventListener("input", function () {

        this.classList.remove("invalid");

    });

});

// ======================================
// Mobile Number Validation
// ======================================

mobileInput.addEventListener("input", function () {

    this.value = this.value.replace(/\D/g, "");

    if (this.value.length > 10) {

        this.value = this.value.slice(0, 10);

    }

});

// ======================================
// Name Validation
// ======================================

nameInput.addEventListener("input", function () {

    this.value = this.value.replace(/[^A-Za-z ]/g, "");

});

// ======================================
// Course Formatting
// ======================================

courseInput.addEventListener("input", function () {

    this.value =
        this.value.charAt(0).toUpperCase() +
        this.value.slice(1);

});

// ======================================
// Email Formatting
// ======================================

emailInput.addEventListener("blur", function () {

    this.value = this.value.trim().toLowerCase();

});

// ======================================
// Display Total Students
// ======================================

function updateStudentCount() {

    document.getElementById("totalStudents").innerHTML =
        "Total Students : " + students.length;

}

updateStudentCount();

// ======================================
// Prevent Empty Spaces
// ======================================

[nameInput, emailInput, courseInput].forEach(input => {

    input.addEventListener("blur", function () {

        this.value = this.value.trim();

    });

});

// ======================================
// Reload Table on Page Load
// ======================================

window.onload = function () {

    displayStudents();

    updateStudentCount();

};