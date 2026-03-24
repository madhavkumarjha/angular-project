import { Component } from '@angular/core';
import { SideNav } from '../side-nav/side-nav';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-history',
  imports: [SideNav, ReactiveFormsModule, CommonModule],
  templateUrl: './history.html',
  styleUrl: './history.css',
})
export class History {
  expensesHistory: any;
  selectedMonth: any;
  monthSelected: boolean = false;

  constructor(
    public router: Router,
    public fb: FormBuilder,
  ) {
    const currentDate = new Date();
    this.selectedMonth = currentDate.toLocaleString('default', { month: 'long' });
  }

  onChange(event: any) {
    this.selectedMonth = event.target.value;
    this.monthSelected = true;
    this.getFilteredHistory();
  }

  ngOnInit(): void {
    this.expensesHistory = this.fb.group({
      month: ['',Validators.required],
    });
  }
  getFilteredHistory() {
    // This is a placeholder. In a real app, you'd fetch this from a service.
    switch (this.selectedMonth?.toLowerCase()) {
      case 'january':
        return [
          { category: 'Rent', amount: 1500 },
          { category: 'Groceries', amount: 300 },
          { category: 'Utilities', amount: 200 },
        ];
      case 'february':
        return [
          { category: 'Rent', amount: 1000 },
          { category: 'Groceries', amount: 320 },
          { category: 'Utilities', amount: 210 },
        ];
      case 'march':
        return [
          { category: 'Rent', amount: 1900 },
          { category: 'Groceries', amount: 350 },
          { category: 'Utilities', amount: 220 },
        ];
      default:
        return [];
    }
  }

  calculateTotal(month: string) {
    const history = this.getFilteredHistory();
    return history.reduce((total: number, item: any) => total + item.amount, 0);
  }

  onBack() {
    this.router.navigate(['/budget-planner/dashboard']);
  } 
}
