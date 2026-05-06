// CONTACT FORM

document.getElementById("contactForm").addEventListener("submit", async function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const response = await fetch("save.php", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            email,
            message
        })
    });

    const data = await response.json();

    alert(data.message);

    document.getElementById("contactForm").reset();

});


// THEME TOGGLE

const themeToggle = document.getElementById("theme-toggle");

if(localStorage.getItem("theme") === "light"){

    document.body.classList.add("light-theme");

    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    if(document.body.classList.contains("light-theme")){

        localStorage.setItem("theme", "light");

        themeToggle.textContent = "☀️";

    } else {

        localStorage.setItem("theme", "dark");

        themeToggle.textContent = "🌙";
    }

});