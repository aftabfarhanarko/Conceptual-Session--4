
function matchFinder(string1, string2) {
  console.log('String Valu is :' ,string1 , string2);
  if(string1.includes(string2) ){
    return true;
  }else if(typeof string1 == 'string' && typeof string2 !== 'string'){
     return 'Not a String';
  }else{
    return 'String is not match';
  }
  
}

const result = matchFinder('John Doe', 'ohn');
console.log(result);