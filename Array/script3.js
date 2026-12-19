let cars = ["BMW", "Audi", "Toyota", "Honda", "Tata", "Ford"];

const arrayList = document.querySelector("#arrayList");
const searchInput = document.querySelector("#searchInput");
const result = document.querySelector("#result");

function displayArray() {
    arrayList.innerHTML = "";

    cars.forEach((car) => {
        arrayList.innerHTML += `<span>${car}</span>`;
    });
}

function searchArray() {
    let search = searchInput.value.trim().toLowerCase();
    let found = false;

    arrayList.innerHTML = "";

    cars.forEach((car) => {
        if (car.toLowerCase() === search) {
            arrayList.innerHTML += `<span class="highlight">${car}</span>`;
            found = true;
        } else {
            arrayList.innerHTML += `<span>${car}</span>`;
        }
    });

    if (found) {
        result.innerHTML = "Car found!";
        result.style.color = "green";
    } else {
        result.innerHTML = "Car not found!";
        result.style.color = "red";
    }
}

displayArray();