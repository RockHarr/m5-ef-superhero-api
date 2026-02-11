const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer");

(async () => {
  const browser = await puppeteer.launch({
    headless: false,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  try {
    // 1. Open App
    console.log("Opening app...");
    await page.goto(
      `file://${path.resolve("/var/home/rockwellharrison/Curso-frontend/m5-ef/index.html")}`,
    );

    // 2. Load Heroes
    console.log("Loading heroes...");
    await page.click("#btnInit");
    await new Promise((r) => setTimeout(r, 3000));
    await page.screenshot({
      path: "/var/home/rockwellharrison/.gemini/antigravity/brain/dfaeadc4-7469-4cab-942e-9486bbba4aa3/pag_01_loaded.png",
    });

    // 3. Click Load More
    console.log("Loading more...");
    await page.click("#btnLoadMore");
    await new Promise((r) => setTimeout(r, 3000));
    await page.screenshot({
      path: "/var/home/rockwellharrison/.gemini/antigravity/brain/dfaeadc4-7469-4cab-942e-9486bbba4aa3/pag_02_loaded_more.png",
    });

    // 4. Click Previous
    console.log("Clicking previous...");
    const prevBtn = await page.$("#mainPrev");
    if (prevBtn) {
      await prevBtn.click();
      await new Promise((r) => setTimeout(r, 1000));
      await page.screenshot({
        path: "/var/home/rockwellharrison/.gemini/antigravity/brain/dfaeadc4-7469-4cab-942e-9486bbba4aa3/pag_03_previous_page.png",
      });
    } else {
      console.error("No previous button found");
    }

    console.log("Done.");
  } catch (err) {
    console.error(err);
  } finally {
    await browser.close();
  }
})();
