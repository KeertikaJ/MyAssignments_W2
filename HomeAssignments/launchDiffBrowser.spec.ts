//Launch Red bus and Flipkart using Edge and firefox browser

import {chromium, firefox, test} from "@playwright/test";

//Launch RedBus in Edge
test("Launch Edge browser and open Redbus",async()=>{
const browserName = await chromium.launch({channel:'msedge',headless:false})
const context = await browserName.newContext();
const page = await context.newPage();
await page.goto("https://www.redbus.in");

console.log("Current URL: "+await page.url());
console.log("Current Title: "+await page.title());})

//Launch Flipkart in firefox
test("Launch firefox browser and open flipkart",async()=>{
 const browserName = await firefox.launch({headless:false});
 const context = await browserName.newContext();
 const page = await context.newPage();
 await page.goto("https://www.flipkart.com");
 
console.log("Current URL: "+await page.url());
console.log("Current Title: "+await page.title());})
