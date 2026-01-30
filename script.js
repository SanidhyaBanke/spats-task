window.onload = function() {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    
    let gameState = 'start';
    let player = { x: 375, y: 520, width: 50, height: 40, speed: 6 };
    let bullets = [];
    
    const startScreen = document.getElementById('startScreen');
    const gameOverScreen = document.getElementById('gameOverScreen');
    
    
    const keys = {};
    document.addEventListener('keydown', (e) => keys[e.code] = true);
    document.addEventListener('keyup', (e) => keys[e.code] = false);
    
    
    document.getElementById('startBtn').onclick = () => {
        gameState = 'playing';
        player.x = 375;
        bullets = [];
        startScreen.classList.add('hidden');
        gameLoop();
    };
    
    document.getElementById('restartBtn').onclick = () => {
        gameState = 'playing';
        player.x = 375;
        bullets = [];
        gameOverScreen.classList.add('hidden');
        gameLoop();
    };
    
    function update() {
        
        if (keys['ArrowLeft'] || keys['KeyA']) player.x -= player.speed;
        if (keys['ArrowRight'] || keys['KeyD']) player.x += player.speed;
        player.x = Math.max(0, Math.min(750, player.x));
        
        
        if (keys['Space'] && (!keys.lastShot || Date.now() - keys.lastShot > 120)) {
            bullets.push({ 
                x: player.x + 22.5, 
                y: player.y, 
                width: 5, 
                height: 15 
            });
            keys.lastShot = Date.now();
        }
        
        
        for (let i = bullets.length - 1; i >= 0; i--) {
            bullets[i].y -= 8;
            if (bullets[i].y < 0) bullets.splice(i, 1);
        }
    }
    
    function draw() {
        ctx.clearRect(0, 0, 800, 600);
        
        
        ctx.fillStyle = '#000011';
        ctx.fillRect(0, 0, 800, 600);
        
    
        ctx.fillStyle = '#ffffff';
        for (let i = 0; i < 80; i++) {
            const size = (i % 3) + 1;
            ctx.fillRect((i * 123) % 800, (i * 89) % 600, size, size);
        }
        
    
        ctx.shadowColor = '#00ff00';
        ctx.shadowBlur = 25;
        ctx.fillStyle = '#00ff00';
        ctx.fillRect(player.x, player.y, player.width, player.height);
        ctx.fillStyle = '#00cc00';
        ctx.fillRect(player.x + 5, player.y - 12, 12, 18); 
        ctx.shadowBlur = 0;
        
        
        ctx.shadowColor = '#ffff00';
        ctx.shadowBlur = 20;
        ctx.fillStyle = '#ffff00';
        bullets.forEach(b => ctx.fillRect(b.x, b.y, b.width, b.height));
        ctx.shadowBlur = 0;
    }
    
    function gameLoop() {
        if (gameState === 'playing') {
            update();
            draw();
            requestAnimationFrame(gameLoop);
        }
    }
};
