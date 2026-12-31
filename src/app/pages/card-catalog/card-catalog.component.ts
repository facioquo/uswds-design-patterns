import {
  Component,
  type OnInit,
  ChangeDetectionStrategy,
  afterNextRender,
  inject,
  Injector
} from "@angular/core";

import { UtilityService } from "@services/utility.service";
import { type Card } from "@components/site-card/card.model";
import { type Image, IMAGES } from "../image.model";
import { PatternHeaderComponent } from "@components/pattern-header/pattern-header.component";
import { NgOptimizedImage } from "@angular/common";
import { PatternSettingsComponent } from "@components/pattern-settings/pattern-settings.component";
import { FormsModule } from "@angular/forms";
import { PatternFooterComponent } from "@components/pattern-footer/pattern-footer.component";

export const ID = "card-catalog";

@Component({
  selector: "app-card-catalog",
  templateUrl: "./card-catalog.component.html",
  styleUrl: "./card-catalog.component.scss",
  imports: [
    PatternHeaderComponent,
    NgOptimizedImage,
    PatternSettingsComponent,
    FormsModule,
    PatternFooterComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CardCatalogComponent implements OnInit {
  readonly u = inject(UtilityService);
  readonly #injector = inject(Injector);

  images: Image[] = IMAGES;
  autoScroll = false;
  classic = false;

  public pattern: Card = this.u.getPatternCard(ID);
  public page = 0;
  public pages = 0;
  public pageSize = 24;
  public pageMax = 180;
  public maxCards = 840;
  public totalCards = this.maxCards;

  public cards: Card[] = [];
  public cardStart = 1;
  public cardEnd = this.cardStart + this.pageSize;

  ngOnInit(): void {
    // load initial page
    this.resetCardCatalog();
  }

  showPage(page: number, skipScroll = false): void {
    // increment page
    this.page = page;
    let scrollId = "";

    // get images
    this.cardStart = (this.page - 1) * this.pageSize + 1;
    this.cardEnd = this.cardStart - 1;

    const idxStart = this.cardStart - 1;
    const idxEnd = this.cardStart + this.pageSize - 1;

    // only show current page (classic pagination)
    if (this.classic) {
      this.cards = [];
    }

    // add new cards
    for (const [offset, image] of this.images.slice(idxStart, idxEnd).entries()) {
      const i = idxStart + offset;

      // define new card
      const card: Card = {
        id: `card-${image.id}`,
        title: this.u.randomWords(15, 65),
        description: `<small>Photo by ${image.author}.</small><br />${this.u.randomWords(25, 90)}.`,
        link: image.url,
        image: `/assets/stock/${image.id}-600x315.webp`
      };

      // set scroll target to first new card
      // (only if not already set)
      if (i === idxStart) {
        scrollId = card.id;
      }

      // add to collection
      if (i < this.totalCards) {
        this.cards.push(card);
        this.cardEnd++;
      } else {
        return;
      }
    }

    // scroll when appropriate
    if (this.autoScroll && !skipScroll) {
      this.u.scrollToStart(scrollId, 500);
    }
  }

  showAll(): void {
    const nextCard = this.images.at(this.page * this.pageSize + 1);

    // add remaining cards
    for (let i = this.page; i < this.pages; i++) {
      this.showPage(i, true);
    }

    // scroll to first new card
    if (this.autoScroll && nextCard) {
      this.u.scrollToStart(`card-${nextCard.id}`, 500);
    }
  }

  // CATALOG SETTINGS

  keepSliderInPlace(slider: HTMLInputElement): void {
    // Both the paging buttons and the cards above the slider can change height.
    const top = slider.getBoundingClientRect().top;
    afterNextRender(
      () => {
        const shift = slider.getBoundingClientRect().top - top;
        if (shift) window.scrollBy({ top: shift, behavior: "instant" });
      },
      { injector: this.#injector }
    );
  }

  changeTotalCards(): void {
    // maintain a rational page size
    this.pageMax = Math.min(180, this.totalCards);
    this.pageSize = Math.min(this.pageSize, this.pageMax);
    this.resetCardCatalog(true);
  }

  changePageSize(): void {
    this.cards = [];
    this.updatePageCount();
    this.showPage(1, true);
    this.u.scrollToEnd("settings", 0);
  }

  updatePageCount(): void {
    this.pages = Math.ceil(this.totalCards / this.pageSize);
  }

  resetCardCatalog(skipScroll = false): void {
    this.cards = [];
    this.updatePageCount();
    this.showPage(1, skipScroll);
  }
}
