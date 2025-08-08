
function cubNumber(number){
   if(typeof number !== 'number'){ // number type ki na Jodi number na hoy theola if block a return koro
       return 'Number is not found';
   }
   return number ** 3;
}

const result = cubNumber(67);
console.log(result);