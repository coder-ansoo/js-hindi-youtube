// In java script we have two data types : 
// Call by (datatypes) : number , string , boolean , and etc

// and reference (data type) : array , objects , and functions 
const superHeroes =["SHAKTIMAN","NAAGRAJ","KRISH"]
//console.log(superHeroes); //ARRAY REPRESENTATION

const myObj ={
    name:"ansoo",
    age:21,
}
//console.log(myObj);
// Representation of the objects

const ansooFunction = function(){
    console.log("ghop-ghopladle");  
}

//++++++++++++++++++++++++++++++++

//stack(primitive data type)
//if any change occur it will be on copy of it. 
let userOne = "ansoorajak7@gmail.com"
userTwo=userOne
userTwo="murlidharchanchal4@gmail.com"
//console.log(userOne)
//console.log(userTwo);


//  v/s heap(non-premitive data type) 
// if any change occur it will be on existing element.
let userThree = {
    gmail:ansoorajak87,
    id:51251094,

}
userThree=userFour
let userFour = {
    gmail:"simmirajak8@",
};
console.log(userFour);
