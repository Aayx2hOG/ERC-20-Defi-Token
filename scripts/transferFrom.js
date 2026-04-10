async function main() {
  const [deployer] = await ethers.getSigners();

  const tokenAddress = process.env.TOKEN_ADDRESS;
  const toAddress = "0xf16095EEFBA8B88fe92180c1aca76B17ea68B101";
  const recipientAddress = process.env.RECIPIENT_ADDRESS;
  const spenderAddress = process.env.SPENDER_ADDRESS || deployer.address;
  const amountToSend = "100";

  if (!tokenAddress) {
    throw new Error("TOKEN_ADDRESS is required");
  }

  const amount = ethers.parseUnits(amountToSend, 18);
  console.log("Sending", amountToSend, "AAY");

  const abi = [
    "function transfer(address to, uint256 value)",
    "function approve(address spender, uint256 value)",
    "function transferFrom(address sender, address recipient, uint256 amount)"
  ];

  const iface = new ethers.Interface(abi);

  const transferData = iface.encodeFunctionData("transfer", [toAddress, amount]);
  const transferTx = await deployer.sendTransaction({
    to: tokenAddress,
    data: transferData,
  });
  await transferTx.wait();
  console.log("Transfer transaction hash:", transferTx.hash);

  const approveData = iface.encodeFunctionData("approve", [spenderAddress, amount]);
  const approveTx = await deployer.sendTransaction({
    to: tokenAddress,
    data: approveData,
  });
  await approveTx.wait();
  console.log("Approve transaction hash:", approveTx.hash);

  if (recipientAddress) {
    const transferFromData = iface.encodeFunctionData("transferFrom", [
      deployer.address,
      recipientAddress,
      amount,
    ]);

    const transferFromTx = await deployer.sendTransaction({
      to: tokenAddress,
      data: transferFromData,
    });
    await transferFromTx.wait();
    console.log("TransferFrom transaction hash:", transferFromTx.hash);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
