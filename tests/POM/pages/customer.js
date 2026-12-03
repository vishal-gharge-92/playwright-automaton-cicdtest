class Customer
{

    constructor(page)
    {
        this.addcust =page.locator(".btn-topbar.btn-add")
    }

    async custaddclick()
    {
        await this.addcust.click()
    }


} module.exports= {Customer}