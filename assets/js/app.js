const closeBtn = document.querySelector(".close-btn");
const messenger = document.querySelector(".messenger");
const btnUser = document.querySelectorAll(".btn-user");

btnUser.forEach(element => {
    element.addEventListener("click", () => {
        messenger.classList.add("show-messenger");
    });
});

closeBtn.addEventListener("click", () => {
    messenger.classList.toggle("show-messenger");
});