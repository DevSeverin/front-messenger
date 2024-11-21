const closeBtn = document.querySelector(".close-btn");
const messenger = document.querySelector(".messenger");
const btnUser = document.querySelectorAll(".btn-user");
const chatInput = document.querySelector(".chat-input textarea");
const sendBtn = document.querySelector(".send-btn");
const chatbox = document.querySelector(".chatbox");

let userMessage = "";
const inputInitHeight = chatInput.scrollHeight;
const cheminImg = "assets/img/";

const createElementDivImg = (img) => {
    const chatDiv = document.createElement("div");
    chatDiv.classList.add("chat-img");
    const userImgDiv = document.createElement("img");
    userImgDiv.src = img;
    chatDiv.appendChild(userImgDiv);
    return chatDiv;
}

const createChatLi = (message, className, imgSrc) => {
    const chatLi = document.createElement("li");
    chatLi.classList.add("chat", className);
    
    let chatContentp = `<p></p>`;
    chatLi.innerHTML = chatContentp;
    
    chatLi.querySelector("p").textContent = message;
    chatLi.appendChild(createElementDivImg(imgSrc));
    
    console.log(chatLi);
    return chatLi;
}

const createDateMessage = (dateSendMessage) => {
    const dateMessageLi = document.createElement("li");
    dateMessageLi.classList.add("date-send-messenger");
    dateMessageLi.textContent = dateSendMessage;
    return dateMessageLi;
}

const handleChat = () => {
    userMessage = chatInput.value.trim(); //recuperer le message saisir par l'utilisateur
    if(!userMessage) return; // return if the thta input field is empty
    chatInput.value = "";
    chatInput.style.height = `${inputInitHeight}px`; 
    let imgSrc = cheminImg + "1719647326382.jpg";
    
    let dateSendMessage = "25 Jan 2025 15:30";

    chatbox.appendChild(createDateMessage(dateSendMessage));

    chatbox.appendChild(createChatLi(userMessage, "outgoing", imgSrc));
    chatbox.scrollTo(0, chatbox.scrollHeight);
}

btnUser.forEach(element => {
    element.addEventListener("click", () => {
        messenger.classList.add("show-messenger");
    });
});

closeBtn.addEventListener("click", () => {
    messenger.classList.toggle("show-messenger");
});

sendBtn.addEventListener("click", handleChat);