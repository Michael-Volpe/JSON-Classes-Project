async function loadSchedule() {
    const day = document.getElementById("cycleInput").value.toUpperCase();
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "";

    if (!day.match(/^[A-G]$/)) {
        resultDiv.innerHTML = "<p>Please enter a valid cycle day (A-G).</p>";
        return;
    }

    try {
        const response = await fetch("schedule.json");
        const schedule = await response.json();

        const todayClasses = schedule[day];

        if (!todayClasses || todayClasses.length === 0) {
            resultDiv.innerHTML = "<p>No schedule found for this day.</p>";
            return;
        }

        todayClasses.forEach(period => {
            const div = document.createElement("div");
            div.className = "class-card";

            div.innerHTML = `
                <h3>Block ${period.block}</h3>
                <p><strong>${period.class}</strong></p>
                <p>${period.teacher}</p>
                <p>Room: ${period.room}</p>
            `;

            resultDiv.appendChild(div);
        });

    } catch (error) {
        resultDiv.innerHTML = "<p>Error loading schedule.</p>";
        console.error(error);
    }
}