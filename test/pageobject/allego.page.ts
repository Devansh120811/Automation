import { Key } from "webdriverio";

class allegoRampup {
    get loginId() {
        return $('#login');
    }
    get password() {
        return $('#password');
    }
    get signInBtn() {
        return $('#login_submit');
    }
    get createBtn() {
        return $('#main_create_button')
    }
    get optionBtn() {
        return $('#main_options_button')
    }
    get manageSystem() {
        return $('span=Manage system')
    }
    get userGroup() {
        return $('span=Users & groups')
    }
    get addUserBtn() {
        return $('button[id="2"]')
    }
    get newUserProperty() {
        return { fName: $('#fn'), lName: $('#ln'), logIn: $('#li'), email: $('#em'), blgToGrp: $('#gidsInput'), soc: $('#socInput'), saveBtn: $('button[id="save"]') }
    }

    async loginUser(id: string, loginPass: string) {
        await this.loginId.click()
        await this.loginId.setValue(id);
        await this.password.click()
        await this.password.setValue(loginPass);
        await this.signInBtn.waitForClickable();
        await this.signInBtn.click();
    }

    async openMugScreen() {
        // await this.createBtn.waitForDisplayed();
        // await this.optionBtn.moveTo()
        await this.optionBtn.waitForDisplayed()
        await this.optionBtn.click()
        await this.manageSystem.moveTo()
        await this.manageSystem.click()
        await this.userGroup.moveTo()
        await this.userGroup.click()
    }

    async addNewUser(Fname: string, Lname: string, loginId: string, email: string, blgToGrp: string) {
        await this.addUserBtn.click()
        // await $('p=Basic').waitForDisplayed()
        await this.newUserProperty.fName.setValue(Fname);
        await this.newUserProperty.lName.setValue(Lname);
        await this.newUserProperty.logIn.setValue(loginId);
        await this.newUserProperty.email.setValue(email);
        // await this.newUserProperty.blgToGrp.click();
        await this.newUserProperty.blgToGrp.setValue(blgToGrp);
        await browser.keys(Key.Enter);
        // await this.newUserProperty.soc.setValue(soc);
        await this.newUserProperty.saveBtn.click()
    }


}

export default new allegoRampup()