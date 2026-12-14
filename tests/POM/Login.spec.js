import{test,expect} from "@playwright/test"
import{Login} from "./pages/login"
import { Dashboard } from "./pages/dashbord"
import{Customer} from "./pages/customer"
import { AddUser } from "./pages/userAdd"

test('login test',async({page})=>{

    await page.goto("https://amolujagare.com/stockmaster/")

    const log= new Login(page)

   await log.setUsername("amolujagare@gmail.com")
    await log.setPassword("admin123")
   await log.submit()

   const clickcustomer= new Dashboard(page)
   await clickcustomer.clickcust()

   const custlink =new Customer(page)
   await custlink.custaddclick()

   const adduser= new AddUser(page)

   await adduser.setfname("amit kumar")
   await adduser.setemail("amit1kumar@gmail.com")
   await adduser.setNumber("9857284750")
   await adduser.setcompany("ibm")
   await adduser.setAddress("pune")
   await adduser.setContry("india")
   await adduser.selectStatus("active")
   await adduser.setCridit("2.1")
   await adduser.setNotes("ok add")
   await adduser.setAddBtn();



})