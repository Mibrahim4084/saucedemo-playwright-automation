 export class sdLoginPage {
     /** @param {import('@playwright/test').Page} page */
    constructor(page) {
         this.page = page;
       this.userNamdeField = page.locator('#user-name');
        this.passwordField = page.locator('#password');
        this.loginButton = page.locator('#login-button');
//     }
//     setLoginValues(un, pass) {
//         this.userNamdeField.fill(un);
//         this.passwordField.fill(pass);
    }
        async loginButtonClick(){
         await this.loginButton.click();
     }
}
 