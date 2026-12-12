import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });

try {
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 }
  ]) {
    const page = await browser.newPage({
      viewport,
      reducedMotion: "reduce"
    });

    console.log(`\nTesting ${viewport.width} x ${viewport.height}`);

    for (const section of ["home", "about", "projects", "skills", "contact"]) {
      const path = section === "home" ? "/" : `/${section}`;

      try {
        await page.goto(`http://localhost:5174${path}`);
        await page.locator(`#${section}`).first().waitFor();
        await page.waitForTimeout(1500);

        const result = await page.evaluate((id) => {
          const target = document.getElementById(id);
          const nav = document.querySelector("nav");
          const offset = target.getBoundingClientRect().top -
            (nav?.getBoundingClientRect().bottom || 0);

          return {
            alignment: Math.round(offset),
            overflow: document.documentElement.scrollWidth > window.innerWidth,
            duplicateIds: document.querySelectorAll(`#${id}`).length > 1
          };
        }, section);

        const pass =
          Math.abs(result.alignment) <= 5 &&
          !result.overflow &&
          !result.duplicateIds;

        console.log(
          `${pass ? "PASS" : "CHECK"} | ${section} | ` +
          `Offset: ${result.alignment}px | ` +
          `Overflow: ${result.overflow} | ` +
          `Duplicate ID: ${result.duplicateIds}`
        );
      } catch (error) {
        console.log(`FAIL | ${section} | ${error.message}`);
      }
    }

    await page.close();
  }
} finally {
  await browser.close();
}
