import { DatePipe, NgClass, NgIf } from '@angular/common';
import { Component,OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-my-tasks',
  imports: [FormsModule,DatePipe,NgClass,NgIf],
  templateUrl: './my-tasks.html',
  styleUrl: './my-tasks.css'
})
export class MyTasks implements OnInit {
  task: { title: string, completed: boolean, date: Date }[] = [];
  lastDeleted: { title: string, completed: boolean, date: Date }[] = [];
newtask:string='';
 today=new Date();

 ngOnInit(){
   const savedTask=localStorage.getItem('tasks');
   if(savedTask){
    this.task=JSON.parse(savedTask)
   }
 }
  ifAdd() {
    if (this.newtask.trim() === '') {
      alert('please write your task')
    }
else{this.task.push({
      title: this.newtask.trim(),
      completed: false,
      date: new Date()
    });}
    

    this.newtask = '';
    this.saveTasks();
  }
 toggleComplete(index: number) {
 
  this.task[index].completed = !this.task[index].completed;

   
  localStorage.setItem('tasks', JSON.stringify(this.task));

   
 if (this.task[index].completed) {


   const taskElement = document.getElementById(`task-${index}`);
    if (taskElement) {
      taskElement.classList.add('fade-out');
    }
  this.lastDeleted = [this.task[index]];
  
  // اخفي زرار الـ Undo بعد 5 ثواني
  setTimeout(() => {
    this.lastDeleted = [];
  }, 3000);

  setTimeout(() => {
    this.task = this.task.filter((_, i) => i !== index);
    localStorage.setItem('tasks', JSON.stringify(this.task));
  }, 1000);
}

}

delet(index:number){
  this.lastDeleted = [this.task[index]];
  this.task.splice(index,1);
   this.saveTasks();
}
saveTasks(){
  localStorage.setItem('tasks',JSON.stringify(this.task));
}
deletall() {
   this.lastDeleted = [...this.task];
  this.task =[];
 this.saveTasks();
}
restor(){
 if (this.lastDeleted.length > 0) {
    this.task.push(...this.lastDeleted);
    this.lastDeleted = [];  
    this.saveTasks();
  }
}
}
