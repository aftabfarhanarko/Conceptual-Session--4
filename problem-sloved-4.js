
// Functions  Group Forching Meathoad 
function findAddress(obj) {
    let str = '';
    if(obj.house){
        str= obj.house;
    }else{
        str='___';
    }

    let find = '';
    if(obj.society){
        find = obj.society;
    }else{
        find = '___';
    }
   return obj.street+','+str+','+find;

}

console.log(findAddress({
    street: 10,
    // house: '15A',
    // society:'Earth Perfec'
}));