//To get the error timestamps from the logs
function errorTimeStamp() {
    let timeStamp;
    let errTimeStamp = []
    const errLogs = "ERROR: 404 [Time: 12:00] | INFO: Login Success [Time: 12:01] | ERROR: 500 [Time: 12:05]"
    let loggerLine = errLogs.split("|");
    for (let index = 0; index < loggerLine.length; index++) {
        if (loggerLine[index].includes("ERROR")) {
            timeStamp = loggerLine[index].split(" [");
            errTimeStamp.push(timeStamp[1]);
        }
    }
    console.log(errTimeStamp)
}
errorTimeStamp();