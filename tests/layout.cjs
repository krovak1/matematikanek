const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs');

(async()=>{
  fs.mkdirSync('screens',{recursive:true});
  const browser=await chromium.launch({channel:'chrome'});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',err=>{errors.push(err.message);console.error(err.message);});
    await page.goto(pathToFileURL(process.cwd()+'/app/assets/index.html').href);
    const shot=async n=>{
      await page.waitForTimeout(100);
      await page.screenshot({path:'screens/'+n+'.png'});
      const overflow=await page.evaluate(()=>['#app','.journey','.grades','.telo'].filter(s=>{
        const el=document.querySelector(s);
        return el&&el.scrollWidth>el.clientWidth+2;
      }));
      assert.deepEqual(overflow,[],n+' overflow '+overflow);
    };
    const click=(a,k='')=>page.locator('[data-a='+a+']'+(k!==''?'[data-k="'+k+'"]':'')).first().click({timeout:4000});
    await shot('start');await click('tr',1);await shot('map');
    await click('otevri');await click('start');await shot('book');
    await click('tbp');await click('tbp',2);await click('tbp',3);await click('start');await shot('lesson');
    await click('vyber');await shot('answer');await click('konec');await click('domu');
    await click('album');await shot('album');await click('domu');
    await click('rodic');
    const operands=(await page.locator('.stred>div').first().innerText()).match(/\d+/g);
    const product=Number(operands[0])*Number(operands[1]);
    await page.getByRole('button',{name:String(product),exact:true}).click({timeout:4000});
    await shot('settings');await click('stats');await shot('stats');await click('domu');
    await click('grades');await click('tr',8);await shot('senior');
    await click('adaptive');await shot('keypad');await click('konec');await click('domu');
    await page.setViewportSize({width:900,height:700});
    await click('grades');await click('tr',3);await shot('tablet');
    await page.setViewportSize({width:320,height:568});
    await click('grades');await shot('compact');
    for(let i=1;i<=9;i++){
      await click('tr',i);await shot('grade-'+i);await click('grades');
    }
    await page.setViewportSize({width:640,height:360});await shot('landscape');
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
