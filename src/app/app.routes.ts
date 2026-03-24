import { Routes } from '@angular/router';

export const routes: Routes = [
    {
      path: 'budget-planner',
      // ADD THE 'import' KEYWORD HERE:
      loadChildren: () => import('./budget-planner/budget-planner-module').then(m => m.BudgetPlannerModule)
    },
];