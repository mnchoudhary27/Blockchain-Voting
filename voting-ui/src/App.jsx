import { useState } from "react";
import { ethers } from "ethers";
import { contractAddress, abi } from "./contract";
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";
ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
);

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
);

function App(){

const [account,setAccount]=useState("");
const [contract,setContract]=useState(null);

const [votes,setVotes]=useState([0,0,0]);

async function connectWallet(){

const provider = new ethers.BrowserProvider(window.ethereum);

await provider.send("eth_requestAccounts",[]);

const signer = await provider.getSigner();

setAccount(await signer.getAddress());

const votingContract = new ethers.Contract(
contractAddress,
abi,
signer
);

setContract(votingContract);

}

async function vote(index){

const tx = await contract.vote(index);

await tx.wait();

getResults();

}

async function getResults(){

let results=[];

for(let i=0;i<3;i++){

const candidate = await contract.getCandidate(i);

results.push(Number(candidate[1]));

}

setVotes(results);

}

async function startElection(){

await contract.startElection();

alert("Election Started");

}

async function stopElection(){

await contract.stopElection();

alert("Election Stopped");

}

const data={
labels:["Alice","Bob","Charlie"],
datasets:[
{
label:"Votes",
data:votes,
backgroundColor:[
"#6366f1",
"#22c55e",
"#f59e0b"
]
}
]
};

return(

<div className="app">

<h1>Blockchain Voting Dashboard</h1>

<button onClick={connectWallet}>
Connect Wallet
</button>

<p>{account}</p>

{/* ADMIN PANEL */}

<div className="admin">

<h2>Admin Panel</h2>

<button onClick={startElection}>
Start Election
</button>

<button onClick={stopElection}>
Stop Election
</button>

<button onClick={getResults}>
Refresh Results
</button>

</div>

{/* VOTING */}

<div className="cards">

<button onClick={()=>vote(0)}>
Vote Alice
</button>

<button onClick={()=>vote(1)}>
Vote Bob
</button>

<button onClick={()=>vote(2)}>
Vote Charlie
</button>

</div>

{/* RESULTS GRAPH */}

<div style={{width:"500px",margin:"40px auto"}}>

<h2>Live Vote Results</h2>

<Bar data={data} />

</div>

</div>

)

}

export default App