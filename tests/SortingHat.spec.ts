import test, { expect } from "@playwright/test";

test.describe ("Quote generator", ()=> {

    test.beforeEach("open page", async ({page})=>{
    await page.goto ("http://localhost:8080/#/quotes");

    });

test("display quote on click on get quote button", async ({page})=>{
    // 2.kliknem na button
    await page.getByRole("button", {name:"Get Quote"}).click();
   // 3.overim ze hlaska je zobrazena
   await expect(page.locator("ul.quote-list").locator("li")).toBeVisible();
});

test("check title", async ({page})=>{
    
    await expect(page.getByRole("heading", {name: "Potter Quotes"})).toBeVisible();
    
});

test("remove quote should be disabled", async ({page})=>{
   
    await expect(page.getByRole("button",{name: "Remove Quote"} )).toBeDisabled()
});

test("verify message displayed if list empty", async ({page})=>{
    
    await expect(page.getByText("Click the button to get some wisdom")).toBeVisible()
});

test("verify message displayed if list empty - method 2", async ({page})=>{
    
    await expect(page.locator("div.empty-list-message")).toHaveText("Click the button to get some wisdom");
});

test("5x message present", async ({page})=>{
    
    await page.getByRole("button", {name:"Get Quote"}).click();
    await page.getByRole("button", {name:"Get Quote"}).click();
    await page.getByRole("button", {name:"Get Quote"}).click();
    await page.getByRole("button", {name:"Get Quote"}).click();
    await page.getByRole("button", {name:"Get Quote"}).click();
    await expect(page.locator("ul.quote-list").locator("li")).toHaveCount(5)
});
});
