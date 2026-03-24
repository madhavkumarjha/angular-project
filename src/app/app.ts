import { Component, signal } from '@angular/core';
import { BudgetPlannerRoutingModule } from "./budget-planner/budget-planner-routing-module";
import { RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  imports: [BudgetPlannerRoutingModule,RouterOutlet,MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-project');
}
