class Block {
    constructor(index, timestamp, data, previousHash = '') {
        this.index = index;
        this.timestamp = timestamp;
        this.data = data;
        this.previousHash = previousHash;
        this.hash = this.calculateHash();
    }

    calculateHash() {
        return CryptoJS.SHA256(this.index + this.previousHash + this.timestamp + JSON.stringify(this.data)).toString();
    }
}

class Blockchain {
    constructor() {
        this.chain = [this.createGenesisBlock()]; 
    }

    createGenesisBlock() {
        return new Block(0, new Date().toLocaleString(), "Genesis Block (Awal Mula)", "0");
    }

    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    addBlock(newBlock) {
        newBlock.previousHash = this.getLatestBlock().hash;
        newBlock.hash = newBlock.calculateHash();
        this.chain.push(newBlock);
    }
}

let myCoin = new Blockchain();

function renderBlockchain() {
    const container = document.getElementById('blockchain-container');
    container.innerHTML = ''; 

  
    let isChainValid = true;

    myCoin.chain.forEach((block, i) => {
  
        const calculatedHash = block.calculateHash();
        let isBlockValid = true;

        if (block.hash !== calculatedHash) {
            isBlockValid = false;
            isChainValid = false; 
        }

        if (i > 0 && block.previousHash !== myCoin.chain[i - 1].hash) {
            isBlockValid = false;
            isChainValid = false;
        }

        if (!isChainValid) isBlockValid = false;

        // Render HTML untuk blok
        const blockDiv = document.createElement('div');
        blockDiv.className = `block ${isBlockValid ? '' : 'invalid'}`;
        
        blockDiv.innerHTML = `
            <div class="block-header">Blok #${block.index} ${!isBlockValid ? '⚠️ (TIDAK VALID / DIRETAS)' : '✅'}</div>
            <p><strong>Timestamp:</strong> ${block.timestamp}</p>
            <div class="block-data">
                <strong>Data Transaksi:</strong> 
                <input type="text" value="${block.data}" oninput="tamperData(${i}, this.value)">
            </div>
            <p><strong>Previous Hash:</strong> <span class="prev-hash-text">${block.previousHash}</span></p>
            <p><strong>Hash Sendiri:</strong> <span class="hash-text">${block.hash}</span></p>
        `;
        container.appendChild(blockDiv);
    });
}

function addNewBlock() {
    const inputElement = document.getElementById('dataInput');
    const data = inputElement.value;
    
    if (data.trim() === '') {
        alert('Masukkan data transaksi terlebih dahulu!');
        return;
    }

    const newIndex = myCoin.chain.length;
    const newTimestamp = new Date().toLocaleString();
    const newBlock = new Block(newIndex, newTimestamp, data);
    
    myCoin.addBlock(newBlock);
    
    inputElement.value = ''; 
    renderBlockchain();
}

function tamperData(index, newData) {
    
    myCoin.chain[index].data = newData;
    renderBlockchain(); 
}


renderBlockchain();