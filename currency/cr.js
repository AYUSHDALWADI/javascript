function inrtousd(){
    let a=document.getElementById("inp1").value;
   let b=(a*9/5)+32;
   document.getElementById("inp2").value = b;
}
function usdtoinr(){
    let a=document.getElementById("inp2").value;
   let b=5/9*(a-32);
   document.getElementById("inp1").value = b;
}