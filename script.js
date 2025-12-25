let users = JSON.parse(localStorage.getItem("users") || "{}");
let bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

function login(event) {
  event.preventDefault();
  const role = document.getElementById("role").value;
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (role === "admin" && password === "ADMIN123") {
    window.location.href = "admin.html";
  } else if (role === "student") {
    if (users[username] && users[username].password === password) {
      localStorage.setItem("currentUser", username);
      window.location.href = "registration.html";
    } else {
      alert("Invalid student username or password.");
    }
  } else {
    alert("Invalid login details.");
  }
}

function registerBooking(event) {
  event.preventDefault();
  const name = document.getElementById("studentName").value.trim();
  const dob = document.getElementById("dob").value;
  const time = document.getElementById("time").value;
  const book = document.getElementById("books").value;

  bookings.push({ name, dob, time, book });
  localStorage.setItem("bookings", JSON.stringify(bookings));
  window.location.href = "submitted.html";
}

document.addEventListener("DOMContentLoaded", () => {
  const createForm = document.getElementById("createForm");
  if (createForm) {
    createForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("newUsername").value.trim();
      const pass = document.getElementById("newPassword").value.trim();
      const dob = document.getElementById("dob").value;

      if (users[name]) {
        alert("Username already exists.");
        return;
      }

      users[name] = { password: pass, dob: dob };
      localStorage.setItem("users", JSON.stringify(users));
      alert("Account created! You can now log in.");
      window.location.href = "index.html";
    });
  }
});
