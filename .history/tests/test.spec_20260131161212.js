const { test, expect } = require('@playwright/test');

const scenarios = [
  { id: 'Pos_Fun_0001', input: 'saepasaniipa kohomadha?', expected: 'සැපසනීප කොහොමද?'},
  { id: 'Pos_Fun_0002', input: 'ayyoo kalin plan karapu weekend trip eka cancel venavadha?  mama ticket confirm karanna oonea, naethnam refund eka ganna baeri venavaa. Please reply asap machan.', expected: 'අය්යෝ කලින් plan කරපු weekend trip එක cancel වෙනවද?  මම ticket confirm කරන්න ඕනේ, නැත්නම් refund එක ගන්න බැරි වෙනවා. Please reply asap මචන්.' },
  { id: 'Pos_Fun_0003', input: 'oya saniipen innavadha?', expected: 'ඔය සනීපෙන් ඉන්නවද?' },
  { id: 'Pos_Fun_0004', input: 'magee OTP eka 554321.', expected: 'මගේ OTP එක 554321.' },
  { id: 'Pos_Fun_0005', input: 'වෙලාව කීයද?', expected: 'වෙලාව කීයද?' },
  { id: 'Pos_Fun_0006', input: 'Rs. 5000 dhenna.', expected: 'Rs. 5000 දෙන්න.' },
  { id: 'Pos_Fun_0007', input: 'mama iiyee gedhara giyaa.', expected: 'මම ඊයේ ගෙදර ගියා.' },
  { id: 'Pos_Fun_0008', input: 'bohoma sthuuthiyi oyaata.', expected: 'බොහොම ස්තූතියි ඔයාට.' },
  { id: 'Pos_Fun_0009', input: 'apple kg 5k geenna puLuvandha?', expected: 'apple kg 5ක් ගේන්න පුළුවන්ද?' },
  { id: 'Pos_Fun_0010', input: 'ikmanata reply karanna puluvandha? ', expected: 'ඉක්මනට reply කරන්න පුළුවන්ද?' },
  { id: 'Pos_Fun_0011', input: 'vahaama enna. ', expected: 'වහාම එන්න.' },
  { id: 'Pos_Fun_0012', input: 'mama kiyapu report eka thavama ivara naehae , eeka ivara vuNaama mama oyaata email ekak evannam', expected: 'මම කියපු report එක තවම ඉවර නැහැ , ඒක ඉවර වුණාම මම ඔයාට email එකක් එවන්නම්' },
  { id: 'Pos_Fun_0013', input: 'api adha enavaa', expected: 'අපි අද එනවා' },
  { id: 'Pos_Fun_0014', input: 'oyaagee PC eka vaeda karannee naedhdha?', expected: 'ඔයාගේ PC එක වැඩ කරන්නේ නැද්ද?' },
  { id: 'Pos_Fun_0015', input: 'podi podi dheeval thiyenavaa ', expected: 'පොඩි පොඩි දේවල් තියෙනවා' },
  { id: 'Pos_Fun_0016', input: 'mama kalin meeting ekata giyaa', expected: 'මම කලින් meeting එකට ගියා' },
  { id: 'Pos_Fun_0017', input: 'mama gedhara yanavaa', expected: 'මම ගෙදර යනවා' },
  { id: 'Pos_Fun_0018', input: 'adha mata office eke vaeda godak thiyenavaa. havasa channeling ekak thiyena nisaa vealaasana vaeda ivara karaganna ooni. eeth mata adha dhaval 12.00ta online meeting ekak thiyenavaa. mama haemotama mail ekak dhaemmaa eekata join venna kiyalaa. Meeting eekeedhi  kivvaa aayee 12-02-2026 sales gana complete document ekak dhenna oonii kiyala. ', expected: 'අද මට office eke වැඩ ගොඩක් තියෙනවා. හවස channeling එකක් තියෙන නිසා වේලාසන වැඩ ඉවර කරගන්න ඕනි. ඒත් මට අද දවල් 12.00ට online meeting එකක් තියෙනවා. මම හැමොටම mail එකක් දැම්මා ඒකට join වෙන්න කියලා. Meeting ඒකේදි  කිව්වා ආයේ 12-02-2026 sales ගන complete document එකක් දෙන්න ඕනී කියලා.' },
  { id: 'Pos_Fun_0019', input: 'morning ekeedhi meeting ekak thiyenavaa eeth professor eka late velaa aevillaa thiyennea. library ekedhi podi research  note ekak hadhanna puluvan haebaeyi godak velaa inna baehae. hostel ekeedhi movie balamu haebaeyi time eka rush velaa thiyenavaa. ', expected: 'morning එකේදි meeting එකක් තියෙනවා ඒත් professor එක late වෙලා ඇවිල්ලා තියෙන්නේ. library එකෙදි පොඩි research  note එකක් හදන්න පුලුවන් හැබැයි ගොඩක් වෙලා ඉන්න බැහැ. hostel එකේදි movie බලමු හැබැයි time එක rush වෙලා තියෙනවා.' },
  { id: 'Pos_Fun_0020', input: 'ape school eke project ekak thiyenavaa complete karanna. ee nisaa mama museum eka balanna yanna plan karan innavaa. mama museum ekata gihin rupiyal 200k dhilaa ethanin dhena guide book ekath gannavaa. ethakota mata details ekka haema dheyakma balaa ganna puluvan venavaa.', expected: 'ape school eke project එකක් තියෙනවා  complete කරන්න. ඒ නිසා මම museum එක බලන්න යන්න plan කරන් ඉන්නවා. මම museum එකට ගිහින් රුපියල් 200ක් දිලා එතනින් දෙන guide book එකත් ගන්නවා. එතකොට මට details එක්ක හැම දෙයක්ම බලා ගන්න පුලුවන් වෙනවා.' },
  { id: 'Pos_Fun_0021', input: 'ee ban mata adha thiyena online lecture ekee link eka dhaanna puluvandha? ikmanata whatsapp message ekak dhaapan machan. ela machan! ', expected: 'ඒ බන් මට අද තියෙන online lecture එකේ link එක දාන්න පුලුවන්ද? ඉක්මනට whatsapp message එකක් දාපන් මචන්. එල මචන්!' },
  { id: 'Pos_Fun_0022', input: 'bohoma sthuuthiyi oyaata.', expected: 'බොහොම ස්තූතියි ඔයාට.'},
  { id: 'Pos_Fun_0023', input: 'adha cancel', expected: 'අද cancel'},
  { id: 'Pos_Fun_0024', input: 'oyaa eeka karalaa naee', expected: 'ඔයා ඒක කරලා නෑ'},



  { id: 'Neg_Fun_0001', input: 'oyaagee laptop ekee zoom application eka update karalaa thiyaaganna, naethnam meeting ekata join venna baeri weyi', expected: 'ඔයාගේ laptop එකේ zoom application එක update කරලා තියාගන්න, නැත්නම් meeting එකට join වෙන්න බැරි වෙයි' },
  { id: 'Neg_Fun_0002', input: 'website eka www.sliit.lk venavaa.', expected: 'මම ගෙදර යනවා' },
  { id: 'Neg_Fun_0003', input: 'mama 8.00PM venakan innam.', expected: 'මචන් assignment එක explain කරපන්' },
  { id: 'Neg_Fun_0004', input: 'mata meeting ekata join venna baee mokadha magee PC eka update venavaa. Restart vuNaama mama ASAP ennam. oyaalaa PDF file eka check karalaa mata feedback ekak dhenavadha? Zoom link eka thaama vaeda naehae kiyalaa kattiya kiyanavaa. magee connection eka 100 Mbps thibbath screen share karanna amaaruyi', expected: 'මට meeting එකට join වෙන්න බෑ මොකද මගේ PC එක update වෙනවා. Restart වුණාම මම ASAP එන්නම්. ඔයාලා PDF file එක check කරලා මට feedback එකක් දෙනවද? Zoom link එක තාම වැඩ නැහැ කියලා කට්ටිය කියනවා. මගේ connection එක 100 Mbps තිබ්බත් screen share කරන්න අමාරුයි'},
  { id: 'Pos_Fun_0005', input: 'mama Google Drive ekee documents save karalaa thiyeNNee', expected: 'මම Google Drive එකේ documents save කරලා  තියෙන්නේ' },
  { id: 'Neg_Fun_0006', input: 'karuNaakara mata report eka email karanna puLuvandha? magee  connection eka 100 Mbps thibbath link eka vaeda karannee naehae. Laptop eka restart karalaa baeluvath thaama error ekak enavaa. oyaagee side eken check karalaa balanna puLuvandha? ethakota mata ASAP vaeda tika ivara karaganna puLuvan. meeka loku prashnayak nisaa ikmanin udhavvak balaaporoththu venavaa. sthuthiyi!', expected: 'කරුණාකර මට report එක email කරන්න පුළුවන්ද? මගේ  connection එක 100 Mbps තිබ්බත් link එක වැඩ කරන්නේ නැහැ. Laptop එක restart කරලා බැලුවත් තාම error එකක් එනවා. ඔයාගේ side එකෙන් check කරලා බලන්න පුළුවන්ද? එතකොට මට ASAP වැඩ ටික ඉවර කරගන්න පුළුවන්. මේක ලොකු ප්‍රශ්නයක් නිසා ඉක්මනින් උදව්වක් බලාපොරොත්තු වෙනවා. ස්තුතියි!' },
  { id: 'Neg_Fun_0007', input: 'magee phone ekee 128GB thiyenavaa', expected: 'මගේ phone එකේ 128GB තියෙනවා'},
  { id: 'Neg_Fun_0008', input: 'magee email eka test@gmail.com venavaa', expected: 'මගේ email එක test@gmail.com වෙනවා'},
  { id: 'Neg_Fun_0009', input: 'mama 8.00PM venakan innam.', expected: 'මම 8.00PM වෙනකන් ඉන්නම්.'},
  { id: 'Neg_Fun_0011', input: 'mata meeting ekata join venna baee mokadha magee PC eka update venavaa. Restart vuNaama mama ASAP ennam. oyaalaa PDF file eka check karalaa mata feedback ekak dhenavadha? Zoom link eka thaama vaeda naehae kiyalaa kattiya kiyanavaa. magee connection eka 100 Mbps thibbath skriin share karanna amaaruyi', expected: 'මට meeting එකට join වෙන්න බෑ මොකද මගේ පීසී එක update වෙනවා. Restart වුණාම මම ASAP එන්නම්. ඔයාලා PDF file එක check කරලා මට feedback එකක් දෙනවද? Zoom link එක තාම වැඩ නැහැ කියලා කට්ටිය කියනවා. මගේ connection එක 100 Mbps තිබ්බත් ස්ක්‍රීන් share කරන්න අමාරුයි'},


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
            
            await page.waitForTimeout(2000);
            await inputField.fill(''); 
            await inputField.fill(data.input); 

            await page.waitForTimeout(7000); 

            const outputField = page.locator('.card').filter({ hasText: 'Sinhala' }).locator('div.whitespace-pre-wrap');
            const actualText = (await outputField.innerText()).trim();

            console.log(`Test ID: ${data.id} | Input: ${data.input} | Expected: ${data.expected} | Actual: ${actualText}`);

            expect(actualText).toBe(data.expected);
        });
    }
});