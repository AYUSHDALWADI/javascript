const array=[];

function budget(){
let name=document.getElementById("ad2").value;
let amount=document.getElementById("ad3").value;
let type=document.getElementById(" ").value;

  if(amount<0){
    type="expense";
    }
    else
      {
        type="income";
      }
   array.push({
            name:name,
            amount:amount,
            type:type 
   })
       
    }
      