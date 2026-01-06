 function Employee(name, position, salary) {
    this.name = name;
    this.position = position;
    this.salary = salary;
    this.increaseSalary = function(amount) {
        this.salary += amount;
    };
}

let employees = [
    new Employee("Alice", "Developer", 50000),
    new Employee("Bob", "Designer", 45000)
];

function addEmployee() {
    let name = document.getElementById("empName").value;
    let position = document.getElementById("empPosition").value;
    let salary = Number(document.getElementById("empSalary").value);
    if (name !== "" && position !== "" && salary > 0) {
        employees.push(new Employee(name, position, salary));
        document.getElementById("empName").value = "";
        document.getElementById("empPosition").value = "";
        document.getElementById("empSalary").value = "";
        showEmployees();
    }
}

function showEmployees() {
    let table = document.getElementById("employeeTable");
    table.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Position</th>
            <th>Salary</th>
            <th>Actions</th>
        </tr>
    `;
    for (let i = 0; i < employees.length; i++) {
        let row = table.insertRow();
        row.insertCell(0).textContent = employees[i].name;
        row.insertCell(1).textContent = employees[i].position;
        row.insertCell(2).textContent = employees[i].salary;
        let btn = document.createElement("button");
        btn.textContent = "Increase Salary";
        btn.onclick = (function(index) {
            return function() {
                let amount = Number(prompt("Enter amount to increase salary:"));
                if (!isNaN(amount)) {
                    employees[index].increaseSalary(amount);
                    showEmployees();
                }
            }
        })(i);
        row.insertCell(3).appendChild(btn);
    }
}

showEmployees();
