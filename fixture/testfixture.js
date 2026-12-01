import{test as base,expect} from '@playwright/test';
import {sdLoginPage} from '../pages/sdLoginPage';
import {sdHomePage} from '../pages/sdHomePage';
import {sdCheckoutPage} from '../pages/sdCheckoutPage';
import {sdCartPage} from '../pages/sdCartPage';


export const test=base.extend({
    login:async({page},use)=>{
        await use(new sdLoginPage(page));
    },
    home:async({page},use)=>{
        const home=new sdHomePage(page);
        await use(home);
    },
    checkout:async({page},use)=>{
        await use(new sdCheckoutPage(page));

    },
    cart:async({page},use)=>{
        await use(new sdCartPage(page));
    }  

});
export {expect};