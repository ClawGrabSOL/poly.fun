// ===== POLY.FUN - Prediction Markets =====

// Token images from DexScreener/CoinGecko
const tokenImages = {
    'WIF': 'https://img.fotofolio.xyz/?url=https%3A%2F%2Fbafkreiabben7dplrs6nrnpqr4e5zbkyaqofapxotk3ud5kl5a2yxr5bdmu.ipfs.nftstorage.link',
    'BOME': 'https://img.fotofolio.xyz/?url=https%3A%2F%2Fbafkreidrobwhqmgxnbsg45hqb32ys3voz3eaa7ceezx2yno7va2uf2kqhq.ipfs.nftstorage.link',
    'POPCAT': 'https://img.fotofolio.xyz/?url=https%3A%2F%2Fbafkreidvkvuzyslw5jh5z242lgzwzhbi2kxxnpkq5osslshifl5t32xuya.ipfs.nftstorage.link',
    'SLERF': 'https://img.fotofolio.xyz/?url=https%3A%2F%2Fbafkreih44n5jgqpwuvimsxzroyebjunnm47jttqusb4ivagw3vsidil43y.ipfs.nftstorage.link',
    'PEPE': 'https://assets.coingecko.com/coins/images/29850/small/pepe-token.jpeg',
    'BONK': 'https://img.fotofolio.xyz/?url=https%3A%2F%2Farweave.net%2FhQiPZOsRZXGXBJd_82PhVdlM_hACsT_q6wqwf5cSY7I',
    'MYRO': 'https://img.fotofolio.xyz/?url=https%3A%2F%2Fbafkreiccjbg3goqkzgnb4ungq2fy22hdsmjfshsuigaabtkqh7opytoabu.ipfs.nftstorage.link',
    'PUMP': 'https://pump.fun/icon.png',
    'MEW': 'https://img.fotofolio.xyz/?url=https%3A%2F%2Fbafkreidlwyr565dxtao2ipsze6bmzpszqzybz7sqi2zaet5fs7k53henju.ipfs.nftstorage.link',
    'SAMO': 'https://assets.coingecko.com/coins/images/15051/small/IXeEj5e.png',
    'BEAR': 'https://img.fotofolio.xyz/?url=https%3A%2F%2Fipfs.io%2Fipfs%2FQmNqYMhEtMEhLR7S7PBACRtePf7E8WAFGPAzoNxvLdwLbJ',
    'LION': 'https://img.fotofolio.xyz/?url=https%3A%2F%2Fipfs.io%2Fipfs%2FQmPuRE9wDYdYVVvLVFryJvbnNf8RRqfMEU7F5X1pxZ9WSq',
    'DEFAULT': 'https://pump.fun/icon.png'
};

