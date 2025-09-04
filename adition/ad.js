function add(){
    let a= parseInt(document.getElementById("v1").value) ;
    let b= parseInt(document.getElementById("v2").value) ;

    let total = a+b ;

    document.getElementById("res").innerHTML = "Adition OF Tow Number:- " + total;
   
}

function sub(){
     let a= parseInt(document.getElementById("v1").value) ;
    let b= parseInt(document.getElementById("v2").value) ;

    let total = a-b ;

    document.getElementById("res").innerHTML = "substriction OF Two Number:- " + total;
   
}
function mul(){
     let a= parseInt(document.getElementById("v1").value);
     let b= parseInt(document.getElementById("v2").value);
     let total= a*b ;
     console.log(total)
     document.getElementById("res").innerHTML = "multiplication of two number:-"+total;
}
function div(){
    let a=parseInt(document.getElementById("v1").value);
    let b=parseInt(document.getElementById("v2").value);
    let total=a/b;
    document.getElementById("res").innerHTML="division of two number:-"+total ;
}