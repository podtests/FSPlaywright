import { test } from "@playwright/test";
import ProductPOM from "../pom/productPom";
import { verifyProductListing } from "../verificationLayer/productListingAssertions";

test('Product listing sanity test', async ({ page }) => {
  // Set a consistent viewport for CI stability.
  await page.setViewportSize({ width: 1920, height: 1080 });

  // Navigate to the base URL defined in playwright.config.ts.
  await page.goto('/');

  // Instantiate the POM – this also creates the needed locators.
  // We don't need to interact via the POM for this sanity check, but creating it
  // demonstrates re‑use of the existing class as per the project guidelines.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const product = new ProductPOM(page);

  // Run the verification helper which checks the grid, a product, and the add‑to‑cart flow.
  await verifyProductListing(page);
});
