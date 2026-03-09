
let passages=[];
let startTime;

fetch("passages.json")
.then(res=>res.json())
.then(data=>{
passages=data;
loadPassage();
});

function loadPassage(){

let text=passages[Math.floor(Math.random()*passages.length)];

document.getElementById("passage").innerText=text;
document.getElementById("input").value="";
startTime=new Date();
}

document.getElementById("input").addEventListener("input",function(){

let typed=this.value;
let original=document.getElementById("passage").innerText;

let time=(new Date()-startTime)/1000;

let words=typed.trim().split(" ").length;
let wpm=Math.round(words/(time/60));

let correct=0;

for(let i=0;i<typed.length;i++){
if(typed[i]==original[i]){
correct++;
}
}

let accuracy=Math.round((correct/typed.length)*100);

document.getElementById("wpm").innerText=wpm;
document.getElementById("accuracy").innerText=accuracy+"%";

});
