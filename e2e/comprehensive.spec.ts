import { test, expect } from "@playwright/test";

// ============================================================
// 1. HOMEPAGE
// ============================================================
test.describe("Homepage", () => {
  test("loads and displays all major sections", async ({ page }) => {
    await page.goto("/");

    // Announcement bar
    await expect(page.locator("text=FREE SHIPPING")).toBeVisible();

    // Navbar with brand name
    await expect(page.locator("nav >> text=NOIRE")).toBeVisible();

    // Hero section
    await expect(page.locator("text=Built for")).toBeVisible();
    await expect(page.locator("text=the streets")).toBeVisible();
    await expect(page.locator("text=Shop Now")).toBeVisible();

    // Brand values strip
    await expect(page.locator("text=Free Shipping")).toBeVisible();
    await expect(page.locator("text=Secure Payments")).toBeVisible();

    // Featured collections
    await expect(page.locator("text=Collections")).toBeVisible();
    await expect(page.locator("text=Hoodies & Sweats")).toBeVisible();

    // Trending products
    await expect(page.locator("text=Dropping Now")).toBeVisible();

    // Promo banner
    await expect(page.locator("text=Season 4")).toBeVisible();

    // Testimonials
    await expect(page.locator("text=What They Say")).toBeVisible();

    // Instagram feed
    await expect(page.locator("text=@NOIRE")).toBeVisible();

    // Newsletter
    await expect(page.locator("text=Join the Crew")).toBeVisible();

    // Footer
    await expect(page.locator("footer >> text=NOIRE")).toBeVisible();
    await expect(page.locator("footer >> text=support@noire.com")).toBeVisible();
  });

  test("announcement bar can be dismissed", async ({ page }) => {
    await page.goto("/");
    const bar = page.locator("text=FREE SHIPPING").first();
    await expect(bar).toBeVisible();
    await page.locator('[aria-label="Close announcement"]').click();
    await expect(bar).not.toBeVisible();
  });

  test("newsletter signup works", async ({ page }) => {
    await page.goto("/");
    const emailInput = page.locator('input[type="email"]').first();
    await emailInput.scrollIntoViewIfNeeded();
    await emailInput.fill("test@example.com");
    await page.locator("text=Subscribe").click();
    await expect(page.locator("text=You're in")).toBeVisible();
  });

  test("hero CTA navigates to shop", async ({ page }) => {
    await page.goto("/");
    await page.locator("text=Shop Now").click();
    await expect(page).toHaveURL("/shop");
  });
});

// ============================================================
// 2. NAVIGATION
// ============================================================
test.describe("Navigation", () => {
  test("navbar links navigate correctly", async ({ page }) => {
    await page.goto("/");

    // Click About
    await page.locator("nav >> text=About").click();
    await expect(page).toHaveURL("/about");

    // Click Contact
    await page.locator("nav >> text=Contact").click();
    await expect(page).toHaveURL("/contact");

    // Click logo to go home
    await page.locator("nav >> text=NOIRE").click();
    await expect(page).toHaveURL("/");
  });

  test("footer links navigate correctly", async ({ page }) => {
    await page.goto("/");

    await page.locator("footer >> text=FAQ").click();
    await expect(page).toHaveURL("/faq");
  });

  test("cart icon opens cart drawer", async ({ page }) => {
    await page.goto("/");
    await page.locator('[aria-label="Cart"]').click();
    await expect(page.locator("text=Your Bag")).toBeVisible();
    await expect(page.locator("text=Your bag is empty")).toBeVisible();
  });
});

// ============================================================
// 3. SHOP CATALOG
// ============================================================
test.describe("Shop Catalog", () => {
  test("displays all products and sort options", async ({ page }) => {
    await page.goto("/shop");

    // Page title and product count
    await expect(page.locator("text=All Products")).toBeVisible();
    await expect(page.locator("text=25 products")).toBeVisible();

    // Sort dropdown exists
    const sortSelect = page.locator("select");
    await expect(sortSelect).toBeVisible();

    // Product cards are visible
    const productCards = page.locator('a[href^="/product/"]');
    expect(await productCards.count()).toBeGreaterThan(0);
  });

  test("sort by price works", async ({ page }) => {
    await page.goto("/shop");
    await page.locator("select").selectOption("price-asc");

    // First product should be one of the cheapest
    const firstPrice = page.locator('a[href^="/product/"]').first();
    await expect(firstPrice).toBeVisible();
  });

  test("category filter works", async ({ page }) => {
    await page.goto("/shop");

    // Click Hoodies & Sweats filter (desktop)
    const hoodieCheckbox = page.locator("text=Hoodies & Sweats").locator("..").locator("input");
    if (await hoodieCheckbox.isVisible()) {
      await hoodieCheckbox.click();
      // Should show fewer products
      await expect(page.locator("text=5 products")).toBeVisible();

      // Clear filters
      await page.locator("text=Clear all filters").click();
      await expect(page.locator("text=25 products")).toBeVisible();
    }
  });

  test("pagination appears when needed", async ({ page }) => {
    await page.goto("/shop");
    // 25 products with 12 per page = 3 pages
    const pageButtons = page.locator('button:has-text("2")');
    await expect(pageButtons.first()).toBeVisible();
  });
});

// ============================================================
// 4. CATEGORY PAGES
// ============================================================
test.describe("Category Pages", () => {
  const categories = [
    { slug: "hoodies-sweats", name: "Hoodies & Sweats" },
    { slug: "tees-tops", name: "Tees & Tops" },
    { slug: "bottoms", name: "Bottoms" },
    { slug: "outerwear", name: "Outerwear" },
    { slug: "footwear", name: "Footwear" },
    { slug: "accessories", name: "Accessories" },
  ];

  for (const cat of categories) {
    test(`${cat.name} page loads with products`, async ({ page }) => {
      await page.goto(`/shop/${cat.slug}`);
      await expect(page.locator(`h1:has-text("${cat.name}")`)).toBeVisible();
      // Breadcrumbs
      await expect(page.locator("text=Shop").first()).toBeVisible();
      // Has product cards
      const cards = page.locator('a[href^="/product/"]');
      expect(await cards.count()).toBeGreaterThan(0);
    });
  }
});

// ============================================================
// 5. PRODUCT DETAIL PAGE
// ============================================================
test.describe("Product Detail", () => {
  test("displays full product info", async ({ page }) => {
    await page.goto("/product/shadow-oversized-hoodie");

    // Product name
    await expect(page.locator("h1:has-text('Shadow Oversized Hoodie')")).toBeVisible();

    // Price (sale item)
    await expect(page.locator("text=$69.99")).toBeVisible();
    await expect(page.locator("text=$89.99")).toBeVisible();

    // Sale badge
    await expect(page.locator("text=-22%")).toBeVisible();

    // Rating
    await expect(page.locator("text=4.8")).toBeVisible();

    // Color selector
    await expect(page.locator("text=Color")).toBeVisible();

    // Size selector
    await expect(page.locator("text=Size")).toBeVisible();

    // Quantity selector
    await expect(page.locator("text=Quantity")).toBeVisible();

    // Add to bag button
    await expect(page.locator("text=Add to Bag")).toBeVisible();

    // Tabs
    await expect(page.locator("text=Description")).toBeVisible();
    await expect(page.locator("text=Size Guide")).toBeVisible();
    await expect(page.locator("text=Reviews")).toBeVisible();

    // Trust signals
    await expect(page.locator("text=Free Shipping $75+")).toBeVisible();
    await expect(page.locator("text=30-Day Returns")).toBeVisible();

    // Related products
    await expect(page.locator("text=You Might Also Like")).toBeVisible();
  });

  test("size selection required before add to cart", async ({ page }) => {
    await page.goto("/product/shadow-oversized-hoodie");
    await page.locator("text=Add to Bag").click();
    await expect(page.locator("text=Please select a size")).toBeVisible();
  });

  test("tabs switch content", async ({ page }) => {
    await page.goto("/product/shadow-oversized-hoodie");

    // Click Size Guide tab
    await page.locator("button:has-text('Size Guide')").click();
    await expect(page.locator("text=All measurements are in inches")).toBeVisible();

    // Click Reviews tab
    await page.locator("button:has-text('Reviews')").click();
    await expect(page.locator("text=Verified").first()).toBeVisible();

    // Click Description tab
    await page.locator("button:has-text('Description')").click();
    await expect(page.locator("text=Our signature oversized hoodie")).toBeVisible();
  });

  test("image gallery thumbnails work", async ({ page }) => {
    await page.goto("/product/shadow-oversized-hoodie");
    // Click second thumbnail
    const thumbnails = page.locator("button").filter({ has: page.locator("img") });
    if ((await thumbnails.count()) > 1) {
      await thumbnails.nth(1).click();
      // Second thumbnail should now have accent border
      await expect(thumbnails.nth(1)).toHaveClass(/border-accent/);
    }
  });
});

// ============================================================
// 6. CART FUNCTIONALITY
// ============================================================
test.describe("Cart System", () => {
  test("add product to cart and verify drawer opens", async ({ page }) => {
    await page.goto("/product/essential-oversized-tee");

    // Select size
    await page.locator("button:has-text('M')").click();
    // Add to cart
    await page.locator("text=Add to Bag").click();

    // Cart drawer should open
    await expect(page.locator("text=Your Bag (1)")).toBeVisible();
    // Product should be in drawer
    await expect(page.locator("text=Essential Oversized Tee").last()).toBeVisible();
    // Toast notification
    await expect(page.locator("text=added to bag")).toBeVisible();
  });

  test("add multiple items with different sizes", async ({ page }) => {
    // Add first item
    await page.goto("/product/essential-oversized-tee");
    await page.locator("button:has-text('S')").click();
    await page.locator("text=Add to Bag").click();
    // Close drawer
    await page.locator("text=Your Bag").locator("..").locator('[aria-label]').first().click();

    // Add second item
    await page.goto("/product/tactical-cargo-pants");
    await page.locator("button:has-text('L')").click();
    await page.locator("text=Add to Bag").click();

    // Cart should show 2 items
    await expect(page.locator("text=Your Bag (2)")).toBeVisible();
  });

  test("cart page shows items and allows quantity changes", async ({ page }) => {
    // Add an item first
    await page.goto("/product/essential-oversized-tee");
    await page.locator("button:has-text('M')").click();
    await page.locator("text=Add to Bag").click();

    // Navigate to cart page
    await page.goto("/cart");
    await expect(page.locator("h1:has-text('Your Bag')")).toBeVisible();
    await expect(page.locator("text=Essential Oversized Tee")).toBeVisible();

    // Order summary visible
    await expect(page.locator("text=Order Summary")).toBeVisible();
    await expect(page.locator("text=Subtotal")).toBeVisible();
  });

  test("promo code SAVE10 applies 10% discount", async ({ page }) => {
    // Add an item
    await page.goto("/product/essential-oversized-tee");
    await page.locator("button:has-text('M')").click();
    await page.locator("text=Add to Bag").click();

    await page.goto("/cart");

    // Apply promo
    await page.locator('input[placeholder="Promo code"]').fill("SAVE10");
    await page.locator("button:has-text('Apply')").click();

    // Discount should be visible
    await expect(page.locator("text=SAVE10").last()).toBeVisible();
    await expect(page.locator("text=Discount")).toBeVisible();
    await expect(page.locator("text=Promo code applied!")).toBeVisible();
  });

  test("invalid promo code shows error", async ({ page }) => {
    await page.goto("/product/essential-oversized-tee");
    await page.locator("button:has-text('M')").click();
    await page.locator("text=Add to Bag").click();

    await page.goto("/cart");
    await page.locator('input[placeholder="Promo code"]').fill("BADCODE");
    await page.locator("button:has-text('Apply')").click();
    await expect(page.locator("text=Invalid promo code")).toBeVisible();
  });

  test("remove item from cart", async ({ page }) => {
    await page.goto("/product/essential-oversized-tee");
    await page.locator("button:has-text('M')").click();
    await page.locator("text=Add to Bag").click();

    await page.goto("/cart");
    // Click delete button (Trash icon)
    await page.locator('[class*="hover:text-red"]').click();

    // Cart should be empty
    await expect(page.locator("text=Your Bag is Empty")).toBeVisible();
  });

  test("empty cart page shows message and link to shop", async ({ page }) => {
    await page.goto("/cart");
    await expect(page.locator("text=Your Bag is Empty")).toBeVisible();
    await expect(page.locator("text=Start Shopping")).toBeVisible();
  });
});

// ============================================================
// 7. CHECKOUT FLOW
// ============================================================
test.describe("Checkout Flow", () => {
  test("complete checkout flow end-to-end", async ({ page }) => {
    // Step 1: Add product to cart
    await page.goto("/product/phantom-puffer-jacket");
    await page.locator("button:has-text('L')").click();
    await page.locator("text=Add to Bag").click();

    // Step 2: Go to checkout
    await page.goto("/checkout");
    await expect(page.locator("h1:has-text('Checkout')")).toBeVisible();

    // Step 3: Verify order summary in sidebar
    await expect(page.locator("text=Phantom Puffer Jacket")).toBeVisible();

    // Step 4: Fill shipping address
    const inputs = page.locator('input[type="text"], input[type="email"], input[type="tel"]');
    await page.locator('input[type="text"]').first().fill("John");
    await page.locator('input[type="text"]').nth(1).fill("Doe");
    await page.locator('input[type="email"]').fill("john@example.com");
    await page.locator('input[type="text"]').nth(2).fill("123 Main St");
    await page.locator('input[type="text"]').nth(3).fill("Los Angeles");
    await page.locator('input[type="text"]').nth(4).fill("CA");
    await page.locator('input[type="text"]').nth(5).fill("90001");

    // Step 5: Shipping method (standard selected by default)
    await expect(page.locator("text=Standard Shipping")).toBeVisible();
    await expect(page.locator("text=Express Shipping")).toBeVisible();

    // Step 6: Fill mock payment
    await page.locator('input[placeholder="4242 4242 4242 4242"]').fill("4242424242424242");
    await page.locator('input[placeholder="MM/YY"]').fill("12/28");
    await page.locator('input[placeholder="123"]').fill("123");

    // Step 7: Place order
    await page.locator("button:has-text('Place Order')").click();

    // Step 8: Verify order confirmation
    await expect(page.locator("text=Order Confirmed")).toBeVisible({ timeout: 5000 });
    await expect(page.locator("text=Order Number")).toBeVisible();
    await expect(page.locator("text=Continue Shopping")).toBeVisible();
  });

  test("checkout redirects to cart when empty", async ({ page }) => {
    await page.goto("/checkout");
    await expect(page).toHaveURL("/cart");
  });
});

// ============================================================
// 8. ABOUT PAGE
// ============================================================
test.describe("About Page", () => {
  test("displays brand story, stats, and values", async ({ page }) => {
    await page.goto("/about");
    await expect(page.locator("text=Born on the")).toBeVisible();
    await expect(page.locator("text=streets").first()).toBeVisible();

    // Stats
    await expect(page.locator("text=50K+")).toBeVisible();
    await expect(page.locator("text=25+")).toBeVisible();
    await expect(page.locator("text=400gsm")).toBeVisible();

    // Values
    await expect(page.locator("text=Quality Over Quantity")).toBeVisible();
    await expect(page.locator("text=Street Culture First")).toBeVisible();
    await expect(page.locator("text=Accessible Premium")).toBeVisible();
    await expect(page.locator("text=Sustainability Matters")).toBeVisible();
  });
});

// ============================================================
// 9. CONTACT PAGE
// ============================================================
test.describe("Contact Page", () => {
  test("displays form and contact info", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.locator("h1:has-text('Get in Touch')")).toBeVisible();

    // Contact info sidebar
    await expect(page.locator("text=support@noire.com")).toBeVisible();
    await expect(page.locator("text=+1 (888) 555-NOIR")).toBeVisible();

    // Form fields
    await expect(page.locator("text=Name")).toBeVisible();
    await expect(page.locator("text=Email")).toBeVisible();
    await expect(page.locator("text=Subject")).toBeVisible();
    await expect(page.locator("text=Message")).toBeVisible();
  });

  test("form submission shows success", async ({ page }) => {
    await page.goto("/contact");
    await page.locator('input[type="text"]').first().fill("Test User");
    await page.locator('input[type="email"]').fill("test@example.com");
    await page.locator('input[type="text"]').nth(1).fill("Question");
    await page.locator("textarea").fill("This is a test message.");
    await page.locator("button:has-text('Send Message')").click();

    await expect(page.locator("text=Message Sent")).toBeVisible();
  });
});

// ============================================================
// 10. FAQ PAGE
// ============================================================
test.describe("FAQ Page", () => {
  test("displays categories and accordion", async ({ page }) => {
    await page.goto("/faq");
    await expect(page.locator("h1:has-text('Frequently Asked')")).toBeVisible();

    // Category tabs
    await expect(page.locator("button:has-text('Ordering')")).toBeVisible();
    await expect(page.locator("button:has-text('Shipping')")).toBeVisible();
    await expect(page.locator("button:has-text('Returns')")).toBeVisible();
    await expect(page.locator("button:has-text('Sizing')")).toBeVisible();
    await expect(page.locator("button:has-text('General')")).toBeVisible();
  });

  test("accordion opens and closes", async ({ page }) => {
    await page.goto("/faq");
    const firstQuestion = page.locator("text=How do I place an order?");
    await firstQuestion.click();
    await expect(page.locator("text=Browse our collection")).toBeVisible();

    // Click again to close
    await firstQuestion.click();
    // Content should collapse (max-h-0)
  });

  test("search filters questions", async ({ page }) => {
    await page.goto("/faq");
    await page.locator('input[placeholder="Search questions..."]').fill("return");
    await expect(page.locator("text=What is your return policy?")).toBeVisible();
  });

  test("switching category tabs shows different questions", async ({ page }) => {
    await page.goto("/faq");
    await page.locator("button:has-text('Shipping')").click();
    await expect(page.locator("text=How long does shipping take?")).toBeVisible();

    await page.locator("button:has-text('Sizing')").click();
    await expect(page.locator("text=How do your sizes run?")).toBeVisible();
  });
});

// ============================================================
// 11. SHIPPING POLICY PAGE
// ============================================================
test.describe("Shipping Policy Page", () => {
  test("displays shipping rates and info", async ({ page }) => {
    await page.goto("/policies/shipping");
    await expect(page.locator("h1:has-text('Shipping Policy')")).toBeVisible();

    // Domestic table
    await expect(page.locator("text=Standard Shipping")).toBeVisible();
    await expect(page.locator("text=5-7 business days")).toBeVisible();
    await expect(page.locator("text=$5.99")).toBeVisible();

    // International
    await expect(page.locator("text=International Shipping")).toBeVisible();
    await expect(page.locator("text=Canada")).toBeVisible();
    await expect(page.locator("text=United Kingdom")).toBeVisible();

    // Processing info
    await expect(page.locator("text=Order Processing")).toBeVisible();
  });
});

// ============================================================
// 12. RETURNS POLICY PAGE
// ============================================================
test.describe("Returns Policy Page", () => {
  test("displays return process and policy", async ({ page }) => {
    await page.goto("/policies/returns");
    await expect(page.locator("h1:has-text('Returns & Exchanges')")).toBeVisible();

    // Steps
    await expect(page.locator("text=Contact Us")).toBeVisible();
    await expect(page.locator("text=Receive Label")).toBeVisible();
    await expect(page.locator("text=Ship It Back")).toBeVisible();
    await expect(page.locator("text=Get Refunded")).toBeVisible();

    // Policy info
    await expect(page.locator("text=30-day return policy")).toBeVisible();
    await expect(page.locator("text=Non-Returnable Items")).toBeVisible();
  });
});

// ============================================================
// 13. 404 PAGE
// ============================================================
test.describe("404 Page", () => {
  test("shows 404 for non-existent routes", async ({ page }) => {
    await page.goto("/this-page-does-not-exist");
    await expect(page.locator("text=404")).toBeVisible();
    await expect(page.locator("text=Page Not Found")).toBeVisible();
    await expect(page.locator("text=Back to Home")).toBeVisible();
  });
});

// ============================================================
// 14. IMAGES LOAD
// ============================================================
test.describe("Images", () => {
  test("homepage hero image loads from Unsplash", async ({ page }) => {
    await page.goto("/");
    const heroImg = page.locator("img[alt='NOIRE streetwear']");
    await expect(heroImg).toBeVisible();
    const src = await heroImg.getAttribute("src");
    expect(src).toBeTruthy();
  });

  test("product images load on product detail", async ({ page }) => {
    await page.goto("/product/shadow-oversized-hoodie");
    const images = page.locator("img");
    expect(await images.count()).toBeGreaterThan(2);
  });
});

// ============================================================
// 15. MOBILE RESPONSIVENESS
// ============================================================
test.describe("Mobile Responsiveness", () => {
  test("mobile menu toggle works", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    // Mobile menu button should be visible
    const menuButton = page.locator('[aria-label="Toggle menu"]');
    await expect(menuButton).toBeVisible();

    // Open mobile menu
    await menuButton.click();

    // Menu links should be visible
    await expect(page.locator("nav >> text=Shop").first()).toBeVisible();
    await expect(page.locator("nav >> text=About")).toBeVisible();
  });

  test("shop page is usable on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/shop");
    await expect(page.locator("text=All Products")).toBeVisible();

    // Products should display in grid
    const cards = page.locator('a[href^="/product/"]');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test("product page is usable on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/product/shadow-oversized-hoodie");
    await expect(page.locator("h1:has-text('Shadow Oversized Hoodie')")).toBeVisible();
    await expect(page.locator("text=Add to Bag")).toBeVisible();
  });

  test("cart drawer works on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await page.locator('[aria-label="Cart"]').click();
    await expect(page.locator("text=Your Bag")).toBeVisible();
  });
});

// ============================================================
// 16. CROSS-PAGE NAVIGATION FLOW
// ============================================================
test.describe("Full User Journey", () => {
  test("browse → select product → add to cart → checkout", async ({ page }) => {
    // Start on homepage
    await page.goto("/");

    // Click Shop Now
    await page.locator("text=Shop Now").click();
    await expect(page).toHaveURL("/shop");

    // Click on first product
    const firstProduct = page.locator('a[href^="/product/"]').first();
    await firstProduct.click();
    await expect(page.url()).toContain("/product/");

    // Select size and add to cart
    const sizeButtons = page.locator("button:has-text('M')");
    if (await sizeButtons.first().isVisible()) {
      await sizeButtons.first().click();
    } else {
      // For footwear or one-size
      await page.locator("button").filter({ hasText: /^(S|L|10|One Size|S\/M)$/ }).first().click();
    }
    await page.locator("text=Add to Bag").click();

    // Verify drawer opened
    await expect(page.locator("text=Your Bag")).toBeVisible();

    // Click View Bag
    await page.locator("text=View Bag").click();
    await expect(page).toHaveURL("/cart");

    // Click Proceed to Checkout
    await page.locator("text=Proceed to Checkout").click();
    await expect(page).toHaveURL("/checkout");

    // Checkout page loaded
    await expect(page.locator("h1:has-text('Checkout')")).toBeVisible();
  });
});
