import { TestBed } from "@angular/core/testing";
import { Meta } from "@angular/platform-browser";
import { provideRouter, Router, TitleStrategy } from "@angular/router";
import { AppTitleStrategy } from "@services/app-title.strategy";

describe("SEO via TitleStrategy + route data", () => {
  it("resolve titles and meta and apply to Meta service", async () => {
    await TestBed.configureTestingModule({
      providers: [
        Meta,
        { provide: TitleStrategy, useClass: AppTitleStrategy },
        provideRouter([
          {
            path: "",
            title: "Home",
            data: { meta: { description: "design pattern idea book" } },
            children: []
          },
          {
            path: "bubbles",
            title: "Floating bubbles",
            data: {
              meta: {
                description: "floating collection of bubble",
                image: "/assets/thumbnails/bubbles.png?v=YYYY.MM.DD"
              }
            },
            children: []
          }
        ])
      ]
    }).compileComponents();

    const meta = TestBed.inject(Meta);
    const router = TestBed.inject(Router);

    await router.navigateByUrl("/");
    expect(meta.getTag("name='description'")?.content).toContain("design pattern idea book");

    await router.navigateByUrl("/bubbles");
    expect(meta.getTag("name='description'")?.content).toContain("floating collection of bubble");
    expect(meta.getTag("property='og:image'")?.content).toContain("bubbles.png");
  });
});
