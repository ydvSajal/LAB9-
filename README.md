# Lab 9 - ERC-1155 AwesomeGame

This project demonstrates a single ERC-1155 contract for multiple token types in a Web3 RPG.

## Tokens
- `GOLD` and `SILVER` are fungible currencies.
- `SWORD` and `SHIELD` are game assets.
- `CROWN` is a rare NFT-style asset.
- `PRIZE` is the winner reward NFT.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` in the project root from `.env.example`.
3. Compile the contract:
   ```bash
   npm run compile
   ```
4. Deploy locally:
   ```bash
   npm run deploy -- --network hardhat
   ```
5. Deploy to Sepolia:
   ```bash
   npm run deploy:sepolia
   ```
   The deploy script prints both the contract address and the deployment transaction hash.
6. Run the assignment demo against a deployed contract:
   ```bash
   CONTRACT_ADDRESS=0xYourDeployedAddress npm run demo
   ```
   For a local Hardhat node, run:
   ```bash
   CONTRACT_ADDRESS=0xYourDeployedAddress npm run demo:localhost
   ```

## Contract actions
Minting:
```javascript
await contract.mint(playerAddress, 0, 1000); // GOLD
await contract.mint(playerAddress, 1, 10); // SILVER
await contract.mint(playerAddress, 2, 1); // SWORD
await contract.mintBatch(playerAddress, [0, 2, 5], [1000, 1, 1]);
await contract.awardPrize(playerAddress);
```

Transfers:
```javascript
await contract.safeTransferFrom(sender, recipient, 0, 100, "0x");
await contract.safeBatchTransferFrom(sender, recipient, [0, 2], [50, 1], "0x");
```

The demo script transfers assets to `0xf16095EEFBA8B88fe92180c1aca76B17ea68B101` by default.

## Notes
- `safeTransferFrom` and `safeBatchTransferFrom` are inherited from ERC-1155.
- Replace the constructor URI with your IPFS metadata base URI before deploying for production use.
