// Fun tech facts for Grade 8 students
const facts = [
    "Did you know? The first 1GB hard drive weighed over 500 pounds! 💾",
    "Fun fact! The first website ever made is still online since 1991! 🌐",
    "Did you know? The first email was sent in 1971 by Ray Tomlinson 📧",
    "Wow! Over 5 billion Google searches are made every day! 🔍",
    "Fun fact! The word 'robot' comes from a Czech word meaning 'forced labor' 🤖"
];

const factBox = document.getElementById("factBox");
const funFactBtn = document.getElementById("funFactBtn");

funFactBtn.addEventListener("click", () => {
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    factBox.textContent = randomFact;
    factBox.style.display = "block";
    setTimeout(() => factBox.style.display = "none", 4000);
});

// Welcome message
window.onload = function() {
    alert("Hey Grade 8 Innovator! 🚀 Ready to test your ICT skills?");
};
