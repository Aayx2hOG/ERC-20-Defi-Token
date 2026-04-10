async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with account:", deployer.address);

  const weiAmount = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(weiAmount), "ETH\n");

  console.log("Deploying MyToken...");
  const Token = await ethers.getContractFactory("MyToken");
  const token = await Token.deploy();

  await token.waitForDeployment();
  const tokenAddress = await token.getAddress();

  console.log("AayushToken deployed successfully!");
  console.log("Token address:", tokenAddress);
  console.log("\nTotal Supply: 100,000 AAY");
  console.log("Token Name: AayushToken");
  console.log("Token Symbol: AAY");
  console.log("\nSave the token address for future transactions!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
