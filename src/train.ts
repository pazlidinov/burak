/** Project Standarts:
 * -Logging standarts
 * -Naming standarts
 *      function, method, variable => Camel
 *      class => Pascal
 *      folder => Kabab
 *      css => Snake
 * -Error handling
 * 
 */

/**
 * Traditional API
 * Reast API
 * Graphl API
 * RCP...
 */

// TASK N:

// Shunday function yozing, u string qabul qilsin va string palindrom 
// yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan 
// soz ekanligini aniqlab boolean qiymat qaytarsin.

// MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;

// masalani yechimi;

function palindromCheck(mainString: string) {
    return mainString == mainString.split('').reverse().join('') ? true : false
}

console.log(palindromCheck("kiyik"))


// TASK M: 

// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va 
// array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan 
// tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.

// MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];

// masalani yechimi;

// function getSquareNumbers(mainArray: number[]) {
//     const newArray = []
//     for (const item of mainArray) {
//         const obj = {
//             number: item,
//             square: item * item,
//         }
//         newArray.push(obj)
//     }
//     return newArray
// }
// console.log(getSquareNumbers([1, 2, 3]))




// TASK L: 

// Shunday function yozing, u string qabul qilsin va 
// string ichidagi hamma sozlarni chappasiga yozib va 
// sozlar ketma-ketligini buzmasdan stringni qaytarsin.

// MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

// masalani yechimi;

// function reverseSentence(mainString){
//     let words=mainString.split(" ");
//     return words.map((element) => element.split("").reverse().join("")).join(" ")    
// }

// const result= reverseSentence("we like coding!")
// console.log(result)