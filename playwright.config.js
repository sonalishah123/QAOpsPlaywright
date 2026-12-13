const {defineConfig}= require ('@playwright/test');

module.exports= defineConfig ({
testDir: './tests',
  timeout: 40 * 1000,
  
  reporter: 'html',

  use: { 
    browserName: 'chromium',
    headless: false ,
    screenshot: 'on',
    trace:'on',
  

  },
  
});