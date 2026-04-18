console.log(process.argv);
console.log(process.argv[3]);

//process.env
console.log(process.env.LOGNAME);

//pid
console.log(process.pid);

//process.cwd()
console.log(process.cwd());

//title
console.log(process.title);

//memoryUsage
console.log(process.memoryUsage());

//update 
console.log(process.uptime());

process.on('exit', (code) => {
    console.log(`Exiting with code: ${code}`);
});
// exit
process.exit(0);

console.log("This will not be printed");