function getResult(name, marks) {

    if (marks >= 50) {
        return name + " has Passed.";
    } else {
        return name + " has Failed.";
    }

}

document.getElementById("status").innerHTML =
    getResult("Anna", 89);