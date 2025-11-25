import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular'; 
import { api } from '../services/api';
import { FirebaseService } from '../services/firebase';
import { RouterLink } from '@angular/router';

import { addIcons } from 'ionicons';
import { trashOutline, createOutline } from 'ionicons/icons';

@Component({
  selector: 'app-listar-contatos',
  templateUrl: './listar-contatos.page.html',
  styleUrls: ['./listar-contatos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule,RouterLink]
})
export class ListarContatosPage implements OnInit {
  
  private api = inject(api);
  private firebaseService = inject(FirebaseService);
  private alertController = inject(AlertController); 
  listaApi: any = [];
  listaFirebase: any = [];

  constructor() {
    addIcons({ trashOutline, createOutline });
  }

  ngOnInit() {
    this.api.getUsers().subscribe((data: any) => this.listaApi = data);

    this.firebaseService.getContatos().subscribe((data: any) => {
      this.listaFirebase = data;
    });
  }

  // --- FUNÇÃO DELETAR ---
  async deletar(id: string) {
    await this.firebaseService.deleteContato(id);
  }

  // --- FUNÇÃO EDITAR (Abre um Pop-up) ---
  async editar(contato: any) {
    const alert = await this.alertController.create({
      header: 'Editar Contato',
      inputs: [
        { name: 'nome', type: 'text', value: contato.nome, placeholder: 'Nome' },
        { name: 'email', type: 'text', value: contato.email, placeholder: 'E-mail' }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { 
          text: 'Salvar', 
          handler: (dadosAtualizados) => {
            this.firebaseService.updateContato(contato.id, dadosAtualizados);
          } 
        }
      ]
    });
    await alert.present();
  }
}