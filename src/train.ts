// TASK Q:

// Shunday function yozing, u 2 ta parametrga ega bo'lib
// birinchisi object, ikkinchisi string bo'lsin.
// Agar qabul qilinayotgan ikkinchi string, objectning
// biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

// MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
// Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda

// masalani yechimi:
function hasProperty(mainObject:object, mainString:string){
    return Object.entries(mainObject).some(item=>item.includes(mainString))
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model"))



// TASK P:

// Parametr sifatida yagona object qabul qiladigan function yozing.
// Qabul qilingan objectni nested array sifatida convert qilib qaytarsin

// MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]

// masalani yechimi:
// function objectToArray(mainObject: object) {
//     return Object.entries(mainObject)
// }
// console.log(objectToArray({ a: 10, b: 20 }))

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

// TASK O:

// Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
// Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

// MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

// Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
// Qolganlari nested bo'lib yoki type'lari number emas.

// masalani yechimi:
// function calculateSumOfNumbers(mainArray: Array<unknown>): number {
//     return mainArray
//         .filter((item): item is number => typeof item === "number")
//         .reduce((result, item) => result + item, 0);
// }

// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]))

// TASK N:

// Shunday function yozing, u string qabul qilsin va string palindrom 
// yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan 
// soz ekanligini aniqlab boolean qiymat qaytarsin.

// MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;

// masalani yechimi;

// function palindromCheck(mainString: string) {
//     return mainString == mainString.split('').reverse().join('') ? true : false
// }

// console.log(palindromCheck("kiyik"))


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