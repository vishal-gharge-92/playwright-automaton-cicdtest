class Login
{

constructor(page)
{
    this.txtuname= page.locator("input[placeholder='admin@example.com']")
    this.txtpwd= page.locator("#pwField")
    this.btnlogin= page.locator("button[type='submit']")

}

async setUsername(username)
{
    await this.txtuname.fill(username)
}

async setPassword(password)
{

    await this.txtpwd.fill(password)
}

async submit()
{
    await this.btnlogin.click()
}


}

module.exports = {Login}