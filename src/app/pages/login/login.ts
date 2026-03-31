import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email: string = '';
  senha: string = '';

  constructor(
    private router: Router,
    private auth: AuthService
  ) {}

  entrar() {
    if (this.email.trim() !== '' && this.senha.trim() !== '') {
      this.auth.login();
      this.router.navigate(['/produtos']);
    } else {
      alert('Preencha email e senha.');
    }
  }
}
