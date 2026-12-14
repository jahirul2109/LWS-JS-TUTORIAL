class Candidate {
    constructor(Fname, duty) {
        this.Fname = Fname;
        this.duty = duty;
    }
    play () {
        console.log(`${this.Fname} work start at ${this.duty}`);
        
    }
}
const salesManName = new Candidate ("Jairul", 9);
const salesManName1 = new Candidate ("Yasin", 10 );
salesManName1.play();
salesManName.play();

class coustomers {
    constructor(name, totalIteam, totalBill) {
        this.name = name;
        this.iteam = totalIteam;
        this.discount = totalBill * 5 / 100;
        this.bill = totalBill
        this.finalBill = totalBill - this.discount 
    }
    customersInfo() {
        console.log(`Mr/Mrs ${this.name} your total iteams ${this.iteam} and bill ${this.bill} you got discount ${this.discount} sub total bill ${this.finalBill}`)
    }
}

const allCoustomers = {
    fristCoustomers : new coustomers ("jahirul" , 10 , 1000)
}

allCoustomers.fristCoustomers.customersInfo()
