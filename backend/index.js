const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const dns = require("node:dns");

dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);
const mongoose = require("mongoose");
const http = require("http");
const { Server } = require("socket.io");

const yargs = require("yargs");
const { hideBin } = require("yargs/helpers");

const { initRepo } = require("./controllers/init");
const { addRepo } = require("./controllers/add");
const { commitRepo } = require("./controllers/commit");
const { pullRepo } = require("./controllers/pull");
const { pushRepo } = require("./controllers/push");
const { revertRepo } = require("./controllers/revert");

dotenv.config();

// Yargs CLI commands
yargs(hideBin(process.argv))
    .command("start", "Start a new server", {}, startServer)

    .command("init", "Initialize a new repository", {}, initRepo)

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

    .command(
        "commit <message>",
        "Commit the staged file",
        (yargs) => {
            yargs.positional("message", {
                describe: "Commit message",
                type: "string",
            });
        },
        (argv) => {
            commitRepo(argv.message);
        }
    )

    .command("push", "Push commits", {}, pushRepo)
    .command("pull", "Pull commits", {}, pullRepo)

    .command(
        "revert <commitID>",
        "Revert the commit",
        (yargs) => {
            yargs.positional("commitID", {
                describe: "Commit ID to revert to",
                type: "string",
            });
        },
        (argv) => {
            revertRepo(argv.commitID);
        }
    )

    .demandCommand(1, "You need at least one command")
    .help()
    .argv;


// Start server
async function startServer() {

    const app = express();
    const port = process.env.PORT || 3000;

    app.use(express.json());
    app.use(cors({ origin: "*" }));

    // MongoDB connection
    const mongoURI = process.env.MONGODB_URI;

    try {
        await mongoose.connect(mongoURI);
        console.log("Connected to MongoDB!");
    } catch (err) {
        console.log("Error connecting to MongoDB:", err);
        return;
    }

    // HTTP route
    app.get("/", (req, res) => {
        res.send("Welcome to the GitHub API");
    });

    // Create HTTP server
    const httpServer = http.createServer(app);

    // Initialize Socket.IO
    const io = new Server(httpServer, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"],
        },
    });

    // Socket.IO connection
    io.on("connection", (socket) => {

        console.log("Client connected:", socket.id);

        socket.on("joinRoom", (userID) => {

            console.log("User joined:", userID);

            socket.join(String(userID));

        });

        socket.on("disconnect", () => {
            console.log("Client disconnected:", socket.id);
        });

    });

    // MongoDB CRUD operations
    mongoose.connection.once("open", async () => {
        console.log("CRUD operations called");

        // CRUD operations here
    });

    // Start HTTP server
    httpServer.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}
