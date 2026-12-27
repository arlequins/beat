import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const locale of ["ko", "en", "ja"]) {
  test(`${locale} home opens content directly and keeps settings on demand`, async ({
    page,
  }) => {
    const prefix = locale === "en" ? "" : `/${locale}`;
    await page.goto(`${prefix}/`);
    await expect(page.locator(".index-role")).toBeVisible();
    await expect(page.locator(".index-featured")).toBeVisible();
    const featuredCover = page.locator(".index-featured-media img");
    if ((page.viewportSize()?.width ?? 1280) <= 767) {
      await expect(featuredCover).toBeHidden();
    } else {
      await expect
        .poll(() =>
          featuredCover.evaluate(
            (image: HTMLImageElement) => image.naturalWidth,
          ),
        )
        .toBeGreaterThan(0);
    }
    await expect(page.locator(".index-featured h2 a")).toHaveAttribute(
      "href",
      `${prefix}/work/beat/`,
    );
    const destinations = page.locator(".index-destinations");
    await expect(destinations.getByRole("link")).toHaveCount(4);
    for (const path of ["posts", "gourmet", "fiction", "characters"]) {
      await expect(
        destinations.locator(`a[href="${prefix}/${path}/"]`),
      ).toBeVisible();
    }
    await destinations.locator(`a[href="${prefix}/characters/"]`).click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/characters/$`));
    await expect(page.locator(".site-home-mark")).toHaveAttribute(
      "href",
      `${prefix}/`,
    );
    await expect(page.locator(".character-card h2")).toHaveText([
      "Arlequin",
      "Lumen",
    ]);
    await expect(page.locator(".character-portrait img")).toHaveCount(2);
    await page.goto(`${prefix}/`);
    await expect(page.locator(".home-object")).toHaveCount(0);
    await expect(page.locator(".index-fiction")).toHaveAttribute(
      "href",
      `${prefix}/fiction/`,
    );
    await expect(page.locator(".index-fiction-novel")).toHaveCount(3);
    await expect(page.locator(".index-fiction-novel").first()).toContainText(
      "내일의 생활비",
    );
    await page.locator(".index-fiction").click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/fiction/$`));
    await expect(page.locator(".novel-episode").first()).toBeVisible();
    await page.goto(`${prefix}/`);
    const menu = page.locator("#site-menu");
    await expect(menu).toBeHidden();
    await page.locator(".site-menu-trigger").click();
    const languageLabel =
      locale === "ko" ? "언어" : locale === "ja" ? "言語" : "Language";
    await expect(
      menu.locator(".site-menu-settings > div").first().locator("span"),
    ).toHaveText(languageLabel);
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.locator(".career-languages a")).toHaveCount(3);
    await expect(page.locator(".portfolio-links a").first()).toHaveAttribute(
      "href",
      /^mailto:/,
    );
    for (const slug of ["line-ur-bot", "beat-agent"]) {
      await expect(
        page.locator(`#work a[href="${prefix}/work/${slug}/"]`),
      ).toBeVisible();
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      audit.violations.filter(
        ({ impact }) => impact === "serious" || impact === "critical",
      ),
    ).toEqual([]);
  });
}

for (const locale of ["en", "ja", "ko"]) {
  test(`${locale} portfolio replays local model evidence and keeps decisions local`, async ({
    page,
  }) => {
    const prefix = locale === "en" ? "" : `/${locale}`;
    await page.goto(`${prefix}/`);
    await expect(
      page.locator(".portfolio-links a[href*='agent-lab']"),
    ).toHaveCount(1);
    await page.locator(".model-replay").click();
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("#cases button")).toHaveCount(12);
    await page.locator("#retry").press("Enter");
    await expect(page.locator("#summary")).toContainText("11.96");
    await page.locator("#cases button").nth(7).click();
    await expect(page.locator(".log")).toHaveCount(2);
    await page.locator("#no").press("Space");
    await expect(page.locator("#verdict")).toContainText("X · None");
    await page.locator("#once").click();
    await expect(page.locator(".log")).toHaveCount(1);
    await expect(page.locator("#no")).toHaveAttribute("aria-pressed", "false");
    await page.goto(`${prefix}/posts/agent-lab-retry-cost/`);
    await expect(page.locator("article")).toContainText("2,622");
  });
}

test("home and featured work remain readable at narrow mobile widths", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");
  await expect(page.locator(".index-featured")).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  expect(
    await page
      .locator(".index-notes a > span")
      .first()
      .evaluate((element) => getComputedStyle(element).whiteSpace),
  ).toBe("normal");
});

test("home menu opens after a touch long press", async ({ page }) => {
  await page.goto("/ko/");
  const menu = page.locator("#site-menu");
  const trigger = page.locator(".site-menu-trigger");
  await expect(menu).toBeHidden();

  await trigger.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    element.dispatchEvent(
      new PointerEvent("pointerdown", {
        bubbles: true,
        clientX: rect.left + rect.width / 2,
        clientY: rect.top + rect.height / 2,
        pointerId: 1,
        pointerType: "touch",
        isPrimary: true,
      }),
    );
  });
  await page.waitForTimeout(700);
  await expect(menu).toBeVisible();

  await trigger.evaluate((element) => {
    element.dispatchEvent(
      new PointerEvent("pointerup", {
        bubbles: true,
        pointerId: 1,
        pointerType: "touch",
        isPrimary: true,
      }),
    );
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  await expect(menu).toBeVisible();
});
