
function matchFinder(string1, string2) {
  console.log('String Valu is :' ,string1 , string2);
  if(typeof string1 !=='string' || typeof string2 !== 'string'){
     return 'Not a String';
  }else if(string1.includes(string2) ){
    return true;
  }else{
    return false;
  }
  
}

const result = matchFinder('John' , 'ohsdn');
console.log(result);