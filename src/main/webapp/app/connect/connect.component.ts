import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'jhi-connect',
  templateUrl: './connect.component.html',
  styleUrls: ['./connect.component.scss'],
})
export class ConnectComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}

  showImport(importType: string): void {
    document.querySelectorAll('.button-wrapper').forEach(wrapper => {
      const button = wrapper.querySelector('.round-button');
      if (button && wrapper.id != 'import-' + importType) {
        (wrapper as HTMLElement).style.display = 'none';
      }
    });
    const importElement = document.getElementById(`import-${importType}-container`);
    if (importElement) {
      (importElement as HTMLElement).style.display = 'flex';
    }
  }

  cancelImport(): void {
    document.querySelectorAll('.button-wrapper').forEach(wrapper => {
      (wrapper as HTMLElement).style.display = 'block';
    });
    document.querySelectorAll('.import-options').forEach(importElement => {
      (importElement as HTMLElement).style.display = 'none';
    });
  }
}
