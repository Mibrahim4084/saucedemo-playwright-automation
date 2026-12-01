import {test,expect} from'../fixture/testfixture.js';

test.describe('Cart Page',async()=>{
    test.beforeEach('Cart Setup',async({home,cart,checkout,page})=>{
        await page.goto('/inventory.html');
        await home.atcButtonClick();
        await home.cartButtonClick();
        await cart.checkoutButtonClick();
    })
    test('Header',async({checkout,page})=>{
        await expect(checkout.headerField).toHaveText("Checkout: Your Information");
        
    })
    test('Set Form Fields',async({checkout,page})=>{
        await checkout.setFormFields('John','Doe','12345');
        await checkout.continueButtonClick();
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    })
})