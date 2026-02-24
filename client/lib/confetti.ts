export function createConfetti() {
  const confettiPieces = 50;
  const colors = ['#FF1493', '#FF69B4', '#FFB6C1', '#DDA0DD', '#BA55D3', '#9370DB', '#FFD700', '#FFA500'];
  
  for (let i = 0; i < confettiPieces; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.pointerEvents = 'none';
    confetti.style.width = Math.random() * 10 + 5 + 'px';
    confetti.style.height = confetti.style.width;
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.borderRadius = '50%';
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '-10px';
    confetti.style.opacity = '1';
    confetti.style.animation = `confetti-fall ${Math.random() * 2 + 2.5}s linear forwards`;
    confetti.style.zIndex = '9999';
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
      confetti.remove();
    }, 5000);
  }
}

export function createHeartConfetti() {
  const hearts = 30;
  
  for (let i = 0; i < hearts; i++) {
    const heart = document.createElement('div');
    heart.style.position = 'fixed';
    heart.style.pointerEvents = 'none';
    heart.style.fontSize = Math.random() * 30 + 20 + 'px';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = Math.random() * 50 + '%';
    heart.style.opacity = '1';
    heart.style.animation = `float-around ${Math.random() * 3 + 3}s ease-in forwards`;
    heart.style.zIndex = '9999';
    heart.textContent = '❤️';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
      heart.remove();
    }, 5000);
  }
}

export function createBalloonRise() {
  const balloons = 20;
  const balloonColors = ['🎈', '🎈', '🎈', '🎉'];
  
  for (let i = 0; i < balloons; i++) {
    const balloon = document.createElement('div');
    balloon.style.position = 'fixed';
    balloon.style.pointerEvents = 'none';
    balloon.style.fontSize = '40px';
    balloon.style.left = Math.random() * 100 + '%';
    balloon.style.bottom = '-50px';
    balloon.style.opacity = '1';
    balloon.style.animation = `float-balloon ${Math.random() * 3 + 4}s ease-in forwards`;
    balloon.style.zIndex = '9999';
    balloon.textContent = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    
    document.body.appendChild(balloon);
    
    setTimeout(() => {
      balloon.remove();
    }, 7000);
  }
}
