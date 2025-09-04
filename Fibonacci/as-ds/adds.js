const ad1=[];

function scr(){
  let num=(document.getElementById("as1").value);
  ad1.push(num);
   document.getElementById("ds1").innerHTML= "Main Array: - " + ad1;

  let ascending=ad1.sort(function(a,b){return a-b});
    document.getElementById("ds2").innerHTML= "Accending - " + ascending;
  let descending =ad1.sort(function(a,b){return b-a});
  document.getElementById("ds3").innerHTML="decending - " + descending;
}