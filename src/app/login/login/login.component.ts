import { CommonModule } from '@angular/common';
import { Component, OnInit  } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {AppComponent} from '../../app.component'
import { Router } from '@angular/router';
import { HeaderComponent } from '../../shared/header/header.component';
import { LoginService } from '../../core/services/login.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  
  isAuthenticationCompleted: any;
  
  constructor(private router: Router, private loginService: LoginService){
    
  }

  ngOnInit(): void {
    
  }

  showHeaderAfterAuthentication() {
    this.isAuthenticationCompleted = true;
    this.loginService.setMostrar(this.isAuthenticationCompleted);
    sessionStorage.setItem('token', '12345');
    this.router.navigate(['/']);
  }

  togglePasswordVisibility() {
    let passwordInput = document.getElementById("eyeIcon") as HTMLInputElement;
    let eyeIcon = document.getElementById("eye-icon") as HTMLInputElement;
     
    if (passwordInput.type === "password") {
          passwordInput.type = "text";
          eyeIcon.className="bi bi-eye-fill";
      } else {
          passwordInput.type = "password";
          eyeIcon.className="bi bi-eye";
        /*  eyeIcon.classList.remove("bi bi-eye-fill");
          eyeIcon.classList.add("bi bi-eye");*/
      }
    }
   showSinginView(){
    this.router.navigate(['/l/singin']);
  }
}
