/*
Mana JavaScript tilida class yordamida bajariladigan uy ishi vazifasi. 
Ushbu vazifada o'quvchilar turli o'lchamdagi qutilarning hajmini hisoblab, ularning umumiy hajmini topishadi.
Uy Ishi Vazifasi:
JavaScript tilida Box deb nomlangan class yarating. 
Bu class har bir quti uchun uzunlik (length), kenglik (width), va balandlik (height) kabi xususiyatlarni saqlaydi 
va shu xususiyatlar asosida quti hajmini hisoblaydigan metodga ega bo'lishi kerak.
Shuningdek, barcha qutilarning umumiy hajmini hisoblovchi totalVolume funksiyasi yarating. 
Bu funksiya Box ob'ektlarining ro'yxatini qabul qiladi va ularning hajmlarini qo'shib, umumiy hajmini qaytaradi.
Class va Funksiya Tavsifi:
Box Classi:
Constructor Metodi: Uzunlik, kenglik va balandlikni argument sifatida qabul qiladi va 
bu qiymatlar classning mos xususiyatlariga saqlanadi.
getVolume() Metodi: Quti hajmini hisoblaydi (length * width * height) va natijani qaytaradi.
totalVolume(...boxes) Funksiyasi:
Bu funksiya argument sifatida bir nechta Box ob'ektlarini qabul qiladi.
Har bir Box ob'ektining hajmini hisoblaydi va ularning yig'indisini qaytaradi.
*/
class Box{
    constructor(length,width,height){
        this.length = length
        this.width = width
        this.height = height
    }
    getVolume(){
        return this.length * this.width * this.height
    }
    static totalVolume(arr){
        let res = arr.reduce((sum, item) => sum + item.getVolume(), 0)
        return res
    }
}
let b1 = new Box(10,10,20)
console.log(b1.getVolume())

let b2 = new Box(15,20,15)
console.log(b2.getVolume())

console.log(Box.totalVolume([b1,b2]))