// Real pump.fun & Solana meme tokens
const markets = [
    {
        id: 1,
        token: 'WIF',
        title: 'Will $WIF reach $5 by end of February?',
        category: 'price',
        yesOdds: 0.42,
        noOdds: 0.58,
        volume: 0,
        endDate: '2024-02-29',
        description: 'dogwifhat needs to pump ~100% from current levels to hit $5. Can the hat do it?',
        resolution: 'Resolves YES if WIF trades at or above $5.00 on any major exchange before Feb 29, 2024 11:59 PM UTC.'
    },
    {
        id: 2,
        token: 'BOME',
        title: 'Will $BOME hit $1B market cap?',
        category: 'mcap',
        yesOdds: 0.35,
        noOdds: 0.65,
        volume: 0,
        endDate: '2024-03-15',
        description: 'BOOK OF MEME launched on pump.fun and quickly reached hundreds of millions. Can it join the billion dollar club?',
        resolution: 'Resolves YES if BOME market cap reaches $1,000,000,000 according to CoinGecko before the end date.'
    },
    {
        id: 3,
        token: 'POPCAT',
        title: 'Will $POPCAT flip $BONK in market cap?',
        category: 'flip',
        yesOdds: 0.28,
        noOdds: 0.72,
        volume: 0,
        endDate: '2024-03-01',
        description: 'The cat vs dog battle continues. POPCAT has been gaining ground on BONK.',
        resolution: 'Resolves YES if POPCAT market cap exceeds BONK market cap at any point before the end date.'
    },
    {
        id: 4,
        token: 'SLERF',
        title: 'Will $SLERF recover to ATH?',
        category: 'price',
        yesOdds: 0.15,
        noOdds: 0.85,
        volume: 0,
        endDate: '2024-04-01',
        description: 'After the infamous LP burn incident, can SLERF recover to its all-time high?',
        resolution: 'Resolves YES if SLERF reaches its previous ATH price before the end date.'
    },
    {
        id: 5,
        token: 'PEPE',
        title: 'Will $PEPE reach $0.00002 this month?',
        category: 'price',
        yesOdds: 0.55,
        noOdds: 0.45,
        volume: 0,
        endDate: '2024-02-29',
        description: 'The OG meme frog needs another leg up. ETH ecosystem meme coin momentum could help.',
        resolution: 'Resolves YES if PEPE trades at or above $0.00002 on Binance before end of February.'
    },
    {
        id: 6,
        token: 'BONK',
        title: 'Will $BONK outperform $DOGE in March?',
        category: 'flip',
        yesOdds: 0.38,
        noOdds: 0.62,
        volume: 0,
        endDate: '2024-03-31',
        description: 'Solana dog vs OG dog. BONK has been the leading Solana meme coin.',
        resolution: 'Resolves YES if BONK percentage gain exceeds DOGE percentage gain from March 1 to March 31.'
    },
    {
        id: 7,
        token: 'MYRO',
        title: 'Will $MYRO reach 500M market cap?',
        category: 'mcap',
        yesOdds: 0.45,
        noOdds: 0.55,
        volume: 0,
        endDate: '2024-03-15',
        description: 'Named after Solana co-founder Raj Gokal\'s dog. Strong community backing.',
        resolution: 'Resolves YES if MYRO market cap reaches $500,000,000 according to CoinGecko.'
    },
    {
        id: 8,
        token: 'PUMP',
        title: 'Will a new pump.fun token hit 100M mcap this week?',
        category: 'mcap',
        yesOdds: 0.72,
        noOdds: 0.28,
        volume: 0,
        endDate: '2024-02-18',
        description: 'pump.fun has been launching viral tokens regularly. Will another breakout hit 100M?',
        resolution: 'Resolves YES if any token launched on pump.fun after market creation reaches 100M mcap.'
    },
    {
        id: 9,
        token: 'MEW',
        title: 'Will $MEW flip $WIF?',
        category: 'flip',
        yesOdds: 0.22,
        noOdds: 0.78,
        volume: 0,
        endDate: '2024-04-01',
        description: 'cat in a dogs world — the anti-dog meme coin making waves.',
        resolution: 'Resolves YES if MEW market cap exceeds WIF market cap before the end date.'
    },
    {
        id: 10,
        token: 'SAMO',
        title: 'Will $SAMO reach $0.05?',
        category: 'price',
        yesOdds: 0.30,
        noOdds: 0.70,
        volume: 0,
        endDate: '2024-03-31',
        description: 'The Solana Samoyed has been an OG Solana meme coin. Can it pump again?',
        resolution: 'Resolves YES if SAMO trades at $0.05 or above on any major exchange.'
    },
    {
        id: 11,
        token: 'BEAR',
        title: 'Will $BEAR from pump.fun 10x from launch?',
        category: 'mcap',
        yesOdds: 0.25,
        noOdds: 0.75,
        volume: 0,
        endDate: '2024-02-28',
        description: 'New pump.fun launch. Can it achieve the coveted 10x?',
        resolution: 'Resolves YES if BEAR reaches 10x its launch market cap.'
    },
    {
        id: 12,
        token: 'LION',
        title: 'Will $LION reach 1M market cap?',
        category: 'mcap',
        yesOdds: 0.48,
        noOdds: 0.52,
        volume: 0,
        endDate: '2024-02-25',
        description: 'Zoo.fun animal token. The king of the jungle looking to rule the charts.',
        resolution: 'Resolves YES if LION market cap reaches $1,000,000.'
    }
];

// User positions (stored in localStorage)
let userPositions = [];

// State
let selectedBet = null;
let currentMarket = null;
let connected = false;
let walletAddress = null;
let currentPage = 'markets';

