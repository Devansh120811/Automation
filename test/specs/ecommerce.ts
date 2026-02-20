import ecommercePage from "../pageobject/ecommerce.page.ts";

describe('Ecommerce App', () => {
    it('testing the ecommerce app', async () => {
        await browser.url('https://www.saucedemo.com/');
        await browser.maximizeWindow();
        await ecommercePage.loginToApp('standard_user', 'secret_sauce');
        await browser.pause(1000)
        await ecommercePage.clickOnCart();
        await browser.pause(1000)
        await ecommercePage.clickOnRemove();
        await browser.pause(1000)
        await ecommercePage.clickOnCart()
        await browser.pause(1000)
        await ecommercePage.clickOnShoppingCart()
        await browser.pause(1000)
        await ecommercePage.clickOnCheckout()
        await browser.pause(1000)
        await ecommercePage.enterCheckoutDetails('Pratham', 'Sharma', '123456')
        await browser.pause(1000)
        await ecommercePage.clickOnContinue()
        await browser.pause(1000)
        await ecommercePage.clickOnFinish()
        await browser.pause(1000)
        const headerText = await ecommercePage.getHeaderText();
        await browser.pause(1000)
        expect(headerText).toBe('Thank you for your order!')
        await browser.pause(5000)

    })
})