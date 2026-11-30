import { expect, test, type Page } from '@playwright/test'

const STAFF_PASSWORD = process.env.ADMIN_PASSWORD ?? 'local-dev-staff'

const allDayHours = Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((day) => [day, { open: '00:00', close: '23:59' }]))

const signInStaff = async (page: Page) => {
  await page.goto('/admin/login')
  await page.getByLabel('Your name').fill('E2E Staff')
  await page.getByLabel('Staff password').fill(STAFF_PASSWORD)
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page.getByRole('heading', { name: 'Live orders' })).toBeVisible()
}

test('customer orders, staff moves it, tracking updates live', async ({ browser }) => {
  // Staff: open Akesan all day so the test does not depend on the clock.
  const staff = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage()
  await signInStaff(staff)
  const saved = await staff.request.post('/api/admin/branches/akesan', { data: { hours: allDayHours, acceptsOnlineOrders: true, allowsPayOnDelivery: true } })
  expect(saved.ok()).toBeTruthy()

  // Customer: menu → item sheet → cart
  const customer = await (await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true })).newPage()
  await customer.goto('/menu')
  await customer.locator('#branch').selectOption('akesan')
  await customer.locator('#swallow li button').first().click()
  await customer.getByRole('button', { name: /One more/ }).click()
  await customer.getByRole('button', { name: /Add to order · ₦600/ }).click()
  await expect(customer.getByRole('link', { name: /2 items · ₦600/ })).toBeVisible()

  // Cart: edit quantity
  await customer.getByRole('link', { name: /View cart/ }).click()
  await expect(customer.getByRole('heading', { name: 'Your cart' })).toBeVisible()
  await customer.getByRole('button', { name: /One more Àmàlà/ }).click()
  await expect(customer.getByRole('link', { name: /Checkout · ₦900/ })).toBeVisible()
  await customer.getByRole('link', { name: /Checkout · ₦900/ }).click()

  // Checkout: validation, then a valid pickup + pay-at-counter order
  await customer.getByRole('button', { name: /Place order · ₦900/ }).click()
  await expect(customer.getByText('Tell us your name.')).toBeVisible()
  await customer.getByLabel('Your name').fill('Tolu E2E')
  await customer.getByLabel('Phone number').fill('0803 123 4567')
  await customer.getByRole('button', { name: /Place order · ₦900/ }).click()

  // Tracking page
  await expect(customer.getByText(/Order placed! Your order number is ATT-/)).toBeVisible()
  const number = (await customer.locator('h1').innerText()).trim()
  expect(number).toMatch(/^ATT-\d{4}-\d{4}$/)
  await expect(customer.getByText('Live', { exact: true })).toBeVisible()

  // Staff board receives it and moves it through the statuses
  const card = staff.locator('article', { hasText: number })
  await expect(card).toBeVisible()
  await card.getByRole('button', { name: 'Accept' }).click()
  await expect(customer.getByText('Kitchen don see your order (current)')).toBeVisible()
  await staff.locator('article', { hasText: number }).getByRole('button', { name: 'Start cooking' }).click()
  await expect(customer.getByText('Your food dey fire (current)')).toBeVisible()
  await staff.locator('article', { hasText: number }).getByRole('button', { name: 'Ready for pickup' }).click()
  await staff.locator('article', { hasText: number }).getByRole('button', { name: 'Completed' }).click()
  await expect(customer.getByText('Enjoy your meal! (current)')).toBeVisible()
})

test('tracking needs the right phone digits', async ({ page }) => {
  await page.goto('/track')
  await page.getByLabel('Order number').fill('ATT-0000-0001')
  await page.getByLabel('Last 4 digits of your phone').fill('0000')
  await page.getByRole('button', { name: 'Track order' }).click()
  await expect(page.getByText('We no find an order with those details.')).toBeVisible()
})
