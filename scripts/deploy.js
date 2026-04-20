const hre = require("hardhat");

async function main() {
  const factory = await hre.ethers.getContractFactory("AwesomeGame");
  const [owner] = await hre.ethers.getSigners();
  const contract = await factory.deploy();
  await contract.waitForDeployment();

  const deploymentTx = contract.deploymentTransaction();
  const contractAddress = await contract.getAddress();

  console.log("Contract deployed to:", contractAddress);
  console.log("Deployment transaction hash:", deploymentTx ? deploymentTx.hash : "unknown");
  console.log("Contract deployed by:", owner.address);
  console.log("Initial tokens were minted in the constructor.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
