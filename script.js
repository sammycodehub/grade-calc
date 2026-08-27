// Get the input fields

const studentName = document.getElementById("studentName");

const score1 = document.getElementById("score1");

const score2 = document.getElementById("score2");

const score3 = document.getElementById("score3");


// Get the buttons

const calculateBtn = document.getElementById("calculateBtn");

const resetBtn = document.getElementById("resetBtn");


// Get the result elements

const result = document.getElementById("result");

const resultName = document.getElementById("resultName");

const resultTotal = document.getElementById("resultTotal");

const resultAverage = document.getElementById("resultAverage");

const resultStatus = document.getElementById("resultStatus");


// Get error message

const errorMessage = document.getElementById("errorMessage");


// PASS MARK

const passMark = 70;


// Calculate button

calculateBtn.addEventListener("click", function() {

    // Get student's name

    const name = studentName.value.trim();


    // Convert scores from text to numbers

    const subject1 = Number(score1.value);

    const subject2 = Number(score2.value);

    const subject3 = Number(score3.value);


    // Check if name is empty

    if (name === "") {

        errorMessage.textContent = "Please enter the student's name.";

        result.style.display = "none";

        return;
    }


    // Check if scores are empty

    if (
        score1.value === "" ||
        score2.value === "" ||
        score3.value === ""
    ) {

        errorMessage.textContent = "Please enter all three scores.";

        result.style.display = "none";

        return;
    }


    // Check if scores are between 0 and 100

    if (
        subject1 < 0 || subject1 > 100 ||
        subject2 < 0 || subject2 > 100 ||
        subject3 < 0 || subject3 > 100
    ) {

        errorMessage.textContent =
            "Scores must be between 0 and 100.";

        result.style.display = "none";

        return;
    }


    // Calculate total

    const total = subject1 + subject2 + subject3;


    // Calculate average

    const average = total / 3;


    // Check pass or fail

    let status;

    if (average >= passMark) {

        status = "PASS";

    } else {

        status = "FAIL";
    }


    // Display the results

    resultName.textContent = name;

    resultTotal.textContent = total;

    resultAverage.textContent = average.toFixed(2) + "%";

    resultStatus.textContent = status;


    // Remove previous status classes

    resultStatus.classList.remove("pass");

    resultStatus.classList.remove("fail");


    // Add appropriate status class

    if (status === "PASS") {

        resultStatus.classList.add("pass");

    } else {

        resultStatus.classList.add("fail");
    }


    // Show result

    result.style.display = "block";


    // Clear error message

    errorMessage.textContent = "";

});


// Reset button

resetBtn.addEventListener("click", function() {

    // Clear inputs

    studentName.value = "";

    score1.value = "";

    score2.value = "";

    score3.value = "";


    // Hide result

    result.style.display = "none";


    // Clear error message

    errorMessage.textContent = "";

});