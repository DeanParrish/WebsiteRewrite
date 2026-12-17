import {
  Component,
  OnInit,
  EventEmitter,
  Output,
  Inject,
  ChangeDetectionStrategy,
} from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import {
  Validators,
  UntypedFormGroup,
  UntypedFormControl,
} from "@angular/forms";
import { CustomerDataService } from "../../services/customer-data.service";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-customer-info-add",
  templateUrl: "./customer-info-add-modal.component.html",
  exportAs: "newQuestionModal",
  styleUrls: ["../../styles/modals.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class CustomerInfoAddComponent implements OnInit {
  personForm: UntypedFormGroup;

  statesArray = [
    "Alabama",
    "Alaska",
    "American Samoa",
    "Arizona",
    "Arkansas",
    "California",
    "Colorado",
    "Connecticut",
    "Delaware",
    "District of Columbia",
    "Federated States of Micronesia",
    "Florida",
    "Georgia",
    "Guam",
    "Hawaii",
    "Idaho",
    "Illinois",
    "Indiana",
    "Iowa",
    "Kansas",
    "Kentucky",
    "Louisiana",
    "Maine",
    "Marshall Islands",
    "Maryland",
    "Massachusetts",
    "Michigan",
    "Minnesota",
    "Mississippi",
    "Missouri",
    "Montana",
    "Nebraska",
    "Nevada",
    "New Hampshire",
    "New Jersey",
    "New Mexico",
    "New York",
    "North Carolina",
    "North Dakota",
    "Northern Mariana Islands",
    "Ohio",
    "Oklahoma",
    "Oregon",
    "Palau",
    "Pennsylvania",
    "Puerto Rico",
    "Rhode Island",
    "South Carolina",
    "South Dakota",
    "Tennessee",
    "Texas",
    "Utah",
    "Vermont",
    "Virgin Island",
    "Virginia",
    "Washington",
    "West Virginia",
    "Wisconsin",
    "Wyoming",
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public customerService: CustomerDataService,
    public thisDialogRef: MatDialogRef<CustomerInfoAddComponent>,
    @Inject(MAT_DIALOG_DATA) public modalData: any,
  ) {}

  ngOnInit() {
    this.personForm = new UntypedFormGroup({
      firstName: new UntypedFormControl(),
      lastName: new UntypedFormControl(),
      phone1: new UntypedFormControl(),
      phone2: new UntypedFormControl(),
      phone3: new UntypedFormControl(),
      address: new UntypedFormControl(),
      city: new UntypedFormControl(),
      state: new UntypedFormControl(),
      zip: new UntypedFormControl(),
      comments: new UntypedFormControl(),
    });
  }

  onCloseCancel() {
    this.thisDialogRef.close();
  }

  onSubmit(values) {
    let data: any = {};
    data.firstName = values.firstName;
    data.lastName = values.lastName;
    data.phoneNumber1 = values.phone1;
    data.phoneNumber2 = values.phone2;
    data.phoneNumber3 = values.phone3;
    data.address = values.address;
    data.city = values.city;
    data.state = values.state;
    data.zip = values.zip;
    data.comments = values.comments;
    // //create new customer
    this.customerService.insertCustomer(data).subscribe((res) => {
      this.thisDialogRef.close(res);
      this.personForm.reset();
    });
  }
}
