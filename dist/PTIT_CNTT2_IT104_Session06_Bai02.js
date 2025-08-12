"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Job {
    type;
    constructor(type) {
        this.type = type;
    }
    printType() {
        return this.type;
    }
}
class PartimeJob extends Job {
    workingHour;
    constructor(type, workingHour) {
        super(type);
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return 30000 * this.workingHour;
    }
}
class FulltimeJob extends Job {
    calculateSalary() {
        return 10000000;
    }
}
let salaryPartimeJob = new PartimeJob("Partime", 4);
console.log(`Loại công việc ${salaryPartimeJob.printType()}`);
console.log(`Lương: ${salaryPartimeJob.calculateSalary()}`);
let salaryFulltimeJob = new FulltimeJob("Fulltime");
console.log(`Loại công việc ${salaryFulltimeJob.printType()}`);
console.log(`Lương: ${salaryFulltimeJob.calculateSalary()}`);
