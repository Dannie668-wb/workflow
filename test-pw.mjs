import { chromium } from 'playwright'

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage()
const errors = []
page.on('console', msg => {
  if (msg.type() === 'error') errors.push(msg.text().substring(0, 300))
})
await page.goto('http://localhost:5176/', { waitUntil: 'networkidle', timeout: 15000 })
await page.waitForTimeout(2000)
await page.screenshot({ path: 'C:/Users/daidai/.claude/image-cache/workflow-initial.png' })
console.log('PAGE ERRORS:', JSON.stringify(errors))

const edges = await page.$$('.react-flow__edge')
console.log('Edge count:', edges.length)

const viewport = await page.$('.react-flow__viewport')
if (viewport) {
  const box = await viewport.boundingBox()
  await page.mouse.move(box.x + 280, box.y + 100)
  await page.waitForTimeout(1000)
  await page.screenshot({ path: 'C:/Users/daidai/.claude/image-cache/workflow-hover.png' })
  console.log('Hover screenshot saved')
}
await browser.close()
