class Dashboard{

    constructor(page)
    {
        this.customerclick=page.locator("a[href='customers.php']")

    }

    async clickcust(){
        await this.customerclick.click()
    }

} module.exports ={Dashboard}