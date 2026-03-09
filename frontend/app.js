const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"

const abi = [
  "function vote(uint candidateIndex)",
  "function startElection()",
  "function stopElection()",
  "function registerVoter(address voter)",
  "function getCandidate(uint index) view returns(string,uint)"
];

let provider;
let signer;
let contract;

function checkConnection(){

    if(!contract){
        alert("Please connect MetaMask first");
        return false;
    }

    return true;

}

async function connectWallet(){

    if(!window.ethereum){
        alert("MetaMask not installed");
        return;
    }

    provider = new ethers.providers.Web3Provider(window.ethereum);

    await provider.send("eth_requestAccounts", []);

    signer = provider.getSigner();

    contract = new ethers.Contract(contractAddress, abi, signer);

    alert("Wallet Connected");

}

async function vote(index){

    if(!checkConnection()) return;

    const tx = await contract.vote(index);

    await tx.wait();

    alert("Vote Submitted!");

}

let chart;

async function getResults(){

let names=[]
let votes=[]

for(let i=0;i<3;i++){

const candidate = await contract.getCandidate(i)

names.push(candidate[0])
votes.push(parseInt(candidate[1]))

}

const ctx=document.getElementById("voteChart")

if(chart){
chart.destroy()
}

chart=new Chart(ctx,{
type:"bar",
data:{
labels:names,
datasets:[{
label:"Votes",
data:votes
}]
}
})

}

async function startElection(){

    if(!checkConnection()) return;

    const tx = await contract.startElection();

    await tx.wait();

    alert("Election Started");

}

async function stopElection(){

    const tx = await contract.stopElection();

    await tx.wait();

    alert("Election Stopped");

}

async function registerVoter(){

    if(!checkConnection()) return;

    const address = document.getElementById("voterAddress").value;

    const tx = await contract.registerVoter(address);

    await tx.wait();

    alert("Voter Registered");

}

let voteChart;

function updateChart(names, votes){

    const ctx = document.getElementById("voteChart").getContext("2d");

    if(voteChart){
        voteChart.data.labels = names;
        voteChart.data.datasets[0].data = votes;
        voteChart.update();
        return;
    }

    voteChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: names,
            datasets: [{
                label: "Votes",
                data: votes
            }]
        }
    });

}



setInterval(() => {

    if(contract){
        getResults();
    }

}, 2000);