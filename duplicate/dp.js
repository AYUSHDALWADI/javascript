const ad1=[];

function duplicate(){
    let a=(document.getElementById("vl1").value);
    let parts=a.split(',');
    for(let i=0;i<parts.length;i++)
    {
        let num=parts[i];
         ad1.push(num);
    }
     document.getElementById("v3").innerHTML="duplicates values:-" + ad1;
   let rem=[... new Set(ad1)];
   document.getElementById("v2").innerHTML="duplicates values:-" + rem;
} 