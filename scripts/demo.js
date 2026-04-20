const hre = require("hardhat");

async function main() {
  const contractAddress = process.env.CONTRACT_ADDRESS;
  const recipient = process.env.RECIPIENT || "0xf16095EEFBA8B88fe92180c1aca76B17ea68B101";

  if (!contractAddress) {
    throw new Error("Set CONTRACT_ADDRESS in your environment before running this script.");
  }

  const [owner] = await hre.ethers.getSigners();
  const game = await hre.ethers.getContractAt("AwesomeGame", contractAddress, owner);

  const txMintGold = await game.mint(owner.address, 0, 1000);
  await txMintGold.wait();

  const txMintSilver = await game.mint(owner.address, 1, 10);
  await txMintSilver.wait();

  const txMintSword = await game.mint(owner.address, 2, 1);
  await txMintSword.wait();

  const txMintBatch = await game.mintBatch(owner.address, [0, 2, 3], [500, 1, 1]);
  await txMintBatch.wait();

  const txTransferSingle = await game.safeTransferFrom(owner.address, recipient, 0, 100, "0x");
  await txTransferSingle.wait();

  const txTransferBatch = await game.safeBatchTransferFrom(owner.address, recipient, [0, 2], [50, 1], "0x");
  await txTransferBatch.wait();

  const txAwardPrize = await game.awardPrize(recipient);
  await txAwardPrize.wait();

  console.log("Mint and transfer demo completed.");
  console.log("Owner:", owner.address);
  console.log("Recipient:", recipient);
  console.log("Contract:", contractAddress);
  console.log("mint GOLD tx:", txMintGold.hash);
  console.log("mint SILVER tx:", txMintSilver.hash);
  console.log("mint SWORD tx:", txMintSword.hash);
  console.log("mintBatch tx:", txMintBatch.hash);
  console.log("safeTransferFrom tx:", txTransferSingle.hash);
  console.log("safeBatchTransferFrom tx:", txTransferBatch.hash);
  console.log("awardPrize tx:", txAwardPrize.hash);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
