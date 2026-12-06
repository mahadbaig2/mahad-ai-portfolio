import { expect, test } from "@playwright/test";

test("Off-screen opens individual photo albums and links the Instagram feed", async ({ page }) => {
  await page.goto("/travel");
  const albums = page.getByRole("region", { name: "Travel albums" });
  await expect(albums.getByRole("link", { name: /The Road to Khunjerab/ })).toBeVisible();
  await expect(albums.getByRole("link", { name: /Islamabad Trails/ })).toBeVisible();

  const instagram = page.getByRole("region", { name: "Instagram" });
  await expect(instagram.locator("iframe")).toHaveAttribute("src", "https://www.instagram.com/mahadnikalpara/embed/");
  await expect(instagram.getByRole("link", { name: /mahadnikalpara/ })).toHaveAttribute("href", "https://www.instagram.com/mahadnikalpara/");

  await albums.getByRole("link", { name: /The Road to Khunjerab/ }).click();
  await expect(page).toHaveURL(/\/travel\/the-road-to-khunjerab$/);
  await expect(page.getByRole("region", { name: "Photos from The Road to Khunjerab" }).getByRole("img").first()).toBeVisible();
  await page.getByRole("link", { name: "All travels" }).click();
  await albums.getByRole("link", { name: /Islamabad Trails/ }).click();
  await expect(page).toHaveURL(/\/travel\/islamabad-trails$/);
  await expect(page.getByRole("region", { name: "Photos from Islamabad Trails" }).getByRole("img")).toHaveCount(6);
});

test("home features SMVBasen in place of LISPINE and Work still lists LISPINE", async ({ page }) => {
  await page.goto("/");
  const selected = page.getByRole("heading", { name: "Selected Work", exact: true }).locator("xpath=ancestor::section[1]");
  await expect(selected.getByRole("link", { name: /SMVBasen Content Automation/ })).toBeVisible();
  await expect(selected.getByRole("link", { name: /LISPINE/ })).toHaveCount(0);
  await page.goto("/work");
  await expect(page.getByRole("link", { name: /LISPINE/ })).toBeVisible();
});
