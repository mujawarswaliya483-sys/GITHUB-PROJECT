const yargs = require('yargs');
// helps to read the arguments -
const {hideBin} = require("yargs/helpers");

const {initRepo} = require('./controllers/init');

// using yargs -
yargs(hideBin(process.argv)).command(
        'init',
        "Initialize a new repository",
        {},
        initRepo
        )
        

        .demandCommand(1,"You need at least one command").help().argv;

