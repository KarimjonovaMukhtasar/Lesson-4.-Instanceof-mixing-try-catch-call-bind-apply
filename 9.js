/*
Object yordamida Todo List yaratish
Bu yerda biz funksiyalar va ob'ektlardan foydalangan holda todo list dasturini tuzilgan
todoList.addTask('Breakfast at 8:00 AM');
todoList.addTask('Meeting at 12:00 PM');
todoList.displayTasks();
todoList.removeTask(0);
todoList.displayTasks();
Bu kodda todoList ob'ekti yaratilgan, u ichida tasks deb nomlangan massiv, shuningdek, vazifalarni qo'shish, o'chirish va ko'rsatish uchun metodlar mavjud.
*/
const todoList = {
    tasks: [],
    addTask(task){
        if(!this.tasks.includes(task)){
            this.tasks.push(task)
            return "A NEW TASK HAS BEEN ADDED TO THE TASKS LIST"
        }
        else{
            return "THIS TASK IS ALREADY IN THE TASKS LIST"
        }
    },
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
    },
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
console.log(todoList.addTask('Breakfast at 8:00 AM'));
console.log(todoList.addTask('Meeting at 12:00 PM'));
console.log(todoList.displayTasks());
console.log(todoList.removeTask(0));
console.log(todoList.displayTasks());




