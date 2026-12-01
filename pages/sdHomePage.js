export class sdHomePage{
    /** @param {import('@playwright/test').Page} page */
    constructor(page){
        this.page=page;
        this.headerField=page.locator('.title');
        this.filterDropDown=page.locator('.product_sort_container');
        this.atcButton=page.locator('#add-to-cart-sauce-labs-onesie');
        this.cartButton=page.locator('.shopping_cart_link');
    }
    
    async filterSelection(){
        await this.filterDropDown.selectOption({value:'lohi'});
    }
    async atcButtonClick(){
        await this.atcButton.click();
    }
    async cartButtonClick(){
        await this.cartButton.click();
    }
}