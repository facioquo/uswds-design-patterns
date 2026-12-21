import { Component, ChangeDetectionStrategy } from "@angular/core";

@Component({
  selector: "app-pattern-settings",
  templateUrl: "./pattern-settings.component.html",
  styleUrl: "./pattern-settings.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PatternSettingsComponent {
  protected readonly headingId = "summary-box-key-information";
}
