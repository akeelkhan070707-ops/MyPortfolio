import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const browser = await chromium.launch({
  headless: true
});

const page = await browser.newPage({
  viewport: {
    width: 1440,
    height: 900
  },
  deviceScaleFactor: 1
});

await page.addInitScript(() => {
  sessionStorage.setItem(
    "titanium-origin-v1-seen",
    "true"
  );
});

const pages = [
  { name: "home", route: "/" },
  { name: "about", route: "/about" },
  { name: "skills", route: "/skills" },
  { name: "projects", route: "/projects" },
  { name: "contact", route: "/contact" }
];

await mkdir("public/fracture", {
  recursive: true
});

try {
  for (const item of pages) {
    const response = await page.goto(
      `http://127.0.0.1:5173${item.route}`,
      { waitUntil: "networkidle" }
    );

    if (!response?.ok()) {
      throw new Error(`Failed to load ${item.route}`);
    }

    await page.locator(
      ".luxury-page > section"
    ).waitFor({
      state: "visible"
    });

    await page.waitForTimeout(2500);

    await page.screenshot({
      path: `public/fracture/${item.name}.jpg`,
      type: "jpeg",
      quality: 82,
      fullPage: false
    });

    console.log(`Captured: ${item.name}`);
  }
} finally {
  await browser.close();
}

console.log("Reality Fracture assets ready.");
