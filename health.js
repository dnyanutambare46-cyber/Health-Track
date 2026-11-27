
const form = document.getElementById("healthForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get user details
    const age = Number(document.getElementById("age").value);
    const height = Number(document.getElementById("height").value);
    const weight = Number(document.getElementById("weight").value);
    const steps = Number(document.getElementById("steps").value);
    const water = Number(document.getElementById("water").value);
    const sleep = Number(document.getElementById("sleep").value);
    const exercise = Number(document.getElementById("exercise").value);

    // Get personal goals
    const stepGoal = Number(document.getElementById("stepGoal").value);
    const waterGoal = Number(document.getElementById("waterGoal").value);
    const sleepGoal = Number(document.getElementById("sleepGoal").value);

    // Validate values
    if (
        age <= 0 || height <= 0 || weight <= 0 ||
        steps < 0 || water < 0 || sleep < 0 ||
        exercise < 0 || stepGoal <= 0 ||
        waterGoal <= 0 || sleepGoal <= 0
    ) {
        alert("Please enter valid health details and goals.");
        return;
    }

    // Calculate BMI
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    document.getElementById("bmiResult").textContent =
        bmi.toFixed(1);

    let bmiStatus;

    if (age < 20) {
        bmiStatus = "Age-specific BMI assessment required";
    } else if (bmi < 18.5) {
        bmiStatus = "Below adult reference range";
    } else if (bmi < 25) {
        bmiStatus = "Within adult reference range";
    } else if (bmi < 30) {
        bmiStatus = "Above adult reference range";
    } else {
        bmiStatus = "High adult BMI range";
    }

    document.getElementById("bmiStatus").textContent = bmiStatus;

    // Display health details
    document.getElementById("stepsResult").textContent =
        steps.toLocaleString();

    document.getElementById("stepsStatus").textContent =
        steps >= stepGoal ? "Personal goal achieved!" : "Below your goal";

    document.getElementById("waterResult").textContent =
        water + " L";

    document.getElementById("waterStatus").textContent =
        water >= waterGoal ? "Personal goal achieved!" : "Below your goal";

    document.getElementById("sleepResult").textContent =
        sleep + " Hours";

    document.getElementById("sleepStatus").textContent =
        sleep >= sleepGoal ? "Personal goal achieved!" : "Below your goal";

    document.getElementById("exerciseResult").textContent =
        exercise + " Minutes";

    document.getElementById("exerciseStatus").textContent =
        exercise >= 30 ? "30-minute activity target reached" :
        "Below 30-minute activity target";

    // Calculate progress
    const progressList = document.getElementById("progressList");

    function createProgress(name, value, goal, unit) {
        const percentage = Math.min((value / goal) * 100, 100);

        return `
            <div class="progress-item">
                <strong>${name}</strong>
                <p>${value} ${unit} / ${goal} ${unit}
                   (${percentage.toFixed(0)}%)</p>
                <div class="progress-bar">
                    <div class="progress-fill"
                         style="width:${percentage}%"></div>
                </div>
            </div>
        `;
    }

    progressList.innerHTML =
        createProgress("Daily Steps", steps, stepGoal, "steps") +
        createProgress("Water Intake", water, waterGoal, "L") +
        createProgress("Sleep", sleep, sleepGoal, "hours") +
        createProgress("Exercise", exercise, 30, "minutes");

    // Save details in browser
    const healthData = {
        age, height, weight, steps, water, sleep, exercise,
        stepGoal, waterGoal, sleepGoal,
        date: new Date().toLocaleDateString()
    };

    localStorage.setItem(
        "healthData",
        JSON.stringify(healthData)
    );

    // Show results
    const results = document.getElementById("results");
    results.hidden = false;

    results.scrollIntoView({ behavior: "smooth" });
});
