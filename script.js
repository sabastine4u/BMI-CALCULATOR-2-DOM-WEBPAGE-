//2 dclare and initialize variables
const onlyName = document.getElementById("name");
const onlyWeight = document.getElementById("weight");
const onlyHeight = document.getElementById("heightM");
const trigger = document.getElementById("btn");
const summaryText = document.getElementById("summaryText");

trigger.addEventListener("click", () => {

    const name = onlyName.value;
    const weight = Number(onlyWeight.value);
    const heightM = Number(onlyHeight.value);

    // 3 calculate bmi / 
    const heightSquared = heightM * heightM;
    const bmi = weight / heightSquared;

    //  4 Use the standard BMI categories to determine the person's status.

    let isUnderweight = bmi < 18.5;
    let isNormalWeight = bmi >= 18.5 && bmi < 25;
    let isOverweight = bmi >= 25;

    // 5 Use the standard BMI categories to determine the person's status.
    let isHighRisk = isOverweight || weight > 90;

    //  for the P tag
    const summary =
        "Name :" + name + 
        " BMI: " + bmi.toFixed(2) + 
        " underweight: " + isUnderweight +
        " Normal Weight: " + isNormalWeight + " Overweight: " + isOverweight +
        " High Risk Alert: " + isHighRisk;

    summaryText.textContent = summary;
    console.log(summary);


});