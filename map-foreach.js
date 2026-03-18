///////////////////1/////////////
function doubleNumbers(arr1){
   return arr1.map(n => n *2)
};

console.log(doubleNumbers([1,2,3]));

//////////////2/////////////

function numbersToStrings(arr2){
    return arr2.map(n => n.toString());
}

console.log(numbersToStrings([1,2,3]));

//////////////3//////////////
function toUpperCaseNames(arr3){
    return arr3.map(n => n.toUpperCase());
}

console.log(toUpperCaseNames(["ali","Sara"]));

//////////////4////////////
function addFive (arr4){
    return arr4.map(n=> n+5);
}

console.log(addFive([10,20,30]));

////////////5///////////
function getNames(arr5){
    return arr5.map(e => e.name)
} 

console.log(getNames([{name:"Ali",age:20}, {name:"Sara",age:25}]));

/////////////6/////////////
function wordLengths(arr6){
    return arr6.map(e=> e.length)
}

console.log(wordLengths(["apple","dog"]))

////////////////7/////////////////
function valTimesIndex(arr7){
    return arr7.map((e,i)=> e*i)
}

console.log(valTimesIndex([2,3,4]))

//////////////////////8////////////
function makeUsernames(arr8){
    return arr8.map(e=> `@${e.name}`)
}

console.log(makeUsernames([{name:"ahmad",age:20}, {name:"sara",age:25}]));

////////////////9/////////////
function squareNumbers(arr9){
    return arr9.map(e=> e*e);
}

console.log(squareNumbers([2,3,4]));

////////////10/////////////
function firstLetters(arr10){
    return arr10.map(e=> e[0]);
}

console.log(firstLetters(["Ali","Sara"]));

//////////////11////////////
function sumNumbers(arr11){
    let sum=0;
    arr11.forEach(e => {
        sum+=e
    });

    return sum;
}

console.log(sumNumbers([10,20,30]));

/////////////12///////////
function countEven(arr12){
    let count=0;
    arr12.forEach(e => {
        if ( e%2===0){ 
            count++;
        } 
    });

    return count;
}

console.log(countEven([1,2,3,4]));

///////////13//////////
function timesTen(arr13){
    return arr13.map(e=> e*10)
}

console.log(timesTen([1,2,3]));

//////////14///////
function addAdult(arr14){
    return arr14.map(u=> {
        let isAdult=u.age>=18;

        return {
            ...u,
            adult:isAdult
        };
    });
}

console.log(addAdult([{name:"Ali",age:20},{name:"Sara",age:15}]));

/////////////15////////////
function addTax(arr15){
    return arr15.map(e=> e+10);
}

console.log(addTax([100,200]));

////////////16///////////
function countBig(arr16){
    let count =0;
    arr16.forEach(e => {
        if ( e>50){ 
            count++;
        } 
    });

    return count;
}

console.log(countBig([20,60,80]));

////////////17//////////
function labelNumbers(arr17){
    return arr17.map(e=> `Number: ${e}`)
}

console.log(labelNumbers([5,10]));

////////////18///////////
function productNames(arr18){
    return arr18.map(e=> e.product)
}

console.log(productNames([{product:"Laptop",price:1000},{product:"Phone",price:500}]))

//////////////19//////////
function addIndex(arr19){
    return arr19.map((e,i) => e+i)
}

console.log(addIndex([5,5,5]));

///////////////20///////////
function isEvenArray(arr20){
    return arr20.map(e=> {
        let even = e % 2 ===0;
        return even;
    })
}

console.log(isEvenArray([1,2,3,4]));