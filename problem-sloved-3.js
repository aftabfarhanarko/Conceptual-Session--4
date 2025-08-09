

function sortMaker(arres) {

    if(arres[0] < 0 || arres[1] < 0){
        return 'Invlide Array';
    }else if(arres[0] == arres[1]){
        return "Equal";
    }else if(arres[0] < arres[1]){
         arres.sort(function ( a, b){
            return b -a; })
     return arres;
    }else{
        return arres;
    }
   }

console.log( sortMaker([4,4]));

