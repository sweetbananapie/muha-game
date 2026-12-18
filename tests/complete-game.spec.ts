// playwright.config.ts setup and import Playwright library
import { test, expect } from "@playwright/test";

test.describe("Прохождение игры", () => {
  test("Прохождение указанного кол-ва игр", async ({ page }) => {
    test.setTimeout(0);
    // Navigate to the game page on localhost
    await page.goto("http://localhost:5173");

    // Perform the game loop 130 times
    for (let i = 0; i < 151; i++) {
      console.log(`Starting game iteration: ${i + 1}`);

      // Start the game
      await page.click('button:text("Начать игру!")');

      // Small delay to ensure DOM has updated
      // await page.waitForTimeout(100);

      // Wait for the next screen and start gameplay

      await page.click('button:text("Поехали!")');

      // Define a function to handle the gameplay loop
      async function playGameLoop(): Promise<void> {
        let i = 1;
        while (true) {
          // Wait for DOM changes
          // await page.waitForTimeout(100); // Small delay to ensure DOM has updated

          // Check for the presence of elements that end the loop
          const flyEdge = await page.$(".fly.edge");
          const flyTrap = await page.$(".fly.trap");

          if (flyEdge || flyTrap) {
            console.log(
              `Партия заняла ${i} итераций. Муха ${
                flyEdge ? "вне поля" : "в ловушке"
              }`
            );
            break;
          } else {
            // Click the button and wait for DOM changes
            await page.click('button:text("Муха еще летает")');
            i++;
          }
        }
      }

      // Execute the gameplay loop
      await playGameLoop();

      // Handle end-of-loop actions
      await page.click('button:text("Муха в ловушке")');

      // Wait for DOM changes
      // await page.waitForTimeout(100); // Small delay to ensure DOM has updated

      // Exit to the menu
      await page.click('button:text("Выйти в меню")');

      // Wait for the menu screen to load
      await page.waitForSelector('button:text("Начать игру!")');
    }

    console.log("All 130 iterations completed successfully!");
  });
});
