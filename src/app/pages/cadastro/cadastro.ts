import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-cadastro',
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css'
})
export class Cadastro {
  nome: string = '';
  email: string = '';
  senha: string = '';

  constructor(
    private router: Router,
    private auth: AuthService
  ) {}

  cadastrar() {
    if (
      this.nome.trim() !== '' &&
      this.email.trim() !== '' &&
      this.senha.trim() !== ''
    ) {
      this.auth.login();
      this.router.navigate(['/produtos']);
    } else {
      alert('Preencha todos os campos.');
    }
  }
}
