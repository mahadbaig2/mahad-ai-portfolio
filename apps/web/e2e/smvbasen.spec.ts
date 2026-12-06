import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("mahad_widget_dismissed", "true"));
});

test("explores the read-only SMVBasen graph", async ({ page, browserName }, testInfo) => {
  await page.goto("/work");
  await page.getByRole("link", { name: /SMVBasen Content Automation/ }).click();
  await expect(page).toHaveURL(/\/work\/smvbasen-content-automation$/);
  await expect(page).toHaveTitle(/Building a Content Automation in n8n for SMVBasen/);
  await expect(page.getByText("Illustrative preview", { exact: true })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "What it changed for SMVBasen" })).toBeVisible();
  await expect(page.locator(".published-case-study > h2").first()).toHaveText("Explore the workflow");
  await page.getByRole("link", { name: "Explore the workflow" }).click();
  const canvas = page.getByRole("region", { name: /Workflow canvas/ });
  const graph = canvas.locator("svg > g").first();
  const details = page.getByRole("complementary", { name: "Node details" });
  await expect(canvas.locator("[data-node-id]")).toHaveCount(149);
  await expect(canvas.locator("[data-edge-kind]")).toHaveCount(157);
  expect(await canvas.locator("svg.lucide-globe").count()).toBeGreaterThan(0);
  for (const logo of ["supabase.svg", "gmail.png", "openai.svg", "cloudinary.svg"]) {
    const path = `/workflows/logos/${logo}`;
    expect(await canvas.locator(`image[href="${path}"]`).count()).toBeGreaterThan(0);
    expect(await page.evaluate(async (url) => (await fetch(url)).ok, path)).toBe(true);
  }
  await expect(canvas.locator('[data-edge-kind="ai_languageModel"], [data-edge-kind="ai_outputParser"]')).toHaveCount(30);
  await canvas.getByRole("button", { name: "Email Automation Form" }).click();
  await expect(details).toContainText("newsletter topic");

  for (const [branch, entry] of [
    ["Social", "Content Generator Form"],
    ["Blog", "Blog Generator Form1"],
    ["Newsletter", "Email Automation Form"],
  ]) {
    await page.getByRole("button", { name: branch, exact: true }).click();
    await expect(details).toContainText(entry);
  }
  await page.getByRole("button", { name: "View all" }).click();
  await expect(details).toHaveCount(0);

  const search = page.getByRole("textbox", { name: "Find a workflow node" });
  await search.fill("Wordpress Request2");
  await search.press("Tab");
  await page.keyboard.press("Enter");
  await expect(details).toContainText("Wordpress Request2");

  const initial = await graph.getAttribute("transform");
  await page.getByRole("button", { name: "Zoom in" }).click();
  await expect(graph).not.toHaveAttribute("transform", initial!);

  const expand = page.getByRole("button", { name: /^(Expand|Collapse) canvas$/ });
  await expand.click();
  await expect(expand).toHaveAttribute("aria-expanded", "true");
  await expect(details).toContainText("Wordpress Request2");
  await canvas.focus();
  await page.keyboard.press("Escape");
  await expect(expand).toBeFocused();
  await expect(expand).toHaveAttribute("aria-expanded", "false");

  await canvas.scrollIntoViewIfNeeded();
  const box = (await canvas.boundingBox())!;
  const x = box.x + box.width * 0.5;
  const y = box.y + box.height * 0.4;
  const beforePan = await graph.getAttribute("transform");
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 60, y + 25, { steps: 5 });
  await page.mouse.up();
  await expect(graph).not.toHaveAttribute("transform", beforePan!);

  if (testInfo.project.name === "mobile-chrome" && browserName === "chromium") {
    const beforePinch = await graph.getAttribute("transform");
    const client = await page.context().newCDPSession(page);
    await client.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: x - 25, y, id: 1 }, { x: x + 25, y, id: 2 }] });
    await client.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x - 55, y, id: 1 }, { x: x + 55, y, id: 2 }] });
    await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await expect(graph).not.toHaveAttribute("transform", beforePinch!);
  }

  const scrollBefore = await page.evaluate(() => scrollY);
  const transformBeforeScroll = await graph.getAttribute("transform");
  await page.mouse.wheel(0, 140);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(scrollBefore);
  await expect(graph).toHaveAttribute("transform", transformBeforeScroll!);
});

test("only the SMVBasen route requests the public graph", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto("/work/alder-legal");
  await expect(page.getByRole("heading", { name: /Alder Legal: Engineering/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Explore the workflow" })).toHaveCount(0);
  expect(requests.filter((url) => url.includes("/workflows/"))).toEqual([]);

  const graphResponse = page.waitForResponse((response) => response.url().endsWith("/workflows/smvbasen.json"));
  await page.goto("/work/smvbasen-content-automation");
  const graph = await (await graphResponse).json();
  expect(Object.keys(graph).sort()).toEqual(["edges", "entries", "nodes"]);
  expect(graph.nodes.every((node: object) => Object.keys(node).sort().join(",") === "id,label,type,x,y")).toBe(true);
  expect(graph.edges.every((edge: object) => Object.keys(edge).sort().join(",") === "id,in,kind,out,source,target")).toBe(true);
});
