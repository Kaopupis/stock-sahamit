// Render chatbot.html (1920x1080 landscape) to chatbot.png at 2x.
// Run from this folder:  NODE_PATH=$(npm root -g) node render-chatbot.cjs
const {chromium}=require('playwright');
const path=require('path');
(async()=>{
  const proxy=process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY}:undefined;
  const b=await chromium.launch({proxy,args:['--ignore-certificate-errors']});
  const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:2});
  await p.goto('file://'+path.join(__dirname,'chatbot.html'),{waitUntil:'networkidle'});
  await p.evaluate(()=>document.fonts.ready);
  const over=await p.evaluate(()=>{const l=document.querySelector('.left');return Math.round(l.scrollHeight-l.clientHeight)});
  if(over>0) console.log('left column overflows by '+over+'px');
  await p.locator('#chatbot').screenshot({path:path.join(__dirname,'chatbot.png')});
  await b.close();
})();
