const { test, expect } = require('@playwright/test');

const scenarios = [
    { id: 'TC01', input: 'saepasaniipa kohomadha?', expected: 'සැපසනීප කොහොමද?'},
    { id: 'TC02', input: 'ayyoo kalin plan karapu weekend trip eka cancel venavadha?  mama ticket confirm karanna oonea, naethnam refund eka ganna bari venavaa. Please reply asap machan.', expected: 'අය්යෝ කලින් plan කරපු weekend trip එක cancel වෙනවද?  මම ticket confirm කරන්න ඕනේ, නැත්නම් refund එක ගන්න bari වෙනවා. Please reply asap මචන්.' },
    { id: 'TC03', input: 'oya saniipen innavadha?', expected: 'ඔය සනීපෙන් ඉන්නවද?' },
    { id: 'TC04', input: 'magee aluth address eka Maharagama, oyaa enna kalin mata call ekak dhenna.', expected: 'මගේ අලුත් address එක මහරගම, ඔයා එන්න කලින් මට call එකක් දෙන්න.' },
    { id: 'TC05', input: 'karuNaakaralaa mata meeka kiyalaa dhenna puLuvandha?', expected: 'කරුණාකරලා මට මේක කියලා දෙන්න පුළුවන්ද?.' },
    { id: 'TC06', input: 'Rs. 5000 dhenna.', expected: 'Rs. 5000 දෙන්න.' },
    { id: 'TC07', input: 'mama iiyee gedhara giyaa.', expected: 'මම ඊයේ ගෙදර ගියා.' },
    { id: 'TC08', input: 'bohoma sthuuthiyi oyaata.', expected: 'බොහොම ස්තූතියි ඔයාට.' },
    { id: 'TC09', input: 'apple kg 5k geenna puLuvandha?', expected: 'apple kg 5ක් ගේන්න පුළුවන්ද?' },
    { id: 'TC10', input: 'ikmanata reply karanna puluvan dha? ', expected: 'ඉක්මනට reply කරන්න පුලුවන් ද?' },
    { id: 'TC11', input: 'vahaama enna. ', expected: 'වහාම එන්න.' },
    { id: 'TC12', input: 'oyaagee laptop ekee zoom application eka update karalaa thiyaaganna, naethnam meeting ekata join venna baeri veyi ', expected: 'ඔයාගේ laptop එකේ zoom application එක update කරලා තියාගන්න, නැත්නම් meeting එකට join වෙන්න බැරි වෙයි' },
    { id: 'TC13', input: 'mama kiyapu report eka thavama ivara naehae, eeka ivara vuNaama mama oyaata email ekak evannam', expected: 'මම කියපු report එක තවම ඉවර නැහැ, ඒක ඉවර වුණාම මම ඔයාට email එකක් එවන්නම්' },
    { id: 'TC14', input: 'api adha enavaa ', expected: 'අපි අද එනවා' },
    { id: 'TC15', input: '"heta mama colombo yanavaa train ekee.', expected: 'හෙට මම colombo යනවා train එකේ.' },
    { id: 'TC16', input: 'podi podi dheeval thiyenavaa ', expected: 'පොඩි පොඩි දේවල් තියෙනවා' },
    { id: 'TC17', input: 'mama kalin meeting ekata giyaa', expected: 'මම කලින් meeting එකට ගියා' },
    { id: 'TC18', input: 'veelaasana gihin inna epaa', expected: 'වේලාසන ගිහින් ඉන්න එපා' },
    { id: 'TC19', input: 'mama Google Drive ekee documents save karalaa thiyennee', expected: 'මම Google Drive එකේ documents save කරලා තියෙන්නේ' },
    { id: 'TC20', input: 'ape school eke project ekak thiyenavaa complete karanna. ee nisaa mama museum eka balanna yanna plan karan innavaa. mama museum ekata gihin rupiyal 200k dhilaa ethanin dhena guide book ekath gannavaa. ethakota mata details ekka haema dheyakma balaa ganna puluvan venavaa.', expected: 'ape school eke project එකක් තියෙනවා complete කරන්න. ඒ නිසා මම museum එක බලන්න යන්න plan කරන් ඉන්නවා. මම museum එකට ගිහින් රුපියල් 200ක් දිලා එතනින් දෙන guide book එකත් ගන්නවා. එතකොට මට details එක්ක හැම දෙයක්ම බලා ගන්න පුලුවන් වෙනවා.' },
    { id: 'TC21', input: 'adha mata office eke vaeda godak thiyenavaa. havasa channeling ekak thiyena nisaa vealaasana vaeda ivara karaganna ooni. eeth mata adha dhaval 12.00ta online meeting ekak thiyenavaa. mama haemotama mail ekak dhaemmaa eekata join venna kiyalaa. Meeting eekeedhi  kivvaa aayee 12-02-2026 sales gana complete document ekak dhenna oonii kiyala. ', expected: 'අද මට office eke වැඩ ගොඩක් තියෙනවා. හවස channeling එකක් තියෙන නිසා වේලාසන වැඩ ඉවර කරගන්න ඕනි. ඒත් මට අද දවල් 12.00ට online meeting එකක් තියෙනවා. මම හැමොටම mail එකක් දැම්මා ඒකට join වෙන්න කියලා. Meeting ඒකේදි  කිව්වා ආයේ 12-02-2026 sales ගන complete document එකක් දෙන්න ඕනී කියල.' },
    { id: 'TC22', input: 'ee ban mata adha thiyena online lecture ekee link eka dhaanna puluvandha? ikmanata whatsapp message ekak dhaapan machan. ela machan! ', expected: 'ඒ බන් මට අද තියෙන online lecture එකේ link එක දාන්න පුලුවන්ද? ඉක්මනට whatsapp message එකක් දාපන් මචන්. එල මචන්!' },



];
test.describe('Singlish Translation Tests', () => {

  test.beforeEach(async ({ page }) => {
      await page.goto('https://www.swifttranslator.com/', { 
          waitUntil: 'load', 
          timeout: 60000 
      });
  });

  for (const data of scenarios) {
      test(⁠ Testing ${data.id} - ${data.input} ⁠, async ({ page }) => {
          const inputField = page.getByPlaceholder('Input Your Singlish Text Here.');
          
          await page.waitForTimeout(1000);
          await inputField.fill(''); 
          await inputField.fill(data.input); 

          await page.waitForTimeout(3000); 

          const outputField = page.locator('.card').filter({ hasText: 'Sinhala' }).locator('div.whitespace-pre-wrap');
          const actualText = (await outputField.innerText()).trim();

          console.log(⁠ Test ID: ${data.id} | Input: ${data.input} | Expected: ${data.expected} | Actual: ${actualText} ⁠);

          expect(actualText).toBe(data.expected);
      });
  }
});