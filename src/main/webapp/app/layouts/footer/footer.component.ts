import { Component, ViewChild } from '@angular/core';
import { PopupComponent } from '../../popup/popup.component'; // 请替换成正确的路径

@Component({
  selector: 'jhi-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  @ViewChild('popup') popup!: PopupComponent;

  openGDPR(): void {
    this.popup.showGDPR();
  }

  openDIPA(): void {
    this.popup.showDIPA();
  }
}
