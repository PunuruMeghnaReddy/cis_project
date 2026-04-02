function checkUpdate() {
    let name = document.getElementById("systemName").value;
    let current = parseFloat(document.getElementById("currentVersion").value);
    let latest = parseFloat(document.getElementById("latestVersion").value);

    let result = document.getElementById("result");

    if (current < latest) {
        let risk = latest - current;

        let level = "";
        let className = "";

        if (risk >= 2) {
            level = "HIGH RISK";
            className = "high";
        } else if (risk >= 1) {
            level = "MEDIUM RISK";
            className = "medium";
        } else {
            level = "LOW RISK";
            className = "low";
        }

        result.innerHTML = `<span class="${className}">
            ${name} is OUTDATED ❌ <br> Risk Level: ${level}
        </span>`;
    } else {
        result.innerHTML = `<span class="low">
            ${name} is UP TO DATE ✅
        </span>`;
    }
}