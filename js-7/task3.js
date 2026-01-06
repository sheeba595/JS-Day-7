function Student(name, rollNumber, marks) {
    this.name = name;
    this.rollNumber = rollNumber;
    this.marks = marks;
}

Student.prototype.getGrade = function() {
    if (this.marks >= 90) return "A";
    if (this.marks >= 75) return "B";
    if (this.marks >= 50) return "C";
    return "F";
};

let students = [
    new Student("Alice", 1, 85),
    new Student("Bob", 2, 72),
    new Student("Charlie", 3, 48)
];

function addStudent() {
    let name = document.getElementById("studentName").value;
    let roll = Number(document.getElementById("rollNumber").value);
    let marks = Number(document.getElementById("marks").value);
    if (name !== "" && roll > 0 && marks >= 0) {
        students.push(new Student(name, roll, marks));
        document.getElementById("studentName").value = "";
        document.getElementById("rollNumber").value = "";
        document.getElementById("marks").value = "";
        showStudents();
    }
}

function showStudents() {
    let table = document.getElementById("studentTable");
    table.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Roll Number</th>
            <th>Marks</th>
            <th>Grade</th>
        </tr>
    `;
    for (let i = 0; i < students.length; i++) {
        let row = table.insertRow();
        row.insertCell(0).textContent = students[i].name;
        row.insertCell(1).textContent = students[i].rollNumber;
        row.insertCell(2).textContent = students[i].marks;
        row.insertCell(3).textContent = students[i].getGrade();
    }
}

showStudents();
