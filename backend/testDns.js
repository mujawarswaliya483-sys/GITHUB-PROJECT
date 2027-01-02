const dns = require("node:dns");
const dnsPromises = require("node:dns").promises;

// Use public DNS servers
dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);

async function testDNS() {
    try {
        const records = await dnsPromises.resolveSrv(
            "_mongodb._tcp.cluster0.bhyevyw.mongodb.net"
        );

        console.log("DNS SUCCESS!");
        console.log(records);

    } catch (error) {
        console.log("DNS FAILED!");
        console.log(error);
    }
}

testDNS();