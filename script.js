let deck = [];
const suits = [
    { symbol: "♠", color: "black" },
    { symbol: "♥", color: "red" },
    { symbol: "♦", color: "red" },
    { symbol: "♣", color: "black" }
];
const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

let playerHand = [];
let cpuHand = [];
let middleCards = [];
let playerScore = 0;
let cpuScore = 0;
let isPlayerTurn = true;

function createDeck() {
    deck = [];
    for (let s of suits) {
        for (let v of values) {
            deck.push({ value: v, symbol: s.symbol, color: s.color });
        }
    }
    deck.sort(() => Math.random() - 0.5);
}

function startGame() {
    createDeck();
    playerScore = 0;
    cpuScore = 0;
    middleCards = [];
    isPlayerTurn = true;
    updateUI();
    dealCards();
    showStatus("Senin sıran, bir kart at!");
}

function dealCards() {
    if (deck.length >= 8) {
        playerHand = deck.splice(0, 4);
        cpuHand = deck.splice(0, 4);
        if (middleCards.length === 0) middleCards = deck.splice(0, 1);
        renderHand();
        renderMiddle();
    } else {
        showResult();
    }
}

function playCard(index) {
    if (!isPlayerTurn) return;

    let playedCard = playerHand.splice(index, 1)[0];
    processTurn(playedCard, "player");
    
    isPlayerTurn = false;
    renderHand();
    renderMiddle();
    
    setTimeout(cpuPlay, 1000);
}

function cpuPlay() {
    let topCard = middleCards[middleCards.length - 1];
    let cardIndex = cpuHand.findIndex(c => topCard && (c.value === topCard.value || c.value === "J"));
    
    if (cardIndex === -1) cardIndex = 0;
    
    let playedCard = cpuHand.splice(cardIndex, 1)[0];
    processTurn(playedCard, "cpu");

    isPlayerTurn = true;
    renderHand();
    renderMiddle();

    if (playerHand.length === 0 && cpuHand.length === 0) {
        dealCards();
    }
}

function processTurn(playedCard, turnOwner) {
    let topCard = middleCards[middleCards.length - 1];

    if (topCard && (playedCard.value === topCard.value || playedCard.value === "J")) {
        let points = (middleCards.length === 1 && playedCard.value === topCard.value) ? 10 : 1;
        
        if (turnOwner === "player") {
            playerScore += points;
            showStatus(points === 10 ? "🔥 PİŞTİ!" : "Kartları Aldın");
        } else {
            cpuScore += points;
            showStatus(points === 10 ? "💻 CPU PİŞTİ!" : "CPU Aldı");
        }
        middleCards = [];
    } else {
        middleCards.push(playedCard);
    }
    updateUI();
}

function renderHand() {
    const handDiv = document.getElementById("player-hand");
    handDiv.innerHTML = "";
    playerHand.forEach((card, index) => {
        const cardEl = document.createElement("div");
        cardEl.className = `card ${card.color}`;
        cardEl.innerHTML = `<span>${card.value}</span><span>${card.symbol}</span>`;
        cardEl.onclick = () => playCard(index);
        handDiv.appendChild(cardEl);
    });
}

function renderMiddle() {
    const midEl = document.getElementById("middle-card");
    if (middleCards.length > 0) {
        let last = middleCards[middleCards.length - 1];
        midEl.innerHTML = `<span>${last.value}</span><span>${last.symbol}</span>`;
        midEl.className = `card ${last.color}`;
    } else {
        midEl.innerHTML = "Boş";
        midEl.className = "card empty";
    }
}

function showStatus(text) { document.getElementById("game-status").innerText = text; }

function updateUI() {
    document.getElementById("player-score").innerText = playerScore;
    document.getElementById("cpu-score").innerText = cpuScore;
}

function showResult() {
    const modal = document.getElementById("result-modal");
    document.getElementById("final-scores").innerText = `Sen: ${playerScore} - Bilgisayar: ${cpuScore}`;
    document.getElementById("winner-text").innerText = playerScore > cpuScore ? "🏆 Kazandın!" : "😞 Kaybettin!";
    modal.style.display = "flex";
}

function closeModalAndRestart() {
    document.getElementById("result-modal").style.display = "none";
    startGame();
}