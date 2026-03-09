import hardhat from "hardhat";

const { ethers } = hardhat;

async function main(): Promise<void> {

  const Voting = await ethers.getContractFactory("Voting");

  const voting = await Voting.deploy(["Alice", "Bob", "Charlie"]);

  await voting.waitForDeployment();

  console.log("Voting contract deployed to:", voting.target);

}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});