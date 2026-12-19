let numbers = [];

function addNumber() {
    let input = document.getElementById("numInput");
    let num = Number(input.value);

    if (input.value !== "" && Number.isInteger(num)) {
        numbers.push(num);

        document.getElementById("original").innerHTML =
            numbers.join(", ");

        input.value = "";
        document.getElementById("error").innerHTML = "";
    } else {
        document.getElementById("error").innerHTML =
            "Please enter a valid whole number.";
    }
}

function showEven() {
    let even = numbers.filter(num => num % 2 === 0);

    document.getElementById("evenResult").innerHTML =
        even.join(", ");
}

function showOdd() {
    let odd = numbers.filter(num => num % 2 !== 0);

    document.getElementById("oddResult").innerHTML =
        odd.join(", ");
}

function clearArray() {
    numbers = [];

    document.getElementById("numInput").value = "";
    document.getElementById("original").innerHTML = "";
    document.getElementById("evenResult").innerHTML = "";
    document.getElementById("oddResult").innerHTML = "";
    document.getElementById("error").innerHTML = "";
}