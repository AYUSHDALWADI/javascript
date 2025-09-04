function prime(){
   
    let num=parseInt(document.getElementById("rh1").value);
    let flag;
    
    for(let i=2;i<num;i++)
    {
    if(num % i==0){
       flag = true;
    }
   
     }

    if(flag == true){
        console.log("Not Prime");
        
    }else{
           console.log("Prime");
    }

     

} 