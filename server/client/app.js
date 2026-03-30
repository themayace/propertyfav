const API = "http://localhost:3000";

window.onload = function () {
  const token = localStorage.getItem("token");

  // Redirect to login if not logged in
  if (window.location.pathname.includes("dashboard") && !token) {
    window.location = "login.html";
    return;
  }

  // Load favourites if dashboard exists
  if (document.getElementById("list")) {
    loadFavs();
  }
};

async function register() {
  try {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${API}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    alert(data.message || data.error);
  } catch (err) {
    alert("Registration failed");
  }
}

async function login() {
  try {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      alert("Login successful ✅");
      window.location = "dashboard.html";
    } else {
      alert(data.error || "Login failed");
    }
  } catch (err) {
    alert("Server error during login");
  }
}

async function loadFavs() {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API}/favourites`, {
      headers: { Authorization: "Bearer " + token },
    });

    const data = await res.json();
    const list = document.getElementById("list");
    list.innerHTML = "";

    if (data.length === 0) {
      const empty = document.createElement("li");
      empty.innerText = "No favourites yet!";
      empty.style.textAlign = "center";
      empty.style.color = "#666";
      list.appendChild(empty);
      return;
    }

    data.forEach((f) => {
      const li = document.createElement("li");

      const span = document.createElement("span");
      span.innerText = f.property_id;

      const deleteBtn = document.createElement("button");
      deleteBtn.innerText = "Delete";
      deleteBtn.style.background = "#C20000";
      deleteBtn.style.color = "#fff";
      deleteBtn.style.border = "none";
      deleteBtn.style.borderRadius = "6px";
      deleteBtn.style.padding = "4px 10px";
      deleteBtn.style.cursor = "pointer";
      deleteBtn.onclick = () => removeFav(f.property_id);

      li.appendChild(span);
      li.appendChild(deleteBtn);
      li.style.display = "flex";
      li.style.justifyContent = "space-between";
      li.style.alignItems = "center";
      li.style.padding = "10px";
      li.style.borderRadius = "6px";
      li.style.background = "#f0f0f0";
      li.style.margin = "6px 0";

      list.appendChild(li);
    });
  } catch (err) {
    console.log("Failed to load favourites");
  }
}

async function addFav() {
  try {
    const token = localStorage.getItem("token");
    const property_id = document.getElementById("property").value.trim();

    if (!property_id) return alert("Enter a property ID");

    await fetch(`${API}/favourites`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ property_id }),
    });

    document.getElementById("property").value = "";
    loadFavs();
  } catch (err) {
    console.log("Failed to add favourite");
  }
}

async function removeFav(id) {
  try {
    const token = localStorage.getItem("token");

    await fetch(`${API}/favourites/${id}`, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + token },
    });

    loadFavs();
  } catch (err) {
    console.log("Failed to remove favourite");
  }
}

function logout() {
  localStorage.removeItem("token");
  window.location = "login.html";
}