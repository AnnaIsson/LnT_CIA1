const getResult = (name, marks) => {

    return marks >= 50
        ? name + " has Passed."
        : name + " has Failed.";

};

document.getElementById("result").innerHTML =
    getResult("Rahul", 45);