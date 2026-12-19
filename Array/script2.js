let marks=[];
function addMark(){
    let input=document.getElementById("markInput");
    let mark=Number(input.value);

    if(input.value !== "" && mark >= 0 && mark <=100){
        marks.push(mark);
        input.value="";
    }
    else{
        alert("Enter valid marks between 0 and 100");
    }
}

function calculate(){
    if(marks.length == 0){
        alert("Please enter marks");
        return;
    }
    let total =0;

    for(let i=0 ; i< marks.length;i++){
        total = total+marks[i];
    }

    let average = total / marks.length;
    let highest = Math.max(...marks);
    let lowest = Math.min(...marks);

    document.getElementById("result").innerHTML =
        "Total Marks: " + total + "<br>" +
        "Average Marks: " + average.toFixed(2) + "<br>" +
        "Highest Mark: " + highest + "<br>" +
        "Lowest Mark: " + lowest;
}
function reset() {
    marks = [];
    document.getElementById("markInput").value = "";
    document.getElementById("result").innerHTML = "";
}