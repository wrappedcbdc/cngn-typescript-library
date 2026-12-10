import {cNGNManager} from "../src/services/cngn.manager";

const runner = async () => {

    const manager = new cNGNManager({
        apiKey: "cngn_live_ElJBkF1DAkQHE0vGQ9nasA7Ls239rsBEGWCnASthUpGtd4JoHQj",
        encryptionKey: "daamMBGgfFfg0fK2zAYbMie6axpxEobJNn6cThhU4cnDja3C4o/RHnO87xq2r5Q=",
        privateKey: "-----BEGIN OPENSSH PRIVATE KEY-----\n" +
            "                         b3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAAAMwAAAAtzc2gtZW\n" +
            "                         QyNTUxOQAAACC28+ZoVegyshPLIdJBBdG6dhkBttus6kaP+xE+R4us1AAAAKCHCb0rhwm9\n" +
            "                         KwAAAAtzc2gtZWQyNTUxOQAAACC28+ZoVegyshPLIdJBBdG6dhkBttus6kaP+xE+R4us1A\n" +
            "                         AAAEClaIA9rKQa/DW8xbmQjqzjKCCa9kbb6MlikF2xs1yj/bbz5mhV6DKyE8sh0kEF0bp2\n" +
            "                         GQG226zqRo/7ET5Hi6zUAAAAF2plcmVtaWFoLmV6dW1haEBjbmduLmNvAQIDBAUG\n" +
            "                         -----END OPENSSH PRIVATE KEY-----",
    });

    // try {
    //     const networks = await manager.getSupportedNetworks(true);
    //     console.log("networks", networks);
    // }
    // catch (error) {
    //     console.error(error);
    // }

    const triggerBridge = async () => {
        const CELO="5bb7c5b2-65bd-46b4-9b6b-db2d6145a606";
        const BASE="30c4751b-464a-498d-a2b7-af234efb6929";

        try {
            const brige = await manager.swapAsset({
                destinationNetworkId: CELO,
                destinationAddress: "0xDde792232653cB3021D48a76a7B3E24D9E41950b",
                originNetworkId: BASE,
            })
            console.log("bridge processed: ", brige);
        }
        catch (error) {
            console.error(error);
        }
    }

    triggerBridge();


}

runner();