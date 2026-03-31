import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Header } from '../../shared/header/header';
import { Footer } from '../../shared/footer/footer';

@Component({
  selector:'app-produtos',
  imports:[NgFor,NgIf,FormsModule,Header,Footer],
  templateUrl:'./produtos.html',
  styleUrl:'./produtos.css'
})
export class Produtos{

  pesquisa:string='';

  produtoSelecionado:any=null;

  produtos=[
    {
      nome:'Notebook Gamer',
      preco:4599.90,
      imagem:'img/notebook.jpg',
      descricao:'Notebook gamer com RTX,16GB RAM e SSD rápido.Ideal para jogos e programação.'
    },
    {
      nome:'Mouse RGB',
      preco:149.90,
      imagem:'img/mouse.jpg',
      descricao:'Mouse gamer RGB com alta precisão e iluminação customizável.'
    },
    {
      nome:'Teclado Mecânico',
      preco:299.90,
      imagem:'img/teclado.jpg',
      descricao:'Teclado mecânico com switches azuis e iluminação LED.'
    },
    {
      nome:'Headset',
      preco:199.90,
      imagem:'img/headset.jpg',
      descricao:'Headset com som surround e microfone com cancelamento.'
    },
    {
      nome:'Monitor',
      preco:899.90,
      imagem:'img/monitor.jpg',
      descricao:'Monitor 24 polegadas Full HD 144hz.'
    },
    {
      nome:'Cadeira Gamer',
      preco:1299.90,
      imagem:'img/cadeira.jpg',
      descricao:'Cadeira confortável para longas sessões de jogos e aproveitamento contínuo.'
    },
    {
      nome:'Cadeira Ergonômica',
      preco:2000.00,
      imagem:'img/cadeira 2.jpg',
      descricao:'Cadeira ergonômica confortável para longas sessões de atividades e aproveitamento contínuo.'
    },
    {
      nome:'Computador Gamer',
      preco:4500.00,
      imagem:'img/computador.jpg',
      descricao:'Cadeira ergonômica confortável para longas sessões.'
    }
  ];

  get produtosFiltrados(){
    return this.produtos.filter(produto=>
      produto.nome.toLowerCase().includes(this.pesquisa.toLowerCase())
    );
  }

  abrirDetalhes(produto:any){
    this.produtoSelecionado=produto;
  }

  fecharDetalhes(){
    this.produtoSelecionado=null;
  }

}
