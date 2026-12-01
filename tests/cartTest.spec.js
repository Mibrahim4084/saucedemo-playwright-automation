import {test,expect} from '../fixture/testfixture';

test.describe('Cart Page',async()=>{
    test.beforeEach('Cart Setup',async({home,page})=>{
        await page.goto('/inventory.html');
        await home.atcButtonClick();
        await home.cartButtonClick();

    })
    test('Header',async({cart,page})=>{
        await expect(cart.headerField).toHaveText("Your Cart");
    })
    test('Checkout Button',async({cart,page})=>{
        await expect(cart.checkoutButton).toHaveText("Checkout");

    })
    test('Continue Shopping Button',async({cart,page})=>{
        await expect(cart.continueShoppingButton).toBeVisible();

    })
    test('Checkout Button Click',async({cart,page})=>{
        await cart.checkoutButtonClick();
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    })


})