abstract class Job{
    type: string;
    constructor(type: string){
        this.type = type;
    }
    printType(): string{
        return this.type;
    }

    abstract calculateSalary(): number;
}

class PartimeJob extends Job{
    workingHour: number;
    constructor(type: string, workingHour: number){
        super(type);
        this.workingHour = workingHour;
    }
    calculateSalary(): number {
        return 30000 * this.workingHour;
        
    }
}

class FulltimeJob extends Job{
    calculateSalary(): number {
        return 10000000;
    }
}

let salaryPartimeJob = new PartimeJob("Partime", 4);
console.log(`Loại công việc ${salaryPartimeJob.printType()}`);
console.log(`Lương: ${salaryPartimeJob.calculateSalary()}`);


let salaryFulltimeJob = new FulltimeJob("Fulltime");
console.log(`Loại công việc ${salaryFulltimeJob.printType()}`);
console.log(`Lương: ${salaryFulltimeJob.calculateSalary()}`);