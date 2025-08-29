/*
Sondagi har bir raqamni kvadratlaridan hosil bo’lgan yangi sonni qaytaruvchi squareNumber(n) funksiyasini tuzing:
n = 3221 -> 9-4-4-1 -> 9441
n = 3219 -> 9-4-1-81 -> 94181
*/
function squareNumber(n){
    return String(n).split("").map(item=> Number(item) ** 2).join("")
}
n = 3221
n1 = 3219
console.log(squareNumber(n))
console.log(squareNumber(n1))