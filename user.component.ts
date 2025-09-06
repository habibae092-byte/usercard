import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { User } from '../models/user';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})

export class UserComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  searchTerm: string = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
this.users = this.userService.getUsers();
    this.filteredUsers = this.users;
  }

  search() {
    if (this.searchTerm.trim() === '') {
      this.filteredUsers = this.users;
    } else {
      this.filteredUsers = this.users.filter(u =>
        u.email.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  getRoleColor(role: string): string {
    switch (role) {
      case 'admin':
        return '#dc2626'; // أحمر
      case 'moderator':
        return '#f59e0b'; // أصفر
      default:
        return '#16a34a'; // أخضر
    }
  }
}
