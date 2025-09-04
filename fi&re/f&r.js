const rm1=["ayush","arjun","dhruvi","sanjana"];
const rm2=["arjun","sanjana","hanisha"];

function fire1(){
    let num=[];
   for(let i=0;i<=rm1.length;i++)
     {
    for(let j=0;j<=rm2.length;j++){
        if(rm1[i]==rm2[j]){
            num.push(rm1[i])
            break;
         }
         
      }
   }
   document.getElementById("fr1").innerHTML="commmon values:-" + num;
}  