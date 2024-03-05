import { Component, OnInit } from '@angular/core';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faComments, faIdCard, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'jhi-group',
  templateUrl: './group.component.html',
  styleUrls: ['./group.component.scss'],
})
export class GroupComponent implements OnInit {
  showChatBox: boolean = false;
  showExitModal = false; // 控制退出模态窗口是否显示的属性

  constructor(library: FaIconLibrary) {
    library.addIcons(faComments, faIdCard, faSignOutAlt);
  }

  ngOnInit(): void {}
  toggleChatBox(): void {
    this.showChatBox = !this.showChatBox;
  }
  //Exits
  toggleExitModal(): void {
    console.log('Exit confirmed');
    this.showExitModal = !this.showExitModal; // 切换退出模态窗口的显示状态
  }

  confirmExit(): void {
    // 实现确认退出的逻辑

    // 这里添加退出应用的逻辑，比如调用服务来处理注销或者导航到登录页面
    // this.authService.logout();
    // this.router.navigate(['/login']);
    // 关闭模态窗口
    this.showExitModal = false;
  }

  //MemberList
  showModal = false; // 控制模态窗口是否显示的属性

  toggleMemberListModal(): void {
    this.showModal = !this.showModal; // 切换模态窗口的显示状态
  }
}
