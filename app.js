import { post } from "./cards.js";

const container = document.querySelector("#posts-container");

function renderPost() {
    post.forEach(post => {
        const card = document.createElement("div");
        card.classList.add("post-card");

        card.innerHTML = `
            <img src="${post.img}"/>
            <h2>${post.title}</h2>
            <small>${post.date}</small>
            <p>${post.description}</p>
            <a href="#" class="btn">Leer más</a>
        `;

        container.appendChild(card);
    });
}

renderPost();