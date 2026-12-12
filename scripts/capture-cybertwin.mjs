import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

const rl = readline.createInterface({
  input: stdin,
  output: stdout
});

await mkdir("public/Images", { recursive: true });

const browser = await chromium.launch({
  headless: false
});

try {
  const page = await browser.newPage({
    viewport: {
      width: 1600,
      height: 1000
    },
    deviceScaleFactor: 1.5
  });

  await page.goto(
    "https://cyber-twin-nine.vercel.app/",
    {
      waitUntil: "domcontentloaded",
      timeout: 120000
    }
  );

  console.log("\nCyberTwin opened successfully.");
  console.log("Use Guest Login only.");

  const screenshots = [
    {
      name: "cybertwin-dashboard.png",
      instruction: "Open the main dashboard"
    },
    {
      name: "cybertwin-anomaly.png",
      instruction: "Open Anomaly Detection"
    },
    {
      name: "cybertwin-maintenance.png",
      instruction: "Open Predictive Maintenance"
    }
  ];

  for (const shot of screenshots) {
    await rl.question(
      `\n${shot.instruction}. Check that no private details are visible, then press ENTER here: `
    );

    await page.waitForTimeout(1500);

    await page.screenshot({
      path: `public/Images/${shot.name}`,
      animations: "disabled"
    });

    console.log(`Saved: ${shot.name}`);
  }

  console.log("\nAll screenshots captured successfully.");
} finally {
  rl.close();
  await browser.close();
}