// Load from localStorage
function loadState() {
    try {
        const saved = localStorage.getItem('polyfun_positions');
        if (saved) userPositions = JSON.parse(saved);
        
        const savedMarkets = localStorage.getItem('polyfun_markets');
        if (savedMarkets) {
            const marketVolumes = JSON.parse(savedMarkets);
            markets.forEach(m => {
                if (marketVolumes[m.id]) {
                    m.volume = marketVolumes[m.id].volume || 0;
                    m.yesOdds = marketVolumes[m.id].yesOdds || m.yesOdds;
                    m.noOdds = marketVolumes[m.id].noOdds || m.noOdds;
                }
            });
        }
    } catch(e) {}
}

function saveState() {
    localStorage.setItem('polyfun_positions', JSON.stringify(userPositions));
    
    const marketVolumes = {};
    markets.forEach(m => {
        marketVolumes[m.id] = { volume: m.volume, yesOdds: m.yesOdds, noOdds: m.noOdds };
    });
    localStorage.setItem('polyfun_markets', JSON.stringify(marketVolumes));
}

function getTokenImage(token) {
    return tokenImages[token] || tokenImages['DEFAULT'];
}

// Page Navigation
function showPage(page) {
    currentPage = page;
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`page-${page}`).classList.add('active');
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.page === page);
    });
    
    if (page === 'leaderboard') renderLeaderboard();
    if (page === 'portfolio') renderPortfolio();
    
    window.scrollTo(0, 0);
}

