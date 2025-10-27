const { ethers } = require("hardhat");

async function main() {
  const SafeProxy = await ethers.getContractFactory("SafeProxy");
  const bytecode = SafeProxy.bytecode;
  
  console.log("SafeProxy Bytecode:");
  console.log(bytecode);
  
  return bytecode;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });


