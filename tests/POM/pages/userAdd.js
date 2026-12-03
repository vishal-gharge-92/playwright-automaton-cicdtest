class AddUser{

    constructor(page)
    {
        this.fname=page.locator("#f_name")
        this.mailid=page.locator("#f_email")
        this.mno=page.locator("#f_phone")
        this.comname=page.locator("#f_company")
        this.crlimit=page.locator("#f_credit")
        this.ncity=page.locator("input[placeholder='Pune']")
        this.contry=page.locator("input[placeholder='India']")
        this.status=page.locator("select[name='status']")
        this.addrs=page.locator("input[placeholder='Street address']")
        this.note=page.locator("textarea[placeholder='Optional internal notes…']")
        this.addbtn=page.locator("button[type='submit']")
        this.cancel=page.locator("form[id='customerForm'] a[class='btn-secondary']")
    }

    async setfname(name){
        await this.fname.fill(name);
    }

    async setemail(id){
        await this.mailid.fill(id);
    }

    async setNumber(mno){
        this.mno.fill(mno);
    }

    async setcompany(company){
        this.comname.fill(company);
    }

    async setCridit(cridit)
    { this.crlimit.fill(cridit)}
    async setcity(cityname)
    {this.ncity.fill(cityname)}
    async setContry(contry)
    {this.contry.fill(contry)}

    async selectStatus(status) {
         this.status.selectOption({status });
    }
    async setAddress(address)
    {this.addrs.fill(address)}
    async setNotes(notes){
        this.note.fill(notes);
    }
    async setAddBtn(){
        this.addbtn.click()
    }
} module.exports= {AddUser}