let price = localStorage.getItem("price");
let lastReload = localStorage.getItem("lastReload");

let currentTime = Date.now();

if (price === null) {
    price = 100;

    localStorage.setItem("price", price);
    localStorage.setItem("lastReload", currentTime);

} else {
    price = Number(price);

    let timeDifference = currentTime - Number(lastReload);

    if (timeDifference > 10000) {
        price = price + 10;

        localStorage.setItem("price", price);
    }

    localStorage.setItem("lastReload", currentTime);
}

document.getElementById("price").textContent = price + " грн";
