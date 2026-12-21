const {chromium}=require('playwright')
;(async()=>{
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const page=await browser.newPage({viewport:{width:1440,height:980},deviceScaleFactor:process.env.RENDER?1.5:1})
page.on('response',r=>{if(r.status()>=400)throw Error('HTTP error '+r.url())})
page.on('pageerror',e=>console.log(e.message));page.on('console',m=>{if(['error','warning'].includes(m.type())) console.log(m.text().slice(0,240))})
page.setDefaultTimeout(12000)
await page.goto('http://127.0.0.1:'+(process.env.PORT||4175))
const click=name=>page.getByRole('button',{name,exact:true}).click()
await page.locator('.announce:enabled').click()
const stage=page.locator('.stage')
async function wait(){await stage.locator('canvas').waitFor();await stage.locator('small').waitFor({state:'hidden'});await page.waitForTimeout(800)}
for(const color of ['Peacock','Garnet']){
if(color==='Garnet')await click(color)
await wait()
await page.screenshot({path:'../work/'+color+'.png'})
let box=await stage.boundingBox()
await page.locator('.tools').evaluate(el=>el.style.visibility='hidden')
for(let j=0;j<3;j++){
if(j){await page.mouse.move(box.x+box.width*.77,box.y+200);await page.mouse.down();await page.mouse.move(box.x+box.width*.77-box.height/4,box.y+200,{steps:5});await page.mouse.up();await page.waitForTimeout(1700)}
if(process.env.RENDER)await stage.screenshot({path:'../work/'+color+j+'.png',timeout:8000})
}
await page.locator('.tools').evaluate(el=>el.style.visibility='')
await click('Reset')
}
for(const name of ['Garment only','Show mannequin','Rotate','Pause rotation','Zoom in','Zoom out','Reset','Fullscreen','Fullscreen','Photos','Zoom','3D']){await click(name);console.log(name)}
await wait()
await page.setViewportSize({width:390,height:844});await page.waitForTimeout(800)
await page.screenshot({path:'../work/phone.png'})
await page.locator('dialog select').selectOption('M');await click('Add to bag')
console.log(await page.locator('dialog').innerText())
}finally{await browser.close()}
})()
