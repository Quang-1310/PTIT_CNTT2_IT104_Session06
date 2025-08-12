class Student{
    private id: number;
    name: string; // type anotation
    constructor(id: number, name: string){
        this.id = id;
        this.name = name;
    }

    getID(): number{
        return this.id;
    }
}

class Classroom{
    students: Student[] = [];
    classRoom: Student[] = [];
    showStudent(): void{
        this.classRoom.forEach((student) => {
            console.log(`ID: ${student.getID()} - Name: ${student.name}`);
            
        })
    }

    addStudent(student: Student){
        this.students.push(student);
    }

    filterStudent(id: number){
        let filter = this.students.filter(student => student.getID() === id); 
        filter.forEach((student) => {
            console.log(`ID: ${student.getID()} - Name: ${student.name}`);
            
        });
    }

    addStudentInClass(): void{
        let firstStudent = this.students[0];
        if (firstStudent) {
            this.classRoom.push(firstStudent);
        }
        this.students.splice(0,1);
    }

    removeStudent(id: number){
        let findID = this.classRoom.findIndex(student => student.getID() === id);
        if(findID !== -1){
            let deleteStudent = this.classRoom[findID];
            this.classRoom.splice(findID,1);
            if(deleteStudent){
                this.students.push(deleteStudent);
            }
        }
    }

    editStudent(id: number, name: string){
        let findID = this.classRoom.find(student => student.getID() === id);
        if(findID){
            findID.name = name;
        }
    }

}

let s1 = new Student(1, "Quang");
let s2 = new Student(2, "Nam");
let s3 = new Student(3, "Linh");
let s4 = new Student(4, "Hoa");
let s5 = new Student(5, "Huy");
let s6 = new Student(6, "Minh");


let classA = new Classroom();
let classB = new Classroom();

classA.addStudent(s1);
classA.addStudent(s2);
classA.addStudent(s3);
classA.addStudentInClass();

classB.addStudent(s4);
classB.addStudent(s5);
classB.addStudent(s6);
classB.addStudentInClass();


console.log("Danh sách lớp A:");
classA.showStudent();

console.log("\nDanh sách lớp B:");
classB.showStudent();

classA.removeStudent(1);
classB.editStudent(4,"Hưng");

classA.showStudent();
classB.showStudent();