// Render Markets
function renderMarkets(filter = 'all') {
    let filtered = [...markets];
    
    if (filter !== 'all') {
        filtered = markets.filter(m => m.category === filter);
    }
    
    const grid = document.getElementById('marketsGrid');
    grid.innerHTML = filtered.map(market => `
        <div class="market-card" onclick="openBetModal(${market.id})">
            <div class="market-header">
                <img src="${getTokenImage(market.token)}" alt="${market.token}" class="market-img" onerror="this.src='${tokenImages.DEFAULT}'">
                <span class="market-badge">${market.category === 'mcap' ? 'MCAP' : market.category === 'price' ? 'PRICE' : 'FLIP'}</span>
            </div>
            <h3 class="market-title">${market.title}</h3>
            <div class="market-token">
                <span class="ticker">$${market.token}</span>
            </div>
            <div class="market-odds">
                <button class="odds-btn yes" onclick="event.stopPropagation(); quickBet(${market.id}, 'yes')">
                    <span class="odds-label">Yes</span>
                    <span class="odds-value">${Math.round(market.yesOdds * 100)}¢</span>
                </button>
                <button class="odds-btn no" onclick="event.stopPropagation(); quickBet(${market.id}, 'no')">
                    <span class="odds-label">No</span>
                    <span class="odds-value">${Math.round(market.noOdds * 100)}¢</span>
                </button>
            </div>
            <div class="market-footer">
                <div class="market-volume">
                    <span class="volume-label">Volume</span>
                    <span class="volume-value">${market.volume > 0 ? market.volume.toFixed(2) + ' SOL' : '—'}</span>
                </div>
                <div class="market-ends">
                    <span class="ends-label">Ends</span>
                    <span class="ends-value">${formatDate(market.endDate)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Render Leaderboard
function renderLeaderboard() {
    const body = document.getElementById('leaderboardBody');
    
    // Calculate stats from positions
    const stats = {
        trades: userPositions.length,
        totalBet: userPositions.reduce((sum, p) => sum + p.amount, 0),
        avgBet: userPositions.length > 0 ? userPositions.reduce((sum, p) => sum + p.amount, 0) / userPositions.length : 0
    };
    
    // Update stats display
    document.getElementById('lbTotalTrades').textContent = stats.trades;
    document.getElementById('lbTotalVolume').textContent = stats.totalBet.toFixed(2) + ' SOL';
    document.getElementById('lbAvgBet').textContent = stats.avgBet.toFixed(2) + ' SOL';
    document.getElementById('lbActiveMarkets').textContent = markets.length;
    
    if (userPositions.length === 0) {
        body.innerHTML = `
            <div class="leaderboard-row" style="justify-content: center; padding: 60px; color: var(--text-muted); grid-column: 1/-1;">
                No traders yet. Be the first to place a bet!
            </div>
        `;
        return;
    }
    
    // Build leaderboard from positions
    const traders = {};
    if (connected && walletAddress) {
        traders[walletAddress] = { 
            name: 'You', 
            address: walletAddress, 
            trades: userPositions.length, 
            wins: 0, 
            profit: userPositions.reduce((sum, p) => sum + (p.currentPnL || 0), 0)
        };
    }
    
    const sorted = Object.values(traders).sort((a, b) => b.profit - a.profit);
    
    body.innerHTML = sorted.map((user, i) => `
        <div class="leaderboard-row">
            <span class="rank rank-${i + 1}">#${i + 1}</span>
            <div class="user">
                <div class="user-avatar">${user.name.charAt(0)}</div>
                <div>
                    <div class="user-name">${user.name}</div>
                    <div class="user-address">${user.address.slice(0,4)}...${user.address.slice(-4)}</div>
                </div>
            </div>
            <span class="trades">${user.trades}</span>
            <span class="winrate">${user.trades > 0 ? Math.round((user.wins / user.trades) * 100) : 0}%</span>
            <span class="profit" style="color: ${user.profit >= 0 ? 'var(--green)' : 'var(--red)'}">
                ${user.profit >= 0 ? '+' : ''}${user.profit.toFixed(2)} SOL
            </span>
        </div>
    `).join('');
}

// Render Portfolio
function renderPortfolio() {
    const content = document.getElementById('portfolioContent');
    
    if (!connected) {
        content.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🔗</div>
                <h3>Connect Your Wallet</h3>
                <p>Connect your wallet to view your prediction history and profits</p>
                <button class="btn-primary" onclick="connectWallet()">Connect Wallet</button>
            </div>
        `;
        return;
    }
    
    if (userPositions.length === 0) {
        content.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon"><img src="logo.png" class="empty-logo"></div>
                <h3>No Positions Yet</h3>
                <p>Place your first bet to start building your portfolio</p>
                <button class="btn-primary" onclick="showPage('markets')">Browse Markets</button>
            </div>
        `;
        return;
    }
    
    // Calculate stats
    const totalInvested = userPositions.reduce((sum, p) => sum + p.amount, 0);
    let totalPnL = 0;
    
    userPositions.forEach(pos => {
        const market = markets.find(m => m.id === pos.marketId);
        if (market) {
            const currentOdds = pos.side === 'yes' ? market.yesOdds : market.noOdds;
            pos.currentPnL = pos.amount * ((1 / currentOdds) - (1 / pos.price));
            totalPnL += pos.currentPnL;
        }
    });
    
    const openPositions = userPositions.filter(p => !p.settled).length;
    const winRate = userPositions.length > 0 ? Math.round((userPositions.filter(p => (p.currentPnL || 0) > 0).length / userPositions.length) * 100) : 0;

    content.innerHTML = `
        <div class="portfolio-stats">
            <div class="portfolio-stat">
                <div class="value">${userPositions.length}</div>
                <div class="label">Total Bets</div>
            </div>
            <div class="portfolio-stat">
                <div class="value">${totalInvested.toFixed(2)} SOL</div>
                <div class="label">Total Invested</div>
            </div>
            <div class="portfolio-stat">
                <div class="value ${totalPnL >= 0 ? 'green' : 'red'}">${totalPnL >= 0 ? '+' : ''}${totalPnL.toFixed(2)} SOL</div>
                <div class="label">Unrealized P&L</div>
            </div>
            <div class="portfolio-stat">
                <div class="value">${winRate}%</div>
                <div class="label">Win Rate</div>
            </div>
        </div>
        
        <div class="positions-list">
            <div class="positions-header">
                <span>Market</span>
                <span>Side</span>
                <span>Amount</span>
                <span>Entry</span>
                <span>P&L</span>
            </div>
            ${userPositions.map(pos => {
                const market = markets.find(m => m.id === pos.marketId);
                const pnl = pos.currentPnL || 0;
                
                return `
                    <div class="position-row">
                        <div class="position-market">
                            <img src="${getTokenImage(market?.token || 'DEFAULT')}" class="position-img" onerror="this.src='${tokenImages.DEFAULT}'">
                            <span class="position-title">${market?.title.slice(0, 35) || 'Unknown'}...</span>
                        </div>
                        <span class="position-side ${pos.side}">${pos.side.toUpperCase()}</span>
                        <span>${pos.amount.toFixed(2)} SOL</span>
                        <span>${Math.round(pos.price * 100)}¢</span>
                        <span class="position-pnl ${pnl >= 0 ? 'green' : 'red'}">${pnl >= 0 ? '+' : ''}${pnl.toFixed(3)} SOL</span>
                    </div>
                `;
            }).join('')}
        </div>
    `;
    
    saveState();
}

// Format date
function formatDate(dateStr) {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = date - now;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    
    if (days <= 0) return 'Ended';
    if (days === 1) return 'Tomorrow';
    if (days <= 7) return `${days} days`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// Open Bet Modal with full stats
function openBetModal(marketId) {
    const market = markets.find(m => m.id === marketId);
    if (!market) return;
    
    currentMarket = market;
    selectedBet = null;
    
    // Calculate market stats
    const marketPositions = userPositions.filter(p => p.marketId === marketId);
    const totalYes = marketPositions.filter(p => p.side === 'yes').reduce((sum, p) => sum + p.amount, 0);
    const totalNo = marketPositions.filter(p => p.side === 'no').reduce((sum, p) => sum + p.amount, 0);
    
    document.getElementById('modalImg').src = getTokenImage(market.token);
    document.getElementById('modalImg').onerror = function() { this.src = tokenImages.DEFAULT; };
    document.getElementById('modalTitle').textContent = market.title;
    document.getElementById('modalToken').textContent = '$' + market.token;
    document.getElementById('modalDescription').textContent = market.description || '';
    document.getElementById('modalResolution').textContent = market.resolution || '';
    document.getElementById('modalVolume').textContent = market.volume > 0 ? market.volume.toFixed(2) + ' SOL' : '—';
    document.getElementById('modalEndDate').textContent = new Date(market.endDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    document.getElementById('modalYesPool').textContent = totalYes.toFixed(2) + ' SOL';
    document.getElementById('modalNoPool').textContent = totalNo.toFixed(2) + ' SOL';
    
    document.getElementById('yesOdds').textContent = Math.round(market.yesOdds * 100) + '¢';
    document.getElementById('noOdds').textContent = Math.round(market.noOdds * 100) + '¢';
    document.getElementById('betAmount').value = '';
    updateBetSummary();
    
    document.querySelectorAll('.bet-option').forEach(btn => btn.classList.remove('selected'));
    
    document.getElementById('modalOverlay').classList.add('active');
    document.getElementById('betModal').classList.add('active');
}

function closeBetModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    document.getElementById('betModal').classList.remove('active');
}

function quickBet(marketId, side) {
    openBetModal(marketId);
    selectBet(side);
}

function selectBet(side) {
    selectedBet = side;
    document.querySelectorAll('.bet-option').forEach(btn => btn.classList.remove('selected'));
    document.getElementById(side === 'yes' ? 'betYes' : 'betNo').classList.add('selected');
    updateBetSummary();
}

function updateBetSummary() {
    const amount = parseFloat(document.getElementById('betAmount').value) || 0;
    
    if (!currentMarket || !selectedBet || amount <= 0) {
        document.getElementById('potentialReturn').textContent = '0.00 SOL';
        document.getElementById('potentialProfit').textContent = '+0.00 SOL';
        return;
    }
    
    const odds = selectedBet === 'yes' ? currentMarket.yesOdds : currentMarket.noOdds;
    const potentialReturn = amount / odds;
    const profit = potentialReturn - amount;
    
    document.getElementById('potentialReturn').textContent = potentialReturn.toFixed(2) + ' SOL';
    document.getElementById('potentialProfit').textContent = '+' + profit.toFixed(2) + ' SOL';
}

function placeBet() {
    if (!connected) {
        showToast('⚠️ Connect your wallet first');
        return;
    }
    
    const amount = parseFloat(document.getElementById('betAmount').value) || 0;
    
    if (!selectedBet) {
        showToast('⚠️ Select YES or NO');
        return;
    }
    
    if (amount < 0.01) {
        showToast('⚠️ Minimum bet is 0.01 SOL');
        return;
    }
    
    const odds = selectedBet === 'yes' ? currentMarket.yesOdds : currentMarket.noOdds;
    userPositions.push({
        marketId: currentMarket.id,
        side: selectedBet,
        amount: amount,
        price: odds,
        timestamp: Date.now(),
        settled: false
    });
    
    currentMarket.volume += amount;
    
    if (selectedBet === 'yes') {
        currentMarket.yesOdds = Math.min(0.95, currentMarket.yesOdds + 0.01);
        currentMarket.noOdds = Math.max(0.05, 1 - currentMarket.yesOdds);
    } else {
        currentMarket.noOdds = Math.min(0.95, currentMarket.noOdds + 0.01);
        currentMarket.yesOdds = Math.max(0.05, 1 - currentMarket.noOdds);
    }
    
    saveState();
    renderMarkets();
    
    showToast(`✅ Bet placed: ${amount} SOL on ${selectedBet.toUpperCase()}`);
    closeBetModal();
}

// Connect Wallet
async function connectWallet() {
    try {
        const { solana } = window;
        
        if (solana?.isPhantom) {
            const resp = await solana.connect();
            walletAddress = resp.publicKey.toString();
        } else if (window.solflare) {
            const resp = await window.solflare.connect();
            walletAddress = resp.publicKey.toString();
        } else {
            showToast('⚠️ Install Phantom or Solflare wallet');
            window.open('https://phantom.app/', '_blank');
            return;
        }
        
        connected = true;
        const shortAddr = walletAddress.slice(0, 4) + '...' + walletAddress.slice(-4);
        document.getElementById('connectBtn').textContent = shortAddr;
        document.getElementById('connectBtn').style.background = 'var(--green)';
        showToast('✅ Wallet connected!');
        
        if (currentPage === 'portfolio') renderPortfolio();
        if (currentPage === 'leaderboard') renderLeaderboard();
        
    } catch (err) {
        console.error(err);
        showToast('❌ Connection failed');
    }
}

// Toast
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// Event Listeners
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        showPage(link.dataset.page);
    });
});

document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderMarkets(tab.dataset.filter);
    });
});

document.querySelectorAll('.lb-filter').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.lb-filter').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderLeaderboard();
    });
});

document.getElementById('betYes').addEventListener('click', () => selectBet('yes'));
document.getElementById('betNo').addEventListener('click', () => selectBet('no'));
document.getElementById('betAmount').addEventListener('input', updateBetSummary);
document.getElementById('placeBetBtn').addEventListener('click', placeBet);
document.getElementById('modalClose').addEventListener('click', closeBetModal);
document.getElementById('modalOverlay').addEventListener('click', closeBetModal);
document.getElementById('betModal').addEventListener('click', (e) => e.stopPropagation());
document.getElementById('connectBtn').addEventListener('click', connectWallet);

document.querySelectorAll('.quick-amt').forEach(btn => {
    btn.addEventListener('click', () => {
        document.getElementById('betAmount').value = btn.dataset.amount;
        updateBetSummary();
    });
});

document.getElementById('searchInput').addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    document.querySelectorAll('.market-card').forEach(card => {
        const title = card.querySelector('.market-title').textContent.toLowerCase();
        const token = card.querySelector('.ticker').textContent.toLowerCase();
        card.style.display = (title.includes(query) || token.includes(query)) ? 'block' : 'none';
    });
});

document.getElementById('createForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (!connected) {
        showToast('⚠️ Connect wallet to create markets');
        return;
    }
    
    const token = document.getElementById('createToken').value.trim().toUpperCase();
    const question = document.getElementById('createQuestion').value.trim();
    const description = document.getElementById('createDescription').value.trim();
    const resolution = document.getElementById('createResolution').value.trim();
    const category = document.getElementById('createCategory').value;
    const endDate = document.getElementById('createEndDate').value;
    const liquidity = parseFloat(document.getElementById('createLiquidity').value) || 0;
    
    if (!token || !question || !endDate || liquidity < 1) {
        showToast('⚠️ Fill in all required fields (min 1 SOL liquidity)');
        return;
    }
    
    const newMarket = {
        id: markets.length + 1,
        token: token,
        title: question,
        description: description || `Prediction market for $${token}`,
        resolution: resolution || 'Market resolves based on publicly verifiable data.',
        category: category,
        yesOdds: 0.50,
        noOdds: 0.50,
        volume: liquidity,
        endDate: endDate
    };
    
    markets.push(newMarket);
    saveState();
    
    showToast('✅ Market created!');
    document.getElementById('createForm').reset();
    showPage('markets');
    renderMarkets();
});

// Initialize
loadState();
renderMarkets();

console.log('◈ Poly.fun loaded!');
