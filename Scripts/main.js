document.querySelector("#ChangeText").addEventListener("click", changeText);
function changeText(){
    document.getElementById("title").textContent = "Hello Request Godi";
    document.getElementById("title").style.fontSize = "30px";
}
document.querySelector("#ChangeB").addEventListener("click", cbg);
function cbg() {
    document.body.style.backgroundColor ="gray";
}
document.querySelector("#sH").addEventListener("click", showH);
let show = ["This is some information.", ""];
index=0;
function showH(){
    index = (index+1)%2;
    document.getElementById("info").textContent = show[index];
}
document.querySelector("#cH").addEventListener("click", changeH);
function changeH(){
    const headings = document.getElementsByClassName("heading");
    for(let h of headings){
        h.style.color = "red";
    }
}

let counter = 0;
document.querySelector("#add").addEventListener("click", add);
function add(){
    counter++;
    document.getElementById("count").textContent = counter;
}
document.querySelector("#sub").addEventListener("click", subtract);
function subtract(){
    counter = counter - 1;
    document.getElementById("count").textContent = counter;
}
const buttons = document.querySelectorAll(".answer");
buttons.forEach(btn =>{
    btn.addEventListener("click", quizC)
})
function quizC(event){
    const type = event.target.dataset.type;

    if(type == "true"){
        document.getElementById("result").textContent = "correct";
        document.getElementById("result").style.color = "green";
        document.getElementById("score").textContent = "1";
    }
    else{
        document.getElementById("result").textContent = "incorrect";
        document.getElementById("result").style.color = "red";
        document.getElementById("score").textContent = "-1";
    }
}
