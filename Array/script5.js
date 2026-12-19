let names = [];

function addName() {
    let input = document.getElementById("nameInput");
    let name = input.value.trim();

    if (name !== "") {
        names.push(name);
        input.value = "";
        displayNames();
    } else {
        alert("Please enter a name");
    }
}

function displayNames() {
    document.getElementById("result").innerHTML = "";

    for (let i = 0; i < names.length; i++) {
        document.getElementById("result").innerHTML +=
            `<li>${names[i]}</li>`;
    }
}

function sortNames() {
    names.sort((a, b) => a.localeCompare(b));
    displayNames();
}

function reset() {
    names = [];
    document.getElementById("nameInput").value = "";
    document.getElementById("result").innerHTML = "";
}