const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
const links = navLinks.querySelectorAll("a");

burger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    burger.classList.toggle("active");
});

// close menu on link click
links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        burger.classList.remove("active");
    });
});

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});


function rollDice(skill) {
    const dice = Math.floor(Math.random() * 20) + 1;
    const modifier = skill - 5;
    const total = dice + modifier;

    let result = "Fail";
    if (dice === 20) result = "Critical Success";
    else if (dice === 1) result = "Critical Fail";
    else if (total >= 12) result = "Success";

    return { dice, modifier, total, result };
}

const rollBtn = document.getElementById("rollBtn");
const skillText = document.getElementById("skill");
const valueText = document.getElementById("value");
const rarityText = document.getElementById("rarity");
const diceEl = document.getElementById("dice");

const skills = [
    { name: "Strength", value: 8 },
    { name: "Dexterity", value: 7 },
    { name: "Intelligence", value: 6 },
    { name: "Luck", value: 9 }
];

rollBtn.addEventListener("click", () => {
    diceEl.classList.add("rolling");

    // simulate server delay
    fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then(res => res.json())
        .then(() => {
            setTimeout(() => {
                const chosenSkill = skills[Math.floor(Math.random() * skills.length)];
                const roll = rollDice(chosenSkill.value);

                skillText.textContent = chosenSkill.name;
                valueText.textContent = roll.dice;

                rarityText.textContent = roll.result;
                rarityText.className = roll.result.toLowerCase().replace(" ", "-");

                localStorage.setItem("lastRoll", JSON.stringify({
                    skill: chosenSkill.name,
                    dice: roll.dice,
                    result: roll.result
                }));

                diceEl.classList.remove("rolling");
            }, 800);
        });
});

const form = document.getElementById("registerForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!username || !email || !password) {
        alert("All fields are required!");
        return;
    }

    if (!emailRegex.test(email)) {
        alert("Invalid email format!");
        return;
    }

    alert("Registration successful!");
    form.reset();
});

const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

togglePassword.addEventListener("click", () => {
    passwordInput.type =
        passwordInput.type === "password" ? "text" : "password";
});
