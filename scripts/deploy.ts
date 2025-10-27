import { ethers } from "hardhat";
import fs from "fs";

async function main() {
  const implementationAddress = "0x93fa871935584d52e514b7dae789850e302dce7c";
  
  console.log("Deploying SafeProxy with hardcoded implementation:", implementationAddress);
  
  // Read the proxy contract
  const proxyArtifact = await ethers.getContractFactory("SafeProxy");
  
  // Deploy the proxy (implementation is hardcoded in constructor)
  const proxy = await proxyArtifact.deploy();
  await proxy.waitForDeployment();
  
  const proxyAddress = await proxy.getAddress();
  
  console.log("Proxy deployed to:", proxyAddress);
  console.log("Implementation:", implementationAddress);
  
  // Save deployment info
  const deploymentInfo = {
    proxy: proxyAddress,
    implementation: implementationAddress,
    network: "base",
    timestamp: new Date().toISOString()
  };
  
  fs.writeFileSync(
    "deployment.json",
    JSON.stringify(deploymentInfo, null, 2)
  );
  
  console.log("Deployment info saved to deployment.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

