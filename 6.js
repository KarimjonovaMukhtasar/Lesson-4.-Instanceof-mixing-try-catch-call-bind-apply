/*
JavaScript OOP (Object-Oriented Programming) usulida aylana yaratish bo'yicha uy ishi vazifasi:
Uy Ishi Vazifasi: JavaScript tilida Circle deb nomlangan class yarating. Bu class aylanani radiusi (radius) orqali yaratadi. 
Classni yaratish uchun quyidagi qadamlarni bajaring:
Constructor Metodi: Bu metod radius argumentini qabul qilib, uni classning ichida saqlang.
getArea() Metodi: Bu metod aylananing yuzasini hisoblab beradi. Yuzani hisoblash formula: PI * r^2. 
JavaScript'da Math.PI o'zgaruvchisini PI qiymati sifatida ishlatishingiz mumkin.
getPerimeter() Metodi: Bu metod aylananing perimetri (aylana uzunligi)ni hisoblab beradi. 
Perimetri hisoblash formula: 2 * PI * r.
Testlash: Yaratgan Circle classingizdan bir nechta ob'ekt yarating va ularning yuzasi hamda perimetri metodlarini chaqirib, 
to'g'ri ishlashini tekshiring.
*/
class Circle{
    constructor(radius){
        this.radius = radius
    }
    getArea(){
        let area = Math.PI * (this.radius ** 2)
        return {area: area.toFixed(2)}
    }
    getPerimeter(){
        let P = 2 * Math.PI * this.radius
        return {Perimeter: P.toFixed(2)}
    }
}
let c1 = new Circle(4)
console.log(c1.getArea())
console.log(c1.getPerimeter())

let c2 = new Circle(2)
console.log(c2.getArea())
console.log(c2.getPerimeter())

let c3 = new Circle(12)
console.log(c3.getArea())
console.log(c3.getPerimeter())
