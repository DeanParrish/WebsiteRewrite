import {
  Component,
  OnInit,
  Input,
  ChangeDetectionStrategy,
} from "@angular/core";
import { Observable } from "rxjs";
import { AuthService } from "../../services/authservice.service";

@Component({
  selector: "app-navbar",
  templateUrl: "./navbar.component.html",
  styleUrls: ["./navbar.component.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class NavbarComponent implements OnInit {
  activeNode: string;
  constructor(public auth: AuthService) {}

  ngOnInit() {}

  logout() {
    this.auth.doLogOut();
  }
}
