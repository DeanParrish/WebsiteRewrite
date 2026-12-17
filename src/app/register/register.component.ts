import { Component, OnInit, ChangeDetectionStrategy } from "@angular/core";
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
//import { ToastrService } from 'ngx-toastr';

import { UserService } from "../services/user-service.service";
@Component({
  selector: "app-register",
  templateUrl: "./register.component.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class RegisterComponent implements OnInit {
  constructor(
    private formBuilder: UntypedFormBuilder,
    private router: Router,
    private userService: UserService,
    //private toastr: ToastrService
  ) {}
  registerForm: UntypedFormGroup;
  loading = false;
  submitted = false;

  ngOnInit() {
    this.registerForm = this.formBuilder.group({
      firstName: ["", Validators.required],
      lastName: ["", Validators.required],
      phone: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(6)]],
    });
  }

  get fval() {
    return this.registerForm.controls;
  }

  onFormSubmit() {
    this.submitted = true;
    // return for here if form is invalid
    if (this.registerForm.invalid) {
      return;
    }
    this.loading = true;
    this.userService.register(this.registerForm.value).subscribe(
      (data) => {
        alert("User Registered successfully!!");
        this.router.navigate(["/login"]);
      },
      (error) => {
        //this.toastr.error(error.error.message, 'Error');
        this.loading = false;
      },
    );
  }
}
