import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-income',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './income.html',
  styleUrl: './income.css',
})
export class Income {
  incomeForm: any;
  selectedMonth: any;
  monthSelected: boolean = false;

  januaryIncome: any[] = [
    { source: 'Salary', amount: 5000, investments: '401(k)' },
    { source: 'freelancing', amount: 1000, investments: 'stocks' },
  ];
  februaryIncome: any[] = [
    { source: 'Salary', amount: 5500, investments: '401(k)' },
    { source: 'Rental Income', amount: 890, investments: 'Real Estate' },
  ];
  marchIncome: any[] = [
    { source: 'Salary', amount: 5200, investments: '401(k)' },
    { source: 'freelancing', amount: 1200, investments: 'stocks' },
    { source: 'Rental Income', amount: 800, investments: 'Real Estate' },
  ];

  constructor(
    public fb: FormBuilder,
    public router: Router,
  ) {
    const currentDate = new Date();
    this.selectedMonth = currentDate.toLocaleString('default', { month: 'long' });
  }

  ngOnInit(): void {
    this.incomeForm = this.fb.group({
      month: ['', Validators.required],
      source: ['', Validators.required],
      amount: ['', Validators.required],
      investments: ['', Validators.required],
    });
  }

  onChange(event: any) {
    this.selectedMonth = event.target.value;
    this.monthSelected = true;
    this.getFilteredIncomes();
  }

  calculatedTotalIncome(month: string): number {
    if (!month) return 0;
    const lowerMonth = month.toLowerCase(); // Ensure it matches your switch cases
    let totalIncome = 0;
    for (const income of this.getIncomesForMonth(lowerMonth)) {
      totalIncome += income.amount;
    }
    return totalIncome;
  }

  getIncomesForMonth(month: string): any {
    switch (month) {
      case 'january':
        return this.januaryIncome;

      case 'february':
        return this.februaryIncome;

      case 'march':
        return this.marchIncome;

      default:
        return [];
    }
  }

  getFilteredIncomes() {
    let filteredIncomes: any[] = [];
    switch (this.selectedMonth) {
      case 'january':
        filteredIncomes = [...this.januaryIncome];
        break;
      case 'february':
        filteredIncomes = [...this.februaryIncome];
        break;
      case 'march':
        filteredIncomes = [...this.marchIncome];
        break;
      default:
        break;
    }
    return filteredIncomes;
  }

  onSubmit() {
    if (this.incomeForm.valid) {
      const newIncome = this.incomeForm.value;
      switch (this.selectedMonth) {
        case 'january':
          this.januaryIncome.push(newIncome);
          break;
        case 'february':
          this.februaryIncome.push(newIncome);
          break;
        case 'march':
          this.marchIncome.push(newIncome);
          break;
        default:
          break;
      }
      this.incomeForm.reset();
      this.incomeForm.patchValue({ month: '', source: '', amount: '', investments: '' });
    }
  }

  saveForm() {
    console.log('Form saved');
  }

  onBack() {
    this.router.navigate(['/budget-planner/dashboard']);
  }
}
