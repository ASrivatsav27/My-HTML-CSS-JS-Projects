function newCard() {
    const container = document.getElementById("div"); // container for cards
    const input = document.getElementById("create");   // text input

    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter" && input.value.trim().toLowerCase() === "create") {
            for (let i = 1; i <= 7; i++) {
                const card = document.createElement("div");
                card.className = "card";
                card.innerHTML = `
                    <textarea rows="10" cols="20" placeholder="Enter your Day and Task">Day ${i} </textarea>
                `;
                container.appendChild(card);
            }
            input.value = ""; // clear input
        }
    });
}

newCard();