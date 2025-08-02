import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonFabButton, IonFab, IonImg, IonCol, IonRow, IonGrid } from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { PhotoService } from '../services/photo.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [ExploreContainerComponent, CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonFabButton, IonFab, IonImg, IonCol, IonRow, IonGrid]
})
export class Tab2Page implements OnInit {

  constructor(public photoService: PhotoService) {}

  async ngOnInit() {
    await this.photoService.loadSaved();
  }
  addPhotoToGallery() {
  this.photoService.addNewToGallery();
}
}
