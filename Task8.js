let students = [
    { name: "Anna", marks: 82 },
    { name: "Rahul", marks: 76 },
    { name: "John", marks: 42 },
    { name: "Sneha", marks: 91 }
];

// Add a new student
students.push({ name: "Kevin", marks: 95 });

// Find highest scorer
let highest = students[0];

for (let i = 1; i < students.length; i++) {

    if (students[i].marks > highest.marks) {
        highest = students[i];
    }

}

document.getElementById("output").innerHTML =
    "New student added successfully.<br><br>" +
    "Highest Scorer: <b>" + highest.name + "</b><br>" +
    "Marks: " + highest.marks;