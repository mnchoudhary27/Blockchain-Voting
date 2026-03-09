export const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

export const abi = [
  "function vote(uint candidateIndex)",
  "function startElection()",
  "function stopElection()",
  "function registerVoter(address voter)",
  "function getCandidate(uint index) view returns(string,uint)"
];