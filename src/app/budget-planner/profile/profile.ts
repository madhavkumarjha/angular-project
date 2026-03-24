import { Component } from '@angular/core';
import { SideNav } from "../side-nav/side-nav";
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [SideNav,ReactiveFormsModule,CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  user: any = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1234567890',
    username: 'johndoe',
    memberSince: new Date('2022-01-01'),
    currency: 'USD',
    defaultBudgetLimit: 1000
  };

}
