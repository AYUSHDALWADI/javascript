const rm1=[];
const rm2=[];

function merging1(){
    let a=(document.getElementById("mg1").value);
    rm1.push(a);
    let b=(document.getElementById("mg2").value);
    rm2.push(b);
    let mer=rm1.concat(rm2);

    document.getElementById("fr1").innerHTML="merge values:-" + mer;
}
