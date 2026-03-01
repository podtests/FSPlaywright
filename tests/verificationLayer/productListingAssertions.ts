import { expect, Page } from "@playwright/test";

/**
 * Verifies that the product listing page loads correctly.
 * Checks that the product grid is visible, at least one product is present,
 * and that clicking the first "ADD TO CART" button reveals the cart view button.
 */
export async function verifyProductListing(page: Page) {
  // Product grid container – the exact class may vary; using a partial match.
  const grid = page.locator("//div[contains(@class,'product') and contains(@class,'grid')]");
  await expect(grid).toBeVisible();

  // Ensure at least one product link is present.
  const firstProductLink = page.locator("//div[contains(@class,'product-name')]/a").first();
  await expect(firstProductLink).toBeVisible();

  // Click the first "ADD TO CART" button on the listing.
  const addToCartBtn = page.locator("//button[@type='button']/span[text()='ADD TO CART']").first();
  await addToCartBtn.click();

  // Verify that the cart sidebar / view‑cart button appears.
  const viewCartBtn = page.locator("a.add-cart-popup-button");
  await expect(viewCartBtn).toBeVisible();
}
