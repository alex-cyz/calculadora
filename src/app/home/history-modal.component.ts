import { Component, Input } from '@angular/core';

import {
  ModalController,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonButtons,
  IonList,
  IonItem,
  IonLabel
} from '@ionic/angular';

@Component({
  selector: 'app-history-modal',
  standalone: true,
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>Historial de operaciones</ion-title>

        <ion-buttons slot="end">
          <ion-button (click)="close()">Cerrar</ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <ion-list>
        @for (operation of history; track $index) {
          <ion-item>
            <ion-label>{{ operation }}</ion-label>
          </ion-item>
        }
      </ion-list>

    </ion-content>
  `,
  styles: [`
    ion-label {
      white-space: normal;
      font-size: 16px;
    }
  `],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonButtons,
    IonList,
    IonItem,
    IonLabel
  ]
})
export class HistoryModalComponent {

  @Input() history: string[] = [];

  constructor(
    private modalController: ModalController
  ) {}

  close() {
    this.modalController.dismiss();
  }
}
