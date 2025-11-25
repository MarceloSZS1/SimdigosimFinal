import { Injectable, inject } from '@angular/core';
// 1. ATUALIZE OS IMPORTS DO FIRESTORE AQUI:
import { Firestore, collection, addDoc, collectionData, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private firestore = inject(Firestore);

  getContatos(): Observable<any[]> {
    const contatoRef = collection(this.firestore, 'contatos');
    return collectionData(contatoRef, { idField: 'id' });
  }

  addContato(contato: any) {
    const contatoRef = collection(this.firestore, 'contatos');
    return addDoc(contatoRef, contato);
  }

  deleteContato(id: string) {
    const contatoDocRef = doc(this.firestore, `contatos/${id}`);
    return deleteDoc(contatoDocRef);
  }

  updateContato(id: string, contato: any) {
    const contatoDocRef = doc(this.firestore, `contatos/${id}`);
    return updateDoc(contatoDocRef, contato);
  }
}