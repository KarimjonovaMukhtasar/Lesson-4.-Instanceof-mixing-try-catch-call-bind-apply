/*
JavaScript class asosida bank hisob raqamini boshqarish uchun uy ishi vazifasi:
Uy Ishi Vazifasi:
JavaScript tilida BankAccount deb nomlangan class yarating. 
Bu classda mijozning ismi (ownerName), hisob raqamining boshlang'ich balansi (balance) va hisob raqam raqami (accountNumber) kabi 
uchta asosiy xususiyat bo'lsin. Boshlang'ich balans standart holda 0 so'm bo'lishi kerak.
Bu classga pul mablag'larini qo'shish (deposit) va yechib olish (withdraw) uchun ikkita metod qo'shing. 
Har bir metod mos ravishda mablag' qo'shish yoki yechib olish amallarini bajarib, yangi balansni konsolga chiqarib bersin.
Shuningdek, hisob raqamidagi joriy balansni ko'rsatuvchi metod (showBalance) ham yarating. 
Bu metod joriy balansni konsolga chiqarib berishi kerak.
BankAccount classidan bir nechta ob'ekt yarating (masalan, ikkita turli foydalanuvchilar uchun). 
Har bir foydalanuvchi uchun alohida hisob raqamlarini yarating va 
ularning harakatlarini sinab ko'ring: pul qo'shing, pul yeching va balansni tekshiring.
*/
class BankAccount{
    constructor(ownerName,accountNumber){
        this.ownerName = ownerName
        this.balance = 0
        this.accountNumber= accountNumber
    }
    deposit(amount){
        this.balance += amount
        return this.balance
    }
    withdraw(amount){
        if(this.balance >= amount){
               this.balance -= amount
               return this.balance
        }
        else
                return "NOT ENOUGH MONEY TO WITHDRAW"
    }
    showBalance(){
        return this.balance
    }
}
let account1 = new BankAccount("Salim Kudratov", 99980504)
console.log(account1.showBalance())
console.log(account1.deposit(280_000))
console.log(account1.withdraw(500_000))
console.log(account1.withdraw(200_000))
console.log(account1.showBalance())

let account2 = new BankAccount("Hannah Azimova", 99980505)
console.log(account2.showBalance())
console.log(account2.deposit(1_000_000))
console.log(account2.withdraw(700_000))
console.log(account2.withdraw(900_000))
console.log(account2.showBalance())
