import { Component, type OnInit, ChangeDetectionStrategy, inject } from "@angular/core";

import { UtilityService } from "@services/utility.service";
import { type Card } from "@components/site-card/card.model";
import { type Image, IMAGES } from "../image.model";
import { PatternHeaderComponent } from "@components/pattern-header/pattern-header.component";
import { PatternFooterComponent } from "@components/pattern-footer/pattern-footer.component";

export const ID = "bubbles";

@Component({
  selector: "app-bubbles",
  templateUrl: "./bubbles.component.html",
  styleUrl: "./bubbles.component.scss",
  imports: [PatternHeaderComponent, PatternFooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BubblesComponent implements OnInit {
  readonly u = inject(UtilityService);

  public pattern: Card = this.u.getPatternCard(ID);
  public cards: Card[] = [];
  private images: Image[] = IMAGES;

  ngOnInit(): void {
    // make random cards
    const max = 7;
    if (this.images.length === 0) return;
    for (let i = 0; i < max; i++) {
      const rand = this.u.randInt(this.images.length);
      const image = this.images.at(rand);
      if (!image) continue;

      const card: Card = {
        id: `bubble-${image.id}`,
        title: this.u.randomWords(20, 35),
        description: "",
        link: image.url,
        image: `/assets/stock/${image.id}-600x315.webp`
      };
      this.cards.push(card);
    }
  }
}
