export class sdCartPage{
     /** @param {import('@playwright/test').Page} page */
     constructor(page){
        this.page=page;
        this.headerField=page.getByText('Your Cart');
        this.checkoutButton=page.locator('#checkout');
        this.continueShoppingButton=page.locator('#continue-shopping');
     }
    async checkoutButtonClick(){
        await this.checkoutButton.click();
     }

}