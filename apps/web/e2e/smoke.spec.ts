import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.sessionStorage.setItem("mahad_widget_dismissed", "true");
  });
});

test("home shows the portfolio and primary navigation", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: /I design products\.\s*I engineer intelligence\./i,
      level: 1,
    })
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: /Selected work/i })).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Open Talk to Mahad assistant/i })
  ).toBeVisible();
});

test("Work lists the published case studies and Playground lists the other projects", async ({ page }) => {
  await page.goto("/work");
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { name: "Selected work", level: 1 })).toBeVisible();
  await expect(main.locator("article")).toHaveCount(5);
  await expect(main.locator("article h3")).toHaveText([
    "SMVBasen Content Automation", "Alder Legal", "Busyfile", "LISPINE", "Aurus Books",
  ]);
  for (const title of ["Alder Legal", "Busyfile", "LISPINE", "Aurus Books", "SMVBasen Content Automation"]) {
    await expect(main.getByRole("heading", { name: title, exact: true })).toBeVisible();
  }
  await main.getByRole("link", { name: "Browse projects and experiments" }).click();
  await expect(page).toHaveURL(/\/playground$/);
  for (const title of ["Talk to Mahad", "Evzino", "Freqtrade", "Marketing OS"]) {
    await expect(main.getByRole("link", { name: new RegExp(`^${title}`) })).toBeVisible();
  }
  await expect(main.getByRole("heading", { name: "Experiments", exact: true })).toBeVisible();
});

test("case study shows its approach and source", async ({ page }) => {
  await page.goto("/work/talk-to-mahad");
  await expect(
    page.getByRole("heading", { name: /Talk to Mahad/i, level: 1 })
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: /Technical Architecture & Approach/i })).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Inspect Source Code/i }).first()
  ).toBeVisible();
});

test("Alder Legal includes the complete article, source, and contents links", async ({ page }) => {
  await page.goto("/work/alder-legal");
  await expect(page.getByRole("heading", {
    name: "Alder Legal: Engineering a CRM Around Conversations, Workflows and AI",
    level: 1,
  })).toBeVisible();
  await expect(page.getByRole("link", { name: "Original on Medium" })).toHaveAttribute(
    "href", /medium\.com.*9216ef0765a6$/,
  );
  const contentsLink = page.getByRole("navigation", { name: "Contents" }).getByRole("link").last();
  await expect(contentsLink).toHaveText("Final thoughts");
  await contentsLink.click();
  await expect(page.getByRole("heading", { name: "Final thoughts" })).toBeInViewport();
  await expect(page.getByText(/person’s entire historical WhatsApp archive/)).toBeVisible();
  const related = page.getByRole("region", { name: "Other case studies" });
  await expect(related.getByRole("link")).toHaveCount(4);
  await expect(related.getByRole("link", { name: /Alder Legal/ })).toHaveCount(0);
  await related.getByRole("link", { name: /Busyfile/ }).click();
  await expect(page).toHaveURL(/\/work\/busyfile$/);
  await expect(related.getByRole("link", { name: /Alder Legal/ })).toBeVisible();
});

test("chat page presents the full assistant", async ({ page }) => {
  await page.goto("/chat");
  await expect(
    page.getByRole("heading", { name: /Talk to Mahad Assistant/i, level: 1 })
  ).toBeVisible();
  await expect(
    page.getByText(/Ask questions about Mahad.s engineering projects/i)
  ).toBeVisible();
});

test("writing index and article are available", async ({ page }) => {
  await page.goto("/writing");
  await expect(
    page.getByRole("heading", {
      name: /Notes from building between product and AI/i,
      level: 1,
    })
  ).toBeVisible();
  await page.goto("/writing/architecting-an-intentionally-over-engineered-portfolio");
  await expect(
    page.getByRole("heading", {
      name: /Architecting an AI Portfolio With Free-Tier Constraints/i,
      level: 1,
    })
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Writing Monographs/i }).first()).toBeVisible();
});

test("about and contact pages present the editorial headings", async ({ page }) => {
  await page.goto("/about");
  await expect(
    page.getByRole("heading", {
      name: /I started with how products feel\.\s*Then I learned how they work\./i,
      level: 1,
    })
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Verified Work History" })).toBeVisible();
  await page.goto("/contact");
  await expect(
    page.getByRole("heading", { name: /Let.s talk about a real problem/i, level: 1 })
  ).toBeVisible();
  await expect(page.getByRole("main").getByRole("link", { name: /LinkedIn/i })).toBeVisible();
});

test("mobile menu opens and navigates", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chrome");
  await page.goto("/");
  const menuButton = page.getByRole("button", { name: "Open menu" });
  await menuButton.click();
  const mobileNav = page.getByRole("navigation", { name: "Main navigation" });
  await expect(mobileNav).toBeVisible();
  await mobileNav.getByRole("link", { name: /^Work$/i }).click();
  await expect(page).toHaveURL(/\/work$/);
});
