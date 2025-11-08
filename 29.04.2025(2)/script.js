
// Homework for 29.04.2025
//1.

class Logger {
    log(message:string):void {
        console.log(message);
    }
}

// the first doesn't violate any principles and follows the single responsibility principle.

//2․ The code below violates the Single Responsibility Principle
class User {
    save ():void {
        //save user to DB 
    }
    sendWelcomeEmail():void {
        //send email
    }
}
//the refactored version is presented below
class User {
    save ():void {
        //save user to DB 
    }
}

class Email{
        sendWelcomeEmail(user:User):void {
        //send email
    }
}
// 3. The code below doesn't violate any principles․

class Rectangle {
constructor(public width:number,public height:number){}
area ():number{
    return this.width*this.height;
}
}
//4.The code below violates the Single Responsibility Principle

class AuthService{
login(username: String, password:string){
        //authenticate
    }
generateReport():void{
    //generate  user activity report
}
}

//the refactored version is presented below
class AuthService{
    login(username: String, password:string){
            //authenticate
        }
    }
class Report{
    generateReport():void{
        //generate  user activity report
    }
    }
    
//5. this code doesn't violate any principles and save the SRP, OCP 
interface Shape {
    area():Number;
}
class Circle implements Shape{
    constructor(public radius:number){}
    area():Number{
        return Math.PI*this.radius*this.radius;
    }
    }

//6. This code violate the OCP 
class paymentProcessor{
    process(paymentType:string): void{
        if(paymentType==="paypal"){
            console.log("Processing PayPal payment");
        }
        else if(paymentType==="creditcard"){
            console.log("Processing Creditcard payment")
        }
        }
    }
//the refactoed version is presented below

class paymentProcessor{
    process(paymentType:string): void;
}
class paypal extends paymentProcessor{
    process():void{
        console.log("Processing PayPal payment")
    }
}
class creditcard export paymentProcessor{
    process():void{
        console.log("Processing Creditcard payment")
    }
}

//7. this code doesn't violate any principles and save the SRP and OCP
interface DicountStrategy{
    calculate (price:number):Number;
}
class noDicount implements DicountStrategy{
    calculate(price:number):number{
        return price;
    }
}
//8. this code doesn't violate any principles and save the SRP, OCP, LSP
class Bird{
    fly():void{
        console.log("Flying...");
    }
}
class Sparrow extends Birds{
    fly():void{
        console.log("Sparrow flying...");
    }
}

//9. ????????????????????????????????????????????????????????????????????

class Vehicle {
    startEngine():void {
        console.log("Engine started")
    }
}
class EkectricCar extends Vehicle{
  startEngine():void{
    throw new Error("Battery must be charged first")
  }
}

//10.
class Rectangle{
    area():number{
        return 0;
    }
}
class Square extends Rectangle{
    area():number {
        return 100;
    }
}

//11.
class PaymentService{
    pay(amount:number):boolean{
        return amount>0;
    }
}
class SpecialPaymentsService ectends PaymentService{
    pay(amount:number):boolean{
        if(amount<100){
            throe new Error ("Amount must be at least 100");
        }
        return true;
    }
}

//12.
class Amount{
    withdraw(amount:number):boolean{
        return amount<=100;
    }
}
class PremiumAcount extends Acount{
    withdraw(amount:number):boolean{
        return true;//even for negative amounts
    }
}

//13.

class FileUploader{
    upload(file:File):bollean{
        return file.size<5000;
    }
}
class VideoUploader extends FileUploader{
    upload(file:File):boolean{
        if(file.type!== "videp/mp4"){
            throw new Error ("only MP4 allowed")
        }
        return true
    }
}

//14.
interface Machine{
    print():void;
    scan():void;
    fax():void;
}
class OldPrinterimplenets Machine {
    print():void{
        console.log("...Printing")
    }
    scan():void{
        throw new Error("...Sacn not supported");
    }
    fax():void{
        throw new Error("Fax not supported");
    }
}

//15.
interface MultimediaDevice{
    play():void;
    record():void;
    broadcast():void;
}
class MP3Player implenets MultimediaDevice{
    play():void{
        console.log("Playing music...");
    }
    record():void{
        throw new Error("MP3 Players dont record");
    }
    broadcast()։void{
        throw new error("MP3 players dont broadcast")
    }
}

//16.
interface Database{
    save(data:string):void;
}
class MongoDB implements database{
    save(data:string):void{
        console.log(`Saving to MongoDB: ${data}`);
    }
}
class UserService{
    constructor(private db:Database){}
    createUser(data:string):void{
        this.db.save(data);
    }
}

//17.
class OrderService{
    private logger=new ConsoleLogger();
    placeOrder():void{
        this.logger.log("Order placed!");
    }
}