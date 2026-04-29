document.getElementById("recipeForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const ingredients = document.getElementById("ingredients").value.split(",");
    const instructions = document.getElementById("instructions").value;

    const res = await fetch("http://localhost:5000/api/recipes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": token
        },
        body: JSON.stringify({ name, ingredients, instructions })
    });

    const data = await res.json();

    alert("Recipe added!");
    location.reload();
});
const token = localStorage.getItem("token");

// 🔐 Protect page
if (!token) {
    window.location.href = "login.html";
}

// 👤 Show username
const user = JSON.parse(localStorage.getItem("user"));
if (user) {
    document.getElementById("username").innerText = user.name;
}

// 🍲 Fetch recipes from backend
fetch("http://localhost:5000/api/recipes", {
    headers: {
        "Authorization": token
    }
})
.then(res => res.json())
.then(data => {
    const container = document.getElementById("recipes");

    container.innerHTML = ""; // clear

    data.forEach(recipe => {
        const div = document.createElement("div");

        div.innerHTML = `
            <h3>${recipe.name}</h3>
            <p>${recipe.instructions}</p>
        `;

        container.appendChild(div);
    });
});