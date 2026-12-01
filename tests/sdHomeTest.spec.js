import {test,expect} from '../fixture/testfixture';


test.describe('HOME PAGE', async()=>{
    test.beforeEach('home Setup',async({page})=>{
        await page.goto('/inventory.html')
    })
    test('Header ',async({home,page})=>{
        await expect(home.headerField).toHaveText("Products");
             

    })
    test('Filter Selection',async({home,page})=>{
    await home.filterSelection();        
    })
    test('Add to Cart Text',async({home,page})=>{
        await expect(home.atcButton).toHaveText("Add to cart");
    })
    test('Cart Button',async({home,page})=>{
        await home.cartButtonClick();
        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    })
})