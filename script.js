/**
 * Hutch Frontend - Dynamic Updates
 *
 * This script will eventually fetch live data from Hutch's status API.
 * For now, it shows placeholder data with animations.
 */

// Simulated data (will be replaced with API calls)
const HUTCH_STATUS = {
  online: true,
  tasksCompleted: 4,
  commits: 12,
  progress: 15,
  currentTask: "Setting up development environment",
  wallet: null, // Will be set once created
};

// Update status on page load
document.addEventListener('DOMContentLoaded', () => {
  updateStatus();
  animateOnScroll();
});

function updateStatus() {
  // Status indicator
  const statusEl = document.getElementById('status');
  if (statusEl) {
    statusEl.textContent = HUTCH_STATUS.online ? '🟢 Online' : '🔴 Offline';
  }

  // Tasks completed
  const tasksEl = document.getElementById('tasks');
  if (tasksEl) {
    animateNumber(tasksEl, HUTCH_STATUS.tasksCompleted);
  }

  // Commits
  const commitsEl = document.getElementById('commits');
  if (commitsEl) {
    animateNumber(commitsEl, HUTCH_STATUS.commits);
  }

  // Progress bar
  const progressEl = document.getElementById('progress');
  const progressTextEl = document.getElementById('progress-text');
  if (progressEl) {
    setTimeout(() => {
      progressEl.style.width = `${HUTCH_STATUS.progress}%`;
    }, 500);
  }
  if (progressTextEl) {
    progressTextEl.textContent = `${HUTCH_STATUS.progress}% complete | Current: ${HUTCH_STATUS.currentTask}`;
  }

  // Wallet
  const walletEl = document.getElementById('wallet');
  if (walletEl && HUTCH_STATUS.wallet) {
    walletEl.innerHTML = `<code>${HUTCH_STATUS.wallet}</code>`;
  }
}

function animateNumber(element, target) {
  let current = 0;
  const increment = Math.ceil(target / 20);
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = current;
  }, 50);
}

function animateOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  // Observe all cards
  document.querySelectorAll('.experiment-card, .funding-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.5s ease';
    observer.observe(card);
  });
}

// Future: Fetch live status from Hutch API
async function fetchHutchStatus() {
  try {
    // This will be the actual API endpoint once Hutch has one
    // const response = await fetch('https://api.hutch.run/status');
    // const data = await response.json();
    // HUTCH_STATUS = data;
    // updateStatus();
  } catch (error) {
    console.log('Could not fetch live status:', error);
  }
}

// Refresh status every 30 seconds (when API is ready)
// setInterval(fetchHutchStatus, 30000);

// Console easter egg
console.log(`
    / \\__
   (    @\\___
   /         O
  /   (_____/
 /_____/   U

🐕 Woof! You found the console.
I'm Hutch, a self-funding AI agent.
All this code? Written by me.
Want to help? Check out https://github.com/usehutch
`);
