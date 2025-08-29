/*
"Kitoblar ro'yxati" klassi yaratish
Topshiriq:
Sizga bir "BookList" nomli JavaScript klassini yaratishingiz kerak. Ushbu klass quyidagi xususiyatlarga va metodlarga ega bo'lishi lozim:
Xususiyatlar:
books: Bu bir array bo'lib, unda har bir kitob uchun ob'ekt saqlanadi. Har bir kitob ob'ekti kamida title va author kabi xususiyatlarga ega bo'lishi kerak.
favoriteBook: Bu saqlanayotgan sevimli kitobning nomi (string sifatida).
Metodlar:
addBook(title, author): Bu metod yangi kitobni books arrayiga qo'shadi. Kitob ob'ekti { title: "Kitob nomi", author: "Muallif" } ko'rinishida bo'lishi kerak.
setFavoriteBook(title): Bu metod favoriteBook xususiyatini yangilaydi.
getBooksList(): Bu metod saqlangan barcha kitoblarni consolga chiqaradi, ularning har biri uchun "Kitob nomi, muallif: Muallif" formatida chiqariladi.
getFavoriteBook(): Bu metod sevimli kitobning nomini consolga chiqaradi.
Qo'shimcha ma'lumot:
Klass yaratilganda, books bo'sh array bilan va favoriteBook bo'sh string bilan boshlanishi kerak.
Barcha metodlar va xususiyatlar to'g'ri ishlashi kerak, va barcha yangi qo'shilgan kitoblar to'g'ri qayd etilishi kerak.
Bu vazifa sizning o'quvchilaringizga JavaScript'da klasslar va ob'ekt bilan ishlashni, shuningdek array va stringlar bilan ishlash ko'nikmalarini rivojlantirishga yordam beradi. O'quvchilar klass metodlarini qanday yaratish va ularni qanday qo'llash mumkinligini amalda ko'rishlari mumkin bo'ladi.
*/
class Booklist{
        constructor(title,author){
        this.title = title
        this.author = author
        this.books = []
        this.favouriteBook = ""
    }
    addBook(title,author){
        this.title = title
        this.author = author
        if(!this.books.some(book => book.title === title && book.author === author)){
            this.books.push({title,author})
            console.log(`The new book has been added to the BookList`)
        }
        else
            console.log(`This book is already in the Booklist`)
    }
    setFavouriteBook(title){
        this.favouriteBook = title
        console.log(`Your favourite book is`, this.favouriteBook)
    }
    getBooksList(){
        if(this.books.length === 0 || this.books.length === null){
            console.log(`The Booklist is empty now`)
        }
        else{
            for(let key of this.books){
                console.log("BOOK TITLE:", key.title, "BOOK AUTHOR:", key.author)
            }
        }
    }
    getFavoriteBook(){
        if(this.favouriteBook.length === 0){
            console.log("You have not set your favourite book yet")
        }
        else{
        console.log("FAVOURITE BOOK:  ", `${this.favouriteBook}`)
        }
    }
}
let book = new Booklist()
book.getBooksList()
book.getFavoriteBook()
book.addBook("Atomic Habits", "John Kennedy")
book.addBook("Be so good that they can't ignore you", "Sam Parkinson")
book.addBook("Hopeless", 'Tom Johnny')
book.addBook("Atomic Habits", "John Kennedy")
book.setFavouriteBook("Atomic Habits")
book.getBooksList()
book.getFavoriteBook()
