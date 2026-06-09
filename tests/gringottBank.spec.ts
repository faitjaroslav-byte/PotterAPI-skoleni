import test, { expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { formatCurrency } from "../utils";

test("offer is shown when investment data is entered", async ({ page }) => {
  const investmentData = {
    fund: "Galleon Guardian Fund",
    investment: "100000",
    years: "5",
    customerName: faker.person.fullName(),
  };

  await page.addInitScript(() => window.localStorage.clear());
  await page.goto("http://localhost:8080/#/gringottsBank");

  await page.locator("#selectedFund").selectOption(investmentData.fund);
  await page.locator("#oneTimeInvestment").fill(investmentData.investment);
  await page.locator("#years").fill(investmentData.years);

  await page.getByRole("button", { name: "Make me an offer" }).click();

  const offerDetail = page.locator("div.offer-detail");
  await expect(offerDetail).toBeVisible();
  await expect(
    offerDetail.getByRole("heading", { name: "The offer" }),
  ).toBeVisible();
  await expect(
    offerDetail.locator("div.your-data").locator("p.fund").locator("span"),
  ).toHaveText(investmentData.fund);
  await expect(
    offerDetail.locator("div.your-data").locator("p.period").locator("span"),
  ).toHaveText(`${investmentData.years} years`);
  await expect(
    offerDetail.locator("div.your-data"),
  ).toContainText(formatCurrency(investmentData.investment));

  await page.locator("#customerName").fill(investmentData.customerName);
  await page.getByRole("button", { name: "Create Investment" }).click();

  const investmentItem = page
    .locator("ul.investment-list li")
    .filter({ hasText: investmentData.customerName });
  await expect(investmentItem).toBeVisible();
  await expect(investmentItem).toContainText(investmentData.fund);
  await expect(investmentItem).toContainText(`${investmentData.years} years`);
  await expect(investmentItem).toContainText(
    formatCurrency(investmentData.investment),
  );

  await investmentItem.getByRole("button", { name: "View Details" }).click();

  const modalBody = page.locator("div.modal-body");
  await expect(modalBody).toContainText(`Fund: ${investmentData.fund}`);
  await expect(modalBody).toContainText(
    `Name: ${investmentData.customerName}`,
  );
  await expect(modalBody).toContainText(`Years: ${investmentData.years}`);


  const investmentDialog=page.getByRole("dialog");
  await expect (page.getByRole("dialog")).toBeVisible();

  await expect (
    investmentDialog
      .locator("div.modal.body")
      .locator("p")
      .filter({hasText: "Fund"})
  ).toHaveText(`Fund: ${investmentData.fund}`);



});



//zadam investment data
//vytvorim offer
//zadam jmeno
//potvrdim offer
//overim ze investment je zobrazeny v seznamu
//kliknu na view details
//overim ze v details je spravne zobrazeny fond, jmeno, pocet roku
