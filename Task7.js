let students = [
    { name: "Anna", marks: 82 },
    { name: "Rahul", marks: 76 },
    { name: "John", marks: 42 },
    { name: "Sneha", marks: 91 },
    { name: "Kevin", marks: 65 }
];

let output = "";

for (let student of students) {

    if (student.marks < 50) {
        continue;
    }

    output += student.name + " scored " + student.marks + "<br>";
}

document.getElementById("result").innerHTML = output;