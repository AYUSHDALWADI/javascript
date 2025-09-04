function fibonum(){
    let num=(document.getElementById("inp1").value) ;
    let a=0;
    let b=1;
    let c;
    let seqe = [0,1]
    for(let i=2;i<num;i++){
        c=a+b;
        seqe.push(c)
        a=b;
        b=c;
    }
    document.getElementById("hh1").innerHTML="fibonacci series="+ seqe;
} 