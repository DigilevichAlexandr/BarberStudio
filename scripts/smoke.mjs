import { chromium, devices } from 'playwright'

const BASE = 'http://127.0.0.1:5174/'

async function run() {
  const browser = await chromium.launch({ headless: true })
  const errors = []
  const page = await browser.newPage()

  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`)
  })

  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForSelector('text=YOUR STYLE')

  // Gallery filter
  await page.getByRole('button', { name: 'FADE', exact: true }).click()
  await page.waitForTimeout(300)
  const fadeCards = await page.locator('#gallery article').count()
  if (fadeCards < 1) errors.push('FADE filter returned no cards')

  await page.getByRole('button', { name: 'ALL', exact: true }).click()

  // Modal
  await page.locator('#gallery article').first().locator('button').first().click()
  await page.waitForSelector('[role="dialog"]')
  await page.locator('[role="dialog"]').getByRole('button', { name: 'ЗАПИСАТЬСЯ' }).click()
  await page.waitForSelector('#booking')

  // Booking form
  await page.fill('input[placeholder="Александр"]', 'Test User')
  await page.fill('input[placeholder="+375 XX XXX XX XX"]', '+375291112233')
  await page.locator('#booking input[type="date"]').fill('2026-09-15')
  await page.locator('#booking').getByRole('button', { name: 'BOOK NOW' }).click()
  await page.waitForSelector('text=Заявка отправлена!')

  // Services CTA
  await page.getByRole('button', { name: 'НАШИ РАБОТЫ' }).click()
  await page.waitForTimeout(400)

  // Mobile
  const mobile = await browser.newPage({ ...devices['iPhone 13'] })
  const mobileErrors = []
  mobile.on('pageerror', (err) => mobileErrors.push(err.message))
  await mobile.goto(BASE, { waitUntil: 'networkidle' })
  await mobile.getByLabel('Open menu').click()
  await mobile.getByRole('banner').getByRole('button', { name: 'Gallery' }).click()
  await mobile.waitForTimeout(400)
  await mobile.locator('.fixed.inset-x-0.bottom-0').getByRole('button', { name: 'BOOK NOW' }).click()
  await mobile.waitForSelector('#booking')

  // Before/After drag — reopen desktop page interactions
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.locator('#gallery').scrollIntoViewIfNeeded()
  const slider = page.locator('.touch-none').first()
  await slider.scrollIntoViewIfNeeded()
  const box = await slider.boundingBox()
  if (box) {
    await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.5)
    await page.mouse.up()
  }

  await browser.close()

  const all = [...errors, ...mobileErrors.map((e) => `mobile: ${e}`)]
  if (all.length) {
    console.error('FAILED\n' + all.join('\n'))
    process.exit(1)
  }
  console.log('OK: desktop + mobile smoke passed')
  console.log(`Gallery FADE cards: ${fadeCards}`)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
