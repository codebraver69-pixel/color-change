let start=document.getElementById("start");
let stop=document.getElementById("stop");
let colors=["yellow","red","blue","green"];
let container=document.getElementById("container");
let time=0;
function changecolor(){
    time++;
    container.style.backgroundColor=colors[time%4];
}
let Myinterval=setInterval;
start.addEventListener("click",function(){
    clearInterval(Myinterval);
    Myinterval=setInterval(changecolor,1000)
})
stop.addEventListener("click",function(){
    clearInterval(Myinterval)
})