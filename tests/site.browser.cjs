async (page) => {
  const origin = new URL(page.url()).origin;
  page.setDefaultTimeout(10_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.context().route("**/*", (request) => new URL(request.request().url()).origin === origin
    ? request.continue()
    : request.abort());

  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  function check(condition, message) {
    if (!condition) throw new Error(message);
  }

  async function checkLayout(width, primaryAction) {
    const viewport = page.viewportSize();
    const action = await primaryAction.boundingBox();
    check(action && action.y >= 0 && action.y + action.height <= viewport.height, `CTA outside the first screen at ${width}px`);
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    check(scrollWidth <= width, `Horizontal overflow at ${width}px: ${scrollWidth}px`);
  }

  const languages = [
    { locale: "it", about: "/it/chi-siamo", service: "/it/servizi-extra", contact: "/it/contatti", selected: "Team · 12 contenuti" },
    { locale: "en", about: "/en/about", service: "/en/additional-services", contact: "/en/contact", selected: "Team · 12 pieces of content" },
  ];

  for (const { locale, about, service, contact, selected } of languages) {
    for (const [width, height] of [[390, 844], [768, 1024], [1440, 900]]) {
      await page.setViewportSize({ width, height });
      await page.goto(origin + about + "/", { waitUntil: "domcontentloaded" });
      check(await page.locator("main h1").textContent().then((text) => text.includes("Nicoletta Pelosi")), `About copy missing in ${locale}`);
      await page.waitForFunction(() => document.querySelector("main header img")?.naturalWidth > 0);
      const aboutCTA = page.locator(`main header a[href="${contact}"]`);
      await checkLayout(width, aboutCTA);
      await aboutCTA.click();
      await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === contact);
      for (const label of ["name", "email", "message"]) {
        await page.locator(`label[for="contact-${label}"]`).waitFor();
        await page.locator(`#contact-${label}`).waitFor();
      }

      await page.goto(origin + service + "/social-media-content-marketing/", { waitUntil: "domcontentloaded" });
      const pricingCTA = page.locator('main header a[href="#packages"]');
      await checkLayout(width, pricingCTA);
      await pricingCTA.click();
      await page.waitForURL(/#packages$/);
      check(await page.locator("#packages article").count() === 3, `Expected three social packages in ${locale}`);
      await page.locator(`#packages a[href="${contact}?package=social-12"]`).click();
      await page.waitForURL((url) => url.searchParams.get("package") === "social-12");
      await page.getByText(selected, { exact: true }).waitFor();
    }
  }

  await page.getByRole("button", { name: "IT", exact: true }).click();
  await page.waitForURL((url) => url.pathname === "/it/contatti" && url.searchParams.get("package") === "social-12");
  await page.getByText("Team · 12 contenuti", { exact: true }).waitFor();

  const quoteServices = [
    "app-digital-products",
    "web-development-cms",
    "ux-research-prototyping",
    "landing-pages-3d-web-experiences",
    "brand-identity-graphic-design",
    "digital-project-consultation-and-support-in-development",
  ];

  for (const { locale, service, contact } of languages) {
    const mainServices = locale === "it" ? "/it/servizi" : "/en/services";
    await page.setViewportSize({ width: 390, height: 844 });
    for (const [index, slug] of quoteServices.entries()) {
      const base = index < 4 ? mainServices : service;
      await page.goto(origin + base + "/" + slug + "/", { waitUntil: "domcontentloaded" });
      await checkLayout(390, page.locator('main header a[href="#packages"]'));
      const section = page.locator("#packages");
      check(await section.locator("article").count() === 3, `Expected three packages for ${slug} in ${locale}`);
      check(!(await section.innerText()).includes("€"), `Unexpected public price for ${slug} in ${locale}`);
      for (const tier of ["base", "team", "pro"]) {
        await section.locator(`a[href="${contact}?package=${slug}-${tier}"]`).waitFor();
      }
      if (index < 2) {
        const outcome = await section.locator("article").nth(1).locator("p.font-display").innerText();
        await section.locator(`a[href="${contact}?package=${slug}-team"]`).click();
        await page.waitForURL((url) => url.searchParams.get("package") === `${slug}-team`);
        await page.getByText(`Team · ${outcome}`, { exact: true }).waitFor();
      }
    }

    const callPath = locale === "it" ? "/it/call-conoscitiva/" : "/en/introductory-call/";
    const callTitle = locale === "it" ? "Call conoscitiva di 15 minuti" : "15-minute introductory call";
    await page.goto(origin + callPath, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: callTitle, exact: true }).waitFor();
    const bookingCTA = page.locator('main header a[href="#booking"]');
    await checkLayout(390, bookingCTA);
    await bookingCTA.click();
    await page.waitForURL(/#booking$/);
    await page.locator('#booking a[href^="https://calendly.com/"]').waitFor();
    check(!(await page.locator("main").innerText()).toLowerCase().includes("audit"), `Old audit copy in ${locale}`);
  }

  check(pageErrors.length === 0, pageErrors.join("\n"));

  return "KLYK browser checks passed: About, service packages, contact and introductory call in IT and EN";
}
