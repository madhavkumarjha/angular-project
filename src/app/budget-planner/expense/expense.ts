import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-expense',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './expense.html',
  styleUrl: './expense.css',
})
export class Expense {
  expenseForm: any;
  selectedMonth: any;
  monthSelected: boolean = false;

  januaryExpenses: any[] = [
    { category: 'Rent', amount: 1500 },
    { category: 'Groceries', amount: 300 },
    { category: 'Utilities', amount: 200 },
  ];
  februaryExpenses: any[] = [
    { category: 'Rent', amount: 1000 },
    { category: 'Groceries', amount: 320 },
    { category: 'Utilities', amount: 210 },
  ];
  marchExpenses: any[] = [
    { category: 'Rent', amount: 1900 },
    { category: 'Groceries', amount: 350 },
    { category: 'Utilities', amount: 220 },
  ];

  constructor(
    public router: Router,
    public fb: FormBuilder,
  ) {
    const currentDate = new Date();
    this.selectedMonth = currentDate.toLocaleString('default', { month: 'long' });
  }

  ngOnInit(): void {
    this.expenseForm = this.fb.group({
      month: ['', Validators.required],
      category: ['',Validators.required],
      amount: ['',Validators.required],
    });
  }

  onChange(event: any) {
    this.selectedMonth = event.target.value;
    this.monthSelected = true;
    this.getFilteredExpenses();
  }

getFilteredExpenses() {
  // Use the actual arrays so the template sees the updates
  switch (this.selectedMonth?.toLowerCase()) {
    case 'january':
      return this.januaryExpenses;
    case 'february':
      return this.februaryExpenses;
    case 'march':
      return this.marchExpenses;
    default:
      return [];
  }
}

  calculatedTotalExpenses(month: string): number {
    if (!month) return 0;
    const lowerMonth = month.toLowerCase(); // Ensure it matches your switch cases
    let totalExpenses = 0;
    for (const expense of this.getExpensesForMonth(lowerMonth)) {
      totalExpenses += expense.amount;
    }
    return totalExpenses;
  }

  getExpensesForMonth(month: string): any[] {
    switch (month) {
      case 'january':
        return this.januaryExpenses;
      case 'february':
        return this.februaryExpenses;
      case 'march':
        return this.marchExpenses;
      default:
        return [];
    }
  }

  saveExpense() {
    const newExpense = this.expenseForm.value ;
    if (!newExpense.month || !newExpense.category || !newExpense.amount) {
      alert('Please fill in all fields');
      return;
    }
    switch (this.selectedMonth.toLowerCase()) {
      case 'january':
        this.januaryExpenses.push(newExpense);
        break;
      case 'february':
        this.februaryExpenses.push(newExpense);
        break;
      case 'march':
        this.marchExpenses.push(newExpense);
        break;
      default:
        break;
    }
    this.expenseForm.reset();
    this.expenseForm.patchValue({ month: '', category: '', amount: '' });
  }

  saveForm() {
    console.log('Form saved');
  }

  onBack() {
    this.router.navigate(['/budget-planner/dashboard']);
  }
}
