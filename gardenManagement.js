const temperature = 90;
const timeOfDay = "morning";
let soilMoisture = 30;

if(temperature > 80){
    console.log("Watering on");
}
else{
    console.log("Watering off");
}
if(timeOfDay == "evening"){
    console.log("lights on");
}
else{
    console.log("Lights off");
}

while(soilMoisture<=40){

    if(soilMoisture==40){
        console.log(40);
    }
    
    soilMoisture = soilMoisture +5; 
    
}