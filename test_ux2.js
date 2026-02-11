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
    await new Promise((r) => setTimeout(r, 1000));
    await page.screenshot({
      path: "/var/home/rockwellharrison/.gemini/antigravity/brain/dfaeadc4-7469-4cab-942e-9486bbba4aa3/ux2_01_welcome.png",
    });

    // 2. Load Heroes
    console.log("Loading heroes...");
    await page.click("#btnInit");
    await new Promise((r) => setTimeout(r, 2000)); // Wait for fetch
    await page.screenshot({
      path: "/var/home/rockwellharrison/.gemini/antigravity/brain/dfaeadc4-7469-4cab-942e-9486bbba4aa3/ux2_02_loaded_table.png",
    });

    // 3. Click first row (A-Bomb)
    console.log("Clicking first row...");
    const firstRow = await page.$("tbody tr[data-clickable]");
    if (firstRow) {
      await firstRow.click();
      await new Promise((r) => setTimeout(r, 1000));
      await page.screenshot({
        path: "/var/home/rockwellharrison/.gemini/antigravity/brain/dfaeadc4-7469-4cab-942e-9486bbba4aa3/ux2_03_hero_detail.png",
      });
    } else {
      console.error("No clickable row found!");
    }

    // 4. Click Back button
    console.log("Clicking back button...");
    const backBtn = await page.$("#backToList");
    if (backBtn) {
      await backBtn.click();
      await new Promise((r) => setTimeout(r, 1000));
      await page.screenshot({
        path: "/var/home/rockwellharrison/.gemini/antigravity/brain/dfaeadc4-7469-4cab-942e-9486bbba4aa3/ux2_04_back_to_table.png",
      });
    } else {
      console.error("No back button found!");
    }

    // 5. Test Publisher Filters
    console.log("Testing publisher filters...");
    await page.click("#btnCompanies"); // Load method 5
    await new Promise((r) => setTimeout(r, 1000));
    const marveChip = await page.$('.filterChip[data-pub="marvel"]');
    if (marveChip) {
      await marveChip.click();
      await new Promise((r) => setTimeout(r, 1000));
      await page.screenshot({
        path: "/var/home/rockwellharrison/.gemini/antigravity/brain/dfaeadc4-7469-4cab-942e-9486bbba4aa3/ux2_05_filtered_marvel.png",
      });
    }

    // 6. Test Search case-insensitivity in Modal (Method 2)
    console.log("Testing modal search (case-insensitive)...");
    await page.click("#btnBasicByName");
    await new Promise((r) => setTimeout(r, 500));
    await page.type("#modalName", "superman"); // Lowercase
    await new Promise((r) => setTimeout(r, 1000)); // Wait for autocomplete
    await page.screenshot({
      path: "/var/home/rockwellharrison/.gemini/antigravity/brain/dfaeadc4-7469-4cab-942e-9486bbba4aa3/ux2_06_autocomplete.png",
    });

    // Select from autocomplete
    await page.keyboard.press("Enter");
    await new Promise((r) => setTimeout(r, 1000));
    await page.screenshot({
      path: "/var/home/rockwellharrison/.gemini/antigravity/brain/dfaeadc4-7469-4cab-942e-9486bbba4aa3/ux2_07_search_result.png",
    });

    console.log("Done.");
  } catch (err) {
    console.error(err);
  } finally {
    await browser.close();
  }
})();
