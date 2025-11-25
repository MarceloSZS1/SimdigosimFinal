import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { IonicModule } from '@ionic/angular';
import { FirebaseService } from '../services/firebase';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-adicionar-contato',
  templateUrl: './adicionar-contato.page.html',
  styleUrls: ['./adicionar-contato.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule,RouterLink] 
})
export class AdicionarContatoPage {
  
  private firebaseService = inject(FirebaseService);
  private router = inject(Router);

  nome: string = '';
  email: string = '';

  async salvar() {
    const contato = { nome: this.nome, email: this.email };
    
    await this.firebaseService.addContato(contato);
    console.log('Salvo com sucesso!');
    
    this.router.navigate(['/listar-contatos']);
  }
}