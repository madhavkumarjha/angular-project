import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  selector: 'app-side-nav',
  imports: [MatIconModule],
  templateUrl: './side-nav.html',
  styleUrl: './side-nav.css',
})
export class SideNav {
  isSlideOut:boolean = false;
  constructor(private router:Router){}

  toggleSlideOut(): void {
    this.isSlideOut = !this.isSlideOut;
  }

  onDashboard(){
    this.router.navigate(['./budget-planner/dashboard'])
  }
  onProfile(){
    this.router.navigate(['./budget-planner/profile'])
  }
  onHistory(){
    this.router.navigate(['./budget-planner/history'])
  }
  onLogout(){
    this.router.navigate(['./budget-planner/login'])
  }
}
