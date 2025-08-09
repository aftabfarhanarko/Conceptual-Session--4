

function canPay(changeArray, totalDue) {
  let sum = 0 ;
  for(let count of changeArray){
    sum = sum + count;
  }
   if(changeArray.length === 0){
      return 'No Element on Array';
   }else if(sum >= totalDue){
        return true;
     }else{
        return false;
     }
}


console.log(canPay([2,2,5], 10));

/*  */