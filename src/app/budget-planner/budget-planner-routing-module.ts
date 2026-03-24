import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './login/login';
// import { SideNav } from './side-nav/side-nav';
import { Dashboard } from './dashboard/dashboard';
import { History } from './history/history';
import { Profile } from './profile/profile';
import { Income } from './income/income';
import { Expense } from './expense/expense';
import { Todo } from './todo/todo';

const routes: Routes = [
  {path:'login',component:Login},
  {path:'dashboard',component:Dashboard},
  {path:'income',component:Income},
  {path:'expense',component:Expense},
  {path:'history',component:History},
  {path:'profile',component:Profile},
  {path:'todo',component:Todo}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BudgetPlannerRoutingModule { }
