const yargs = require('yargs');
// helps to read the arguments -
const {hideBin} = require("yargs/helpers");

const {initRepo} = require('./controllers/init');
const {addRepo} = require('./controllers/add');
const {commitRepo} = require('./controllers/commit');
const {pullRepo} = require('./controllers/pull');
const {pushRepo} = require('./controllers/push');
const {revertRepo} = require('./controllers/revert');

// using yargs -
yargs(hideBin(process.argv))
.command('init',"Initialize a new repository",{}, initRepo)
.command(
    "add <file>",
    "Add a file to the repository",
    (yargs) => {
      yargs.positional("file", {
        describe: "File to add to the staging area",
        type: "string",
      });
    },
    (argv) => {
      addRepo(argv.file);
    }
  )
.command('commit <message>',"commit the staged file",
        (yargs) =>{
                yargs.positional("message",{
                        describe:"commit",
                        type:"string",
                });
        },
        (argv)=>{
                commitRepo(argv.message);
        }
)
.command('push',"push commits",{}, pushRepo) 
.command('pull',"pull commits",{}, pullRepo)  
.command('revert <commitID>',"revert the commit",
        (yargs)=>{
                yargs.positional("commitID",{
                        describe:"commit id to revert to",
                        type:"string",
                });
        },
        (argv)=>{
                revertRepo(argv.commitID);
        }
        )
        .demandCommand(1,"You need at least one command").help().argv;

