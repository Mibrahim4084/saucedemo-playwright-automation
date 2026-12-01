export class sdCheckoutPage{
    
     /** @param {import('@playwright/test').Page} page */
     constructor(page){
        this.page=page;
        this.headerField=page.getByText('Checkout: Your Information');
        this.firstNameField=page.locator('#first-name');
        this.lastNameField=page.getByPlaceholder('Last Name');
        this.postalCodeField=page.locator('#postal-code');
        this.continueButton=page.getByRole('button',{name:'continue'});
     }
     async continueButtonClick(){
        await this.continueButton.click();
     }
     async setFormFields(firstName,lastName,postalCode){
        await this.firstNameField.fill(firstName);
        await this.lastNameField.fill(lastName);
        await this.postalCodeField.fill(postalCode);
     }

}