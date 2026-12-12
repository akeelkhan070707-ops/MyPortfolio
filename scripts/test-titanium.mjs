import { chromium } from "playwright";
import fs from "node:fs/promises";

const BASE = "http://127.0.0.1:5173";

const routes = [
  { name: "Home", path: "/", canvas: true },
  { name: "About", path: "/about", canvas: true },
  { name: "Skills", path: "/skills", canvas: true },
  { name: "Projects", path: "/projects", canvas: false },
  {
    name: "CaseStudy",
    path: "/projects/cybertwin",
    canvas: false
  },
  { name: "Contact", path: "/contact", canvas: true }
];

const devices = [
  {
    name: "Desktop",
    width: 1440,
    height: 900
  },
  {
    name: "Laptop",
    width: 1366,
    height: 768
  },
  {
    name: "Mobile",
    width: 390,
    height: 844
  }
];

await fs.mkdir("test-results/titanium", {
  recursive: true
});

const browser = await chromium.launch({
  headless: true
});

const results = [];

try {
  for (const device of devices) {
    console.log(`\n===== ${device.name} =====`);

    const context = await browser.newContext({
      viewport: {
        width: device.width,
        height: device.height
      },
      deviceScaleFactor: 1
    });

    const page = await context.newPage();

    let errors = [];

    page.on("pageerror", error => {
      errors.push(error.message);
    });

    page.on("console", message => {
      if (message.type() === "error") {
        errors.push(message.text());
      }
    });

    for (const route of routes) {
      errors = [];

      try {
        const response = await page.goto(
          BASE + route.path,
          {
            waitUntil: "domcontentloaded",
            timeout: 60000
          }
        );

        await page.locator(
          ".luxury-page > section"
        ).waitFor({
          state: "visible",
          timeout: 45000
        });

        await page.waitForTimeout(2500);

        const layout = await page.evaluate(() => {
          const root = document.documentElement;

          const canvases = [...document.querySelectorAll(
            "main canvas"
          )];

          return {
            horizontalOverflow:
              root.scrollWidth > root.clientWidth + 2,

            verticalOverflow:
              root.scrollHeight > window.innerHeight + 2,

            viewportWidth: root.clientWidth,
            documentWidth: root.scrollWidth,

            visibleCanvases: canvases.filter(canvas => {
              const rect = canvas.getBoundingClientRect();
              return rect.width > 0 && rect.height > 0;
            }).length
          };
        });

        await page.screenshot({
          path:
            `test-results/titanium/${device.name}-${route.name}.png`,
          fullPage: true,
          timeout: 45000
        });

        const passed =
          response?.ok() &&
          !layout.horizontalOverflow &&
          (!route.canvas || layout.visibleCanvases > 0) &&
          errors.length === 0;

        const result = {
          device: device.name,
          page: route.name,
          status: passed ? "PASS" : "FAIL",
          ...layout,
          errors: [...errors]
        };

        results.push(result);

        console.log(
          `${result.status} | ${route.name}` +
          ` | Canvas: ${layout.visibleCanvases}` +
          ` | Horizontal overflow: ${layout.horizontalOverflow}` +
          ` | Vertical scroll: ${layout.verticalOverflow}` +
          ` | Errors: ${errors.length}`
        );

      } catch (error) {
        results.push({
          device: device.name,
          page: route.name,
          status: "FAIL",
          errors: [error.message]
        });

        console.log(
          `FAIL | ${route.name} | ${error.message}`
        );
      }
    }

    await context.close();
  }

  console.log("\n===== NAVIGATION STABILITY =====");

  const page = await browser.newPage({
    viewport: {
      width: 1440,
      height: 900
    }
  });

  let navigationErrors = [];

  page.on("pageerror", error => {
    navigationErrors.push(error.message);
  });

  page.on("console", message => {
    if (message.type() === "error") {
      navigationErrors.push(message.text());
    }
  });

  await page.goto(BASE);
  await page.locator(".obsidian-home").waitFor();

  for (const name of [
    "About",
    "Skills",
    "Projects",
    "Contact",
    "Home",
    "About",
    "Skills",
    "Home"
  ]) {
    try {
      navigationErrors = [];

      const route = routes.find(
        item => item.name === name
      );

      await page.locator("header").getByRole(
        "link",
        {
          name,
          exact: true
        }
      ).first().click();

      await page.waitForURL(BASE + route.path);

      await page.waitForTimeout(2500);

      const canvasCount = await page.locator(
        "main canvas:visible"
      ).count();

      const passed =
        (!route.canvas || canvasCount > 0) &&
        navigationErrors.length === 0;

      results.push({
        device: "Navigation",
        page: name,
        status: passed ? "PASS" : "FAIL",
        canvasCount,
        errors: [...navigationErrors]
      });

      console.log(
        `${passed ? "PASS" : "FAIL"} | ${name}` +
        ` | Canvas: ${canvasCount}` +
        ` | Errors: ${navigationErrors.length}`
      );

    } catch (error) {
      results.push({
        device: "Navigation",
        page: name,
        status: "FAIL",
        errors: [error.message]
      });

      console.log(`FAIL | ${name} | ${error.message}`);
    }
  }

  console.log("\n===== CONTACT INTERACTION =====");

  try {
    await page.goto(BASE + "/contact");

    const expand = page.getByRole("button", {
      name: /Explore structure/i
    });

    await expand.click();

    const reassemble = page.getByRole("button", {
      name: /Reassemble/i
    });

    await reassemble.waitFor({
      state: "visible"
    });

    const expanded =
      await reassemble.getAttribute("aria-pressed");

    await reassemble.click();

    await expand.waitFor({
      state: "visible"
    });

    const collapsed =
      await expand.getAttribute("aria-pressed");

    const passed =
      expanded === "true" &&
      collapsed === "false";

    results.push({
      device: "Interaction",
      page: "Contact",
      status: passed ? "PASS" : "FAIL"
    });

    console.log(
      `${passed ? "PASS" : "FAIL"} | Expand and reassemble`
    );

  } catch (error) {
    results.push({
      device: "Interaction",
      page: "Contact",
      status: "FAIL",
      errors: [error.message]
    });

    console.log(`FAIL | ${error.message}`);
  }

  await page.close();

} finally {
  await browser.close();

  const passed = results.filter(
    result => result.status === "PASS"
  ).length;

  const failed = results.length - passed;

  await fs.writeFile(
    "test-results/titanium/report.json",
    JSON.stringify({
      total: results.length,
      passed,
      failed,
      results
    }, null, 2)
  );

  console.log("\n===== FINAL RESULTS =====");
  console.log(`Total: ${results.length}`);
  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${failed}`);
  console.log("Report: test-results/titanium/report.json");

  if (failed > 0) process.exitCode = 1;
}


