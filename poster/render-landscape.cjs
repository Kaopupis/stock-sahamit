// Render a 1920x1080 landscape page to PNG at 2x.
// Usage (from this folder):  NODE_PATH=$(npm root -g) node render-landscape.cjs sales.html
const {chromium}=require('playwright');
const path=require('path');
(async()=>{
  const file=process.argv[2]; if(!file){console.error('usage: node render-landscape.cjs <page.html>');process.exit(1)}
  const proxy=process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY}:undefined;
  const b=await chromium.launch({proxy,args:['--ignore-certificate-errors']});
  const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:2});
  await p.goto('file://'+path.join(__dirname,file),{waitUntil:'networkidle'});
  await p.evaluate(()=>document.fonts.ready);
  const over=await p.evaluate(()=>{const l=document.querySelector('.left');return l?Math.round(l.scrollHeight-l.clientHeight):0});
  if(over>0) console.log('left column overflows by '+over+'px');
  await p.locator('.slide').first().screenshot({path:path.join(__dirname,file.replace(/\.html$/,'.png'))});
  await b.close();
})();
