class ecommercePage {
    private get userName() {
        return $('#user-name');
    }
    private get password() {
        return $('#password');
    }
    private get loginBTN() {
        return $('#login-button');
    }
    private get CartBTN() {
        return $("#add-to-cart-sauce-labs-backpack")
    }
    private get removeBTN() {
        return $('#remove-sauce-labs-backpack')
    }
    private get shoppingCart() {
        return $('.shopping_cart_link')
    }
    private get checkoutBTN() {
        return $('#checkout')
    }
    private get firstName() {
        return $('#first-name')
    }
    private get lastName() {
        return $('#last-name')
    }
    private get postalCode() {
        return $('#postal-code')
    }
    private get continueBTN() {
        return $('#continue')
    }
    private get finishBTN() {
        return $('#finish')
    }
    private get h2Header() {
        return $('.complete-header')
    }
    async loginToApp(username: string, pass: string) {
        await this.userName.setValue(username);
        await this.password.setValue(pass);
        await this.loginBTN.click();
    }
    async clickOnCart() {
        await this.CartBTN.click();
    }
    async clickOnRemove() {
        await this.removeBTN.click();
    }
    async clickOnShoppingCart() {
        await this.shoppingCart.click();
    }
    async clickOnCheckout() {
        await this.checkoutBTN.click();
    }
    async enterCheckoutDetails(fname: string, lname: string, postalcode: string) {
        await this.firstName.setValue(fname);
        await this.lastName.setValue(lname);
        await this.postalCode.setValue(postalcode);
    }
    async clickOnContinue() {
        await this.continueBTN.click();
    }
    async clickOnFinish() {
        await this.finishBTN.click();
    }
    async getHeaderText() {
        return await this.h2Header.getText();
    }

}
export default new ecommercePage()