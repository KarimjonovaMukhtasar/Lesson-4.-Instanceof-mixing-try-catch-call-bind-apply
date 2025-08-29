/*
Class uslubiga o'tkazish
Endi shu dasturni class sintaksisidan foydalanib qayta yozamiz:
const myTodoList = new TodoList();
myTodoList.addTask('Breakfast at 8:00 AM');
myTodoList.addTask('Meeting at 12:00 PM');
myTodoList.displayTasks();
myTodoList.removeTask(0);
myTodoList.displayTasks();
Bu yerda TodoList deb nomlangan yangi sinf yaratilgan. constructor metodida vazifalar ro'yxati boshlang'ich qiymati bilan yaratiladi. Vazifalarni boshqarish metodlari (addTask, removeTask, displayTasks) sinfning prototipida joylashgan.
Bu o'zgarishlar dasturni yanada ob'ektga yo'naltirilgan qiladi va kodni kengaytirish va boshqarishni osonlashtiradi. Sinflar yordamida murakkab dasturlarni tuzish va kodni tashkil etish osonroq bo'ladi.
*/
class todoList {
    constructor(){
    this.tasks = []
    }
    addTask(task){
        if(!this.tasks.includes(task)){
            this.tasks.push(task)
            return "A NEW TASK HAS BEEN ADDED TO THE TASKS LIST"
        }
        else{
            return "THIS TASK IS ALREADY IN THE TASKS LIST"
        }
    }
    displayTasks(){
        if(this.tasks.length === 0){
            return "TODOLIST IS EMPTY NOW"
        }
        else{
        let count = 1
        for(let key of this.tasks){
            console.log(`TASK ${count++}: `, key)
        }
        return "THIS IS ALL YOUR TASKS FOR NOW"
    }
    }
    removeTask(index){
        let check = WebTransportDatagramDuplexStream
        for(let i = 0; i < this.tasks.length; i++){
            if(i === index){
                check = true
                this.tasks.splice(index,1)
                return "THE GIVEN INDEXED TASK HAS BEEN REMOVED FROM THE TODOLIST"
            }
        }
        if(!check){
            return "THE TASK INDEX IS NOT FOUND, CHECK THE SPELLING"
        }
    }
}
const myTodoList = new todoList()
console.log(myTodoList.addTask('Breakfast at 8:00 AM'))
console.log(myTodoList.addTask('Meeting at 12:00 PM'))
console.log(myTodoList.displayTasks())
console.log(myTodoList.removeTask(0))
console.log(myTodoList.displayTasks())