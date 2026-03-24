import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-todo',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo {
  todoForm: any;
  selectedMonth: any;
  monthSelected: boolean = false;

  constructor(
    public router: Router,
    public fb: FormBuilder,
  ) {
    const currentDate = new Date();
    this.selectedMonth = currentDate.toLocaleString('default', { month: 'long' });
  }

  januaryTasks: any[] = [
    { task: 'Buy Groceries', completed: false, amount: 500 },
    { task: 'Pay Utilities', completed: false, amount: 200 },
    { task: 'Pay Rent', completed: false, amount: 1500 },
  ];
  februaryTasks: any[] = [
    { task: 'Pay Rent', completed: false, amount: 1200 },
    { task: 'Buy Groceries', completed: false, amount: 570 },
    { task: 'Pay Utilities', completed: false, amount: 300 },
  ];
  marchTasks: any[] = [
    { task: 'Pay Rent', completed: false, amount: 1590 },
    { task: 'Pay Utilities', completed: false, amount: 200 },
    { task: 'Buy Groceries', completed: false, amount: 500 },
  ];

  ngOnInit(): void {
    this.todoForm = this.fb.group({
      month: ['', Validators.required],
      task: ['', Validators.required],
      amount: ['', Validators.required],
    });
  }

  onChange(event: any) {
    this.selectedMonth = event.target.value;
    this.monthSelected = true;
    this.getFilteredTasks();
  }

  getFilteredTasks() {
    switch (this.selectedMonth?.toLowerCase()) {
      case 'january':
        return this.januaryTasks;
      case 'february':
        return this.februaryTasks;
      case 'march':
        return this.marchTasks;
      default:
        return [];
    }
  }

  calculateTotalAmount(amount: any) {
    const tasks = this.getFilteredTasks();
    return tasks.filter((task) => !task.completed).reduce((total, task) => total + task.amount, 0);
  }

  getTaskForMonth(month: string): any[] {
    switch (month.toLowerCase()) {
      case 'january':
        return this.januaryTasks;
      case 'february':
        return this.februaryTasks;
      case 'march':
        return this.marchTasks;
      default:
        return [];
    }
  }

  saveTask() {
    const newTask = this.todoForm.value;
    if (!newTask.month || !newTask.task || !newTask.amount) {
      alert('Please fill in all fields');
      return;
    }
    switch (this.selectedMonth.toLowerCase()) {
      case 'january':
        this.januaryTasks.push(newTask);
        break;
      case 'february':
        this.februaryTasks.push(newTask);
        break;
      case 'march':
        this.marchTasks.push(newTask);
        break;
    }
    this.todoForm.reset();
    this.todoForm.patchValue({ month: '', task: '', amount: '' });
  }

  saveForm() {
    console.log('Form saved');
  }

  onBack() {
    this.router.navigate(['/budget-planner/dashboard']);
  }

  toggleTaskCompletion(task: any) {
    task.completed = !task.completed;
  }
}
