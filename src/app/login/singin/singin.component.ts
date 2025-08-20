import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-singin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './singin.component.html',
  styleUrl: './singin.component.css'
})
export class SinginComponent implements OnInit{
 
 firstEye: boolean = false;
 secondEye: boolean = false;

  constructor(private router: Router){

  }

  ngOnInit(): void {
    this.firstEye = false;
    this.secondEye = false
  }

  eyeIconToggle() {
    var inputStatus = document.getElementById("eyeIconPassword") as HTMLInputElement;
    if (inputStatus.type === "password") {
        inputStatus.type = "text";
        this.firstEye = true;
    } else {
        inputStatus.type = "password";
        this.firstEye = false;
    }
  }

  eyeIconToggleConfirmation() {
    var inputStatus = document.getElementById("eyeIconConfirmation") as HTMLInputElement;
    if (inputStatus.type === "password") {
        inputStatus.type = "text";
        this.secondEye = true;
    } else {
        inputStatus.type = "password"; 
        this.secondEye = false;
    }
  }

  showLoginView() {
    this.router.navigate(['/l/login'])
  }
}
