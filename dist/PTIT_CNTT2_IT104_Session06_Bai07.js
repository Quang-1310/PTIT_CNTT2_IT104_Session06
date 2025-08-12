"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    name; // type anotation
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getID() {
        return this.id;
    }
}
class Classroom {
    students = [];
    classRoom = [];
    showStudent() {
        this.classRoom.forEach((student) => {
            console.log(`ID: ${student.getID()} - Name: ${student.name}`);
        });
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudent(id) {
        let filter = this.students.filter(student => student.getID() === id);
        filter.forEach((student) => {
            console.log(`ID: ${student.getID()} - Name: ${student.name}`);
        });
    }
    addStudentInClass() {
        let firstStudent = this.students[0];
        if (firstStudent) {
            this.classRoom.push(firstStudent);
        }
        this.students.splice(0, 1);
    }
    removeStudent(id) {
        let findID = this.classRoom.findIndex(student => student.getID() === id);
        if (findID !== -1) {
            let deleteStudent = this.classRoom[findID];
            this.classRoom.splice(findID, 1);
            if (deleteStudent) {
                this.students.push(deleteStudent);
            }
        }
    }
    editStudent(id, name) {
        let findID = this.classRoom.find(student => student.getID() === id);
        if (findID) {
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
classB.editStudent(4, "Hưng");
classA.showStudent();
classB.showStudent();
