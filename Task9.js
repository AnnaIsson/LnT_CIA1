let students = [
    { name: "Anna", marks: 82 },
    { name: "Rahul", marks: 76 },
    { name: "John", marks: 42 },
    { name: "Sneha", marks: 91 }
];

// Remove last student
students.pop();

// Sort by marks
students.sort(function (a, b) {
    return a.marks - b.marks;
});

let output = "<h3>Students Sorted by Marks</h3>";

for (let student of students) {
    output += student.name + " - " + student.marks + "<br>";
}

document.getElementById("result").innerHTML = output;