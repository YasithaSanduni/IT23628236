const { test, expect } = require('@playwright/test');

const scenarios = [
    { id: 'TC01', input: 'suba udhaeesanak, expected: 'සුබ උදෑසනක්' },
    { id: 'TC02', input: 'ayyoo kalin plan karapu weekend trip eka cancel venavadha?  mama ticket confirm karanna oonea, naethnam refund eka ganna bari venavaa. Please reply asap machan.', expected: 'අය්යෝ කලින් plan කරපු weekend trip එක cancel වෙනවද?  මම ticket confirm කරන්න ඕනේ, නැත්නම් refund එක ගන්න bari වෙනවා. Please reply asap මචන්.' },
    { id: 'TC03', input: 'oya saniipen innavadha?', expected: 'ඔය සනීපෙන් ඉන්නවද?' },
    { id: 'TC04', input: 'oyaa enavaa nam mama enavaa', expected: 'ඔයා  එනවා  නම් මම එනවා' },
    { id: 'TC05', input: 'oyaa kothanatadha ennee', expected: 'ඔයා කොතනටද එන්නේ?' },
    { id: 'TC06', input: 'hariyata ahanna ', expected: 'හරියට අහන්න ' },
    { id: 'TC07', input: 'suba dhavasak! ', expected: 'සුබ දවසක්! ' },
    { id: 'TC08', input: 'oyaata puluvandha heta eeka genath dhenna ', expected: 'ඔයාට පුලුවන්ද හෙට ඒක ගෙනත් දෙන්න ' },
    { id: 'TC08', input: 'oyaata puluvandha heta eeka genath dhenna ', expected: 'ඔයාට පුලුවන්ද හෙට ඒක ගෙනත් දෙන්න ' },
    { id: 'TC08', input: 'oyaata puluvandha heta eeka genath dhenna ', expected: 'ඔයාට පුලුවන්ද හෙට ඒක ගෙනත් දෙන්න ' },
    { id: 'TC08', input: 'oyaata puluvandha heta eeka genath dhenna ', expected: 'ඔයාට පුලුවන්ද හෙට ඒක ගෙනත් දෙන්න ' },
    { id: 'TC08', input: 'oyaata puluvandha heta eeka genath dhenna ', expected: 'ඔයාට පුලුවන්ද හෙට ඒක ගෙනත් දෙන්න ' },
    { id: 'TC08', input: 'oyaata puluvandha heta eeka genath dhenna ', expected: 'ඔයාට පුලුවන්ද හෙට ඒක ගෙනත් දෙන්න ' },
    { id: 'TC08', input: 'oyaata puluvandha heta eeka genath dhenna ', expected: 'ඔයාට පුලුවන්ද හෙට ඒක ගෙනත් දෙන්න ' },
    { id: 'TC08', input: 'oyaata puluvandha heta eeka genath dhenna ', expected: 'ඔයාට පුලුවන්ද හෙට ඒක ගෙනත් දෙන්න ' },
    { id: 'TC08', input: 'oyaata puluvandha heta eeka genath dhenna ', expected: 'ඔයාට පුලුවන්ද හෙට ඒක ගෙනත් දෙන්න ' },
    

];

test.describe('Singlish Translation Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.swifttranslator.com/', { 
            waitUntil: 'load', 
            timeout: 60000 
        });
    });

    for (const data of scenarios) {
        test(`Testing ${data.id} - ${data.input}`, async ({ page }) => {
            const inputField = page.getByPlaceholder('Input Your Singlish Text Here.');
            
            await page.waitForTimeout(1000);
            await inputField.fill(''); 
            await inputField.fill(data.input); 

            await page.waitForTimeout(3000); 

            const outputField = page.locator('.card').filter({ hasText: 'Sinhala' }).locator('div.whitespace-pre-wrap');
            const actualText = (await outputField.innerText()).trim();

            console.log(`Test ID: ${data.id} | Input: ${data.input} | Expected: ${data.expected} | Actual: ${actualText}`);

            expect(actualText).toBe(data.expected);
        });
    }
});