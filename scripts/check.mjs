import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out=path.join(root,'dist');
const routes=['/','/about/','/blog/','/contact/','/privacy/'];
let failures=[];
for(const route of [...routes,'/404.html']){
 const file=path.join(out,route.endsWith('.html')?route:route+'index.html');
 const html=await fs.readFile(file,'utf8');
 if((html.match(/<h1[ >]/g)||[]).length!==1)failures.push(route+': needs exactly one h1');
 if(!html.includes('content="noindex, nofollow, noarchive"'))failures.push(route+': missing noindex');
 if(!html.includes('lang="en-GB"'))failures.push(route+': missing language');
 for(const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)){
  const url=match[1];
  try{const stat=await fs.stat(path.join(out,url));if(stat.isDirectory())await fs.access(path.join(out,url,'index.html'));}
  catch{failures.push(route+': broken internal URL '+url);}
 }
 if(/notion-file-block|prod-files-secure|collection:\/\/|studiodesanna|GTM-|podcast/i.test(html))failures.push(route+': unintended reference');
 for(const match of html.matchAll(/<img\b[^>]*>/g)){if(!/alt="[^"]*"/.test(match[0]))failures.push(route+': image missing alt');}
}
const contact=await fs.readFile(path.join(out,'contact/index.html'),'utf8');
if(!contact.includes('Open email draft')||!contact.includes('Nothing entered here is submitted'))failures.push('Contact flow must explain email-draft behaviour');
const robots=await fs.readFile(path.join(out,'robots.txt'),'utf8');
if(!robots.includes('Disallow: /'))failures.push('Preview robots restriction missing');
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}else console.log('Checked all routes, internal assets, preview indexing, image alt text, private-source exclusions and contact behaviour.');
