import { Component, OnInit, ChangeDetectionStrategy } from "@angular/core";

@Component({
  selector: "app-test-component",
  templateUrl: "./test-component.component.html",
  styleUrls: ["./test-component.component.css"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class TestComponentComponent implements OnInit {
  constructor() {}

  ngOnInit() {}
}
