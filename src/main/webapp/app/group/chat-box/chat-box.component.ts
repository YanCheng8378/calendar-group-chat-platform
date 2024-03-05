import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-chat-box',
  templateUrl: './chat-box.component.html',
  styleUrls: ['./chat-box.component.scss'],
})
export class ChatBoxComponent implements OnInit {
  showModal: boolean = false;
  pollTitle: string = '';
  options = [
    { label: 'School gymnasium (recommended by system)', value: 'schoolGym' },
    { label: 'City gymnasium', value: 'cityGym' },
    { label: 'Basketball Club', value: 'basketballClub' },
  ];
  selectedOption: string = '';
  recordName: boolean = false;
  shareResults: boolean = true;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    console.log('Modal initial state:', this.showModal);
  }

  // 显示模态框的方法
  openModal(): void {
    this.showModal = true;
    this.cdr.detectChanges();
    console.log('Modal state after open:', this.showModal);
  }

  // 隐藏模态框的方法
  closeModal(): void {
    this.showModal = false;
    this.cdr.detectChanges();
    console.log('Modal state after close:', this.showModal);
  }

  addOption(): void {
    // Add logic to add a new option
  }

  launchPoll(): void {
    // Add logic to launch the poll
  }
}
