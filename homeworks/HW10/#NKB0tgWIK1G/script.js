let users = [];

for (let i = 1; i <= 100; i++) {
    let user = {
        id: i,
        name: "User " + i
    };

    users.push(user);
}

let currentPage = 0;
let itemsPerPage = 10;

let usersContainer = document.getElementById("users-container");
let prevButton = document.getElementById("prev-btn");
let nextButton = document.getElementById("next-btn");
let pageInfo = document.getElementById("page-info");

function renderUsers() {
    usersContainer.innerHTML = "";

    let startIndex = currentPage * itemsPerPage;
    let endIndex = startIndex + itemsPerPage;

    let currentUsers = users.slice(startIndex, endIndex);

    for (let user of currentUsers) {
        let userCard = document.createElement("div");

        userCard.classList.add("user-card");

        userCard.innerHTML = `
            <h3>${user.name}</h3>
            <p>ID: ${user.id}</p>
        `;

        usersContainer.appendChild(userCard);
    }

    pageInfo.textContent = "Page " + (currentPage + 1) + " of 10";

    prevButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage === 9;
}

nextButton.addEventListener("click", function() {
    if (currentPage < 9) {
        currentPage++;
        renderUsers();
    }
});

prevButton.addEventListener("click", function() {
    if (currentPage > 0) {
        currentPage--;
        renderUsers();
    }
});

renderUsers();
