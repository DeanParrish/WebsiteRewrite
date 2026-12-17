import { Component, Inject, OnInit, DOCUMENT } from '@angular/core';

import { AuthService } from 'src/app/services/authservice.service';

@Component({
    selector: 'app-logoutlink',
    templateUrl: './logoutlink.component.html',
    styleUrls: ['./logoutlink.component.css'],
    standalone: false
})
export class LogoutlinkComponent implements OnInit {

  constructor(
    public auth: AuthService,
    @Inject(DOCUMENT) private doc: Document
  ) {}

  ngOnInit(): void {}

  logout(): void {
    this.auth.doLogOut();
  }

}
