const darkBtn = document.getElementById("dark");

darkBtn.innerHTML = '<img src="images/icon-moon.svg" alt="moon" height="50px" width="50px">';

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        darkBtn.innerHTML = '<img src="images/icon-sun.svg" alt="sun" height="50px" width="50px">';
    } else {
        darkBtn.innerHTML = '<img src="images/icon-moon.svg" alt="moon" height="50px" width="50px">';
    }
});

function filterCards(status) {
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        if (status === 'all') {
            card.style.display = 'block';
        } else if (card.classList.contains(`card-${status}`)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}