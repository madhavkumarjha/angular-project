import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { SideNav } from '../side-nav/side-nav';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [MatIconModule, SideNav, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  constructor(public router: Router) {}
  lastMonthsIncome = [
    { month: 'Jan', income: 1500 },
    { month: 'Feb', income: 2000 },
    { month: 'Mar', income: 1800 },
  ];
  currentMonthIncome = 2000;

  lastMonthsExpense = [
    { month: 'Jan', income: 1500 },
    { month: 'Feb', income: 2000 },
    { month: 'Mar', income: 1800 },
  ];
  currentMonthExpense = 1500;

  todoTransactions = [
    { description: 'Rent and utilities' },
    { description: 'Groceries and dining' },
    { description: 'Travel and fuel' },
    { description: 'Subscriptions and shopping' },
    { description: 'Medical and household items' },
    { description: 'Entertainment and outings' },
  ];

  totalCurrentMonthIncome=2000;
  totalCurrentMonthExpense=1500;

  onIncome() {
    this.router.navigate(['./budget-planner/income']);
  }
  onExpense() {
    this.router.navigate(['./budget-planner/expense']);
  }

  onTodo() {
    this.router.navigate(['./budget-planner/todo']);
  }

  get currentMonthSavings():number{
    return this.totalCurrentMonthIncome-this.currentMonthExpense
  }
}
