import { Component, OnInit } from '@angular/core';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faComments, faIdCard, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'jhi-group',
  templateUrl: './group.component.html',
  styleUrls: ['./group.component.scss'],
})
export class GroupComponent implements OnInit {
  constructor(library: FaIconLibrary) {
    library.addIcons(faComments, faIdCard, faSignOutAlt);
  }

  ngOnInit(): void {}
}
