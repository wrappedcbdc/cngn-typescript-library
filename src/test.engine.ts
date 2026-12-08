import {cNGNManager} from "./services/cngn.manager";
import {SupportedNetworks} from "./utils/types";

// const sdk = new cNGNManager({
//     apiKey: "cngn_live_gMtkVsc8AeHDg1nfg2lRl76o2lfZ6MpudNck38fMowEoBEeTfM2",
//     encryptionKey: "0GwD2Hp/jfGYPV2ZMMn1X4joue/EwMiGApf1WObvmIbCIANvv0wGK8dPTxRna0Y=",
//     privateKey: "-----BEGIN OPENSSH PRIVATE KEY-----\n" +
//         "b3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAAAMwAAAAtzc2gtZW\n" +
//         "QyNTUxOQAAACC28+ZoVegyshPLIdJBBdG6dhkBttus6kaP+xE+R4us1AAAAKCHCb0rhwm9\n" +
//         "KwAAAAtzc2gtZWQyNTUxOQAAACC28+ZoVegyshPLIdJBBdG6dhkBttus6kaP+xE+R4us1A\n" +
//         "AAAEClaIA9rKQa/DW8xbmQjqzjKCCa9kbb6MlikF2xs1yj/bbz5mhV6DKyE8sh0kEF0bp2\n" +
//         "GQG226zqRo/7ET5Hi6zUAAAAF2plcmVtaWFoLmV6dW1haEBjbmduLmNvAQIDBAUG\n" +
//         "-----END OPENSSH PRIVATE KEY-----",
// })

const sdk = new cNGNManager({
    apiKey: "cngn_live_ElJBkF1DAkQHE0vGQ9nasA7Ls239rsBEGWCnASthUpGtd4JoHQj",
    encryptionKey: "daamMBGgfFfg0fK2zAYbMie6axpxEobJNn6cThhU4cnDja3C4o/RHnO87xq2r5Q=",
    privateKey: "-----BEGIN OPENSSH PRIVATE KEY-----\n" +
        "b3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAAAMwAAAAtzc2gtZW\n" +
        "QyNTUxOQAAACC28+ZoVegyshPLIdJBBdG6dhkBttus6kaP+xE+R4us1AAAAKCHCb0rhwm9\n" +
        "KwAAAAtzc2gtZWQyNTUxOQAAACC28+ZoVegyshPLIdJBBdG6dhkBttus6kaP+xE+R4us1A\n" +
        "AAAEClaIA9rKQa/DW8xbmQjqzjKCCa9kbb6MlikF2xs1yj/bbz5mhV6DKyE8sh0kEF0bp2\n" +
        "GQG226zqRo/7ET5Hi6zUAAAAF2plcmVtaWFoLmV6dW1haEBjbmduLmNvAQIDBAUG\n" +
        "-----END OPENSSH PRIVATE KEY-----",
})

const generateTemporaryVirtualAccount = async () => {
    try {
        console.log("processing your api request")
        const response = await sdk.createTemporaryVirtualAccount({
            amount: 1000,
            customer: {
                name: "Jerry Customer",
                email: "ezumahjeremiah@gmail.com"
            },
            accountName: "Jeremiah Kalu",
            narration: "mint cNGN"
        });
        console.log("temp account created successfully:", response);
    }
    catch (error) {
        console.error("Error processing temp transaction:", error);
    }
}

const getBridgeQuote = async (originNetwork: SupportedNetworks, destinationNetwork: SupportedNetworks) => {
    try {
        const quoteResponse = await sdk.getSwapQuote({
            amount: 1000,
            destinationAddress: "0x3d8e27756d784274C3C4CfeBCdFb2C096eE3cD0b",
            originNetworkId: originNetwork.id,
            destinationNetworkId: destinationNetwork.id,
        });
        console.log("Bridge Quote:", quoteResponse);
    }
    catch (e) {
        console.error("Error fetching bridge quote:", e);
    }
}

const initiateSwap = async (originNetwork: SupportedNetworks, destinationNetwork: SupportedNetworks) => {
    try {
        const swapResponse = await sdk.swapAsset({
            destinationNetworkId: destinationNetwork.id,
            destinationAddress: "0x3d8e27756d784274C3C4CfeBCdFb2C096eE3cD0b",
            originNetworkId: originNetwork.id,
            senderAddress: "0x95eb9631a952ddeb3338e1614ad2302041accf9e524db694b9b9c0859c2b2692",
        });
        console.log("Swap Initiated:", swapResponse);
    }
    catch (e) {
        console.error("Error initiating swap:", e);
    }
}

const runner = async () => {
     let supportedNetworks;
    try { supportedNetworks = (await sdk.getSupportedNetworks()).data; }
    catch (e) {
        console.log("Error fetching supported networks:", e);
    }

    const originNetwork = supportedNetworks?.find(network => network.short_name === "SUI");
    const destinationNetwork = supportedNetworks?.find(network => network.short_name === "BASE");

    if (!originNetwork || !destinationNetwork) {
        console.error("Required networks not found.");
        return;
    }

    await getBridgeQuote(originNetwork, destinationNetwork);
    await initiateSwap(originNetwork, destinationNetwork);
}

runner();