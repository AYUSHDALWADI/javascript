function display(val){
    document.getElementById("inp1").value += val;
    
}

function solve(){
    let x = document.getElementById("inp1").value ;
    let y = eval(x)

    document.getElementById("inp1").value = y ;
}

function clearSacreen(){
    document.getElementById("inp1").value = "" ;
}

function per(){
     let x = document.getElementById("inp1").value ;
    let y = eval(x)

    let z = y/100

    document.getElementById("inp1").value = z;
}