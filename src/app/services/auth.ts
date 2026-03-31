import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  logado: boolean = false;

  login() {
    this.logado = true;
  }

  logout() {
    this.logado = false;
  }

  estaLogado() {
    return this.logado;
  }
}
