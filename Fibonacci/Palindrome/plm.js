function palindromenum(){
    let a=(document.getElementById("prt1").value);
    let b=a.split("").reverse().join("");
    if (a==b){
        document.getElementById("res2").innerHTML = "it's  palindrome number";
    }
    else{
        document.getElementById("res2").innerHTML = " it's not palindrome number";
    }
}  

