import { Component, OnInit, ChangeDetectionStrategy } from "@angular/core";
import {
  Form,
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
  ValidationErrors,
  ValidatorFn,
} from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { MatIconRegistry } from "@angular/material/icon";
import { DomSanitizer } from "@angular/platform-browser";
import { AuthService } from "../../services/authservice.service";

const googleLogoURL =
  "https://raw.githubusercontent.com/fireflysemantics/logo/master/Google.svg";

@Component({
  selector: "app-registerfirebase",
  templateUrl: "./registerfirebase.component.html",
  styleUrls: ["./registerfirebase.component.css"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class RegisterfirebaseComponent implements OnInit {
  errorMessage: string;
  successMessage: string;
  registerForm: any;
  registerEmailClicked: boolean;
  constructor(
    private authService: AuthService,
    private matIconRegistry: MatIconRegistry,
    private domSanitizer: DomSanitizer,
    private dialog: MatDialog,
  ) {
    this.matIconRegistry.addSvgIcon(
      "imgGoogle",
      this.domSanitizer.bypassSecurityTrustResourceUrl(googleLogoURL),
    );
    this.registerForm = new UntypedFormGroup(
      {
        email: new UntypedFormControl(),
        password: new UntypedFormControl("", [
          Validators.required,
          Validators.minLength(10),
        ]),
        passwordConfirm: new UntypedFormControl("", [
          Validators.required,
          Validators.minLength(10),
        ]),
      },
      { validators: this.passwordErrorValidator },
    );
  }

  ngOnInit(): void {}

  showEmailForm() {
    this.registerEmailClicked = true;
  }

  passwordErrorValidator: ValidatorFn = (
    control: UntypedFormGroup,
  ): ValidationErrors | null => {
    const password = control.get("password");
    const repeatPassword = control.get("passwordConfirm");
    return password.value != repeatPassword.value
      ? { passwordError: true }
      : null;
  };

  loginWithGoogle() {
    this.authService.doGoogleLogin().then(
      (res) => {
        this.dialog.closeAll();
      },
      (rej) => {
        this.errorMessage = rej;
      },
    );
  }

  tryRegister(value) {
    if (!this.registerForm.errors) {
      this.authService.doRegister(value).then(
        (res) => {
          this.errorMessage = "";
          this.successMessage = "Your account has been created";
          this.dialog.closeAll();
        },
        (err) => {
          this.errorMessage = err.message;
          this.successMessage = "";
        },
      );
    }
  }
}
