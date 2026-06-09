import test, { expect } from "@playwright/test"

    test("click Sort me button", async ({page})=>{
        await page.goto ("#/sortingHat");
        await page.locator('[data-test="sort-button"]').click();
        const response = await page.waitForResponse("**/sortingHat");
        expect(response.status()).toBe(200);
        const responsebody = await response.json();
        console.log(responsebody);
        await expect(page.locator('[data-test="result-message"]')).toBeVisible();
        await expect(page.locator('[data-test="result-message"]')).toHaveText(responsebody.sortingHatSays);
        await expect(page.locator('[data-test="house-result"]')).toBeVisible();
    });

    
   