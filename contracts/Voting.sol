// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract Voting {

    struct Candidate {
        string name;
        uint voteCount;
    }

    address public admin;
    bool public electionActive;

    mapping(address => bool) public voters;
    mapping(address => bool) public registeredVoters;

    Candidate[] public candidates;

    constructor(string[] memory candidateNames) {

        admin = msg.sender;

        for(uint i = 0; i < candidateNames.length; i++){
            candidates.push(Candidate(candidateNames[i], 0));
        }

    }

    function registerVoter(address voter) public {

        require(msg.sender == admin, "Only admin can register");

        registeredVoters[voter] = true;

    }

    function startElection() public {

        require(msg.sender == admin, "Only admin");

        electionActive = true;

    }

    function stopElection() public {

        require(msg.sender == admin, "Only admin");

        electionActive = false;

    }

    function vote(uint candidateIndex) public {

        require(electionActive == true, "Election not active");

        require(registeredVoters[msg.sender] == true, "Not registered voter");

        require(!voters[msg.sender], "Already voted");

        voters[msg.sender] = true;

        candidates[candidateIndex].voteCount++;

    }

    function getCandidate(uint index) public view returns(string memory, uint){

        Candidate memory c = candidates[index];

        return (c.name, c.voteCount);

    }

}