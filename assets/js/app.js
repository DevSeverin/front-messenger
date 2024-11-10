const closeBtn = document.querySelector(".close-btn");
const messenger = document.querySelector(".messenger");

closeBtn.addEventListener("click", () => {
    messenger.classList.toggle("show-messenger");
    console.log("Message ferme");
});