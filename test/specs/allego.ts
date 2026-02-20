import allegoPage from "../pageobject/allego.page.ts";
describe("Allego Test Case",()=>{
    beforeEach(async()=>{
        await browser.url('https://dev-my.allego.com/home.do');
        await browser.maximizeWindow();
    })
    it("Create a user",async()=>{
        await allegoPage.loginUser('Devansh.pavlo@dev','abc123')
        await allegoPage.openMugScreen()
        await allegoPage.addNewUser('userN','Sharma','userPN1.vta@exp','pratham.sharma@brevitaz.com','Devansh Group')
        await browser.pause(3000)
    })
})