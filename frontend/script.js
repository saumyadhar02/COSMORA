// DOM elements
const landing = document.getElementById('landing');
const enterBtn = document.getElementById('enter-btn');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const loginBtn = document.getElementById('login-btn');
const pointsDisplay = document.getElementById('points-display');
const modal = document.getElementById('login-modal');
const loginForm = document.getElementById('login-form');
const signupLink = document.getElementById('signup-link');
const contentDisplay = document.getElementById('content-display');
const topicCards = document.querySelectorAll('.topic-card');
const exploreBtns = document.querySelectorAll('.explore-btn');

// Interactive + game elements
const triviaModal = document.getElementById('trivia-modal');
const triviaContent = document.getElementById('trivia-content');
const nextTriviaBtn = document.getElementById('next-trivia');
const triviaScoreEl = document.getElementById('trivia-score');

const starGameModal = document.getElementById('star-game-modal');
const starGameArea = document.getElementById('star-game-area');
const starGameScoreEl = document.getElementById('star-game-score');
const starGameTimeEl = document.getElementById('star-game-time');
const startStarGameBtn = document.getElementById('start-star-game');

const interactiveButtons = document.querySelectorAll('[data-action]');

// Points system
let userPoints = parseInt(localStorage.getItem('cosmoraPoints')) || 0;
updatePointsDisplay();

// Landing star effect
let landingStarsInterval = null;
let landingActive = true;

function spawnLandingStar() {
    if (!landingActive) return;
    const container = document.querySelector('.shooting-stars');
    if (!container) return;

    const star = document.createElement('div');
    star.className = 'landing-star';
    star.style.left = `${Math.random() * 90 + 5}%`;
    star.style.top = `${Math.random() * 30 + 10}%`;

    container.appendChild(star);
    star.addEventListener('animationend', () => star.remove());
}

function startLandingStars() {
    landingStarsInterval = setInterval(spawnLandingStar, 450);
}

function stopLandingStars() {
    landingActive = false;
    clearInterval(landingStarsInterval);
    landingStarsInterval = null;
}

// Content data for topics
const topicContent = {
    'big-bang': {
        title: 'The Big Bang Theory',
        content: `
            <h3>The Birth of Our Universe</h3>
            <p>The Big Bang theory describes how the universe expanded from an initial state of high density and temperature. It is the prevailing cosmological model explaining the evolution of the observable universe.</p>
            <h4>Key Concepts:</h4>
            <ul>
                <li><strong>Inflation:</strong> Rapid expansion in the early universe</li>
                <li><strong>Cosmic Microwave Background:</strong> Afterglow of the Big Bang</li>
                <li><strong>Nucleosynthesis:</strong> Formation of light elements</li>
            </ul>
            <p>Evidence for the Big Bang includes the expansion of the universe, the cosmic microwave background radiation, and the abundance of light elements.</p>
        `
    },
    'black-holes': {
        title: 'Black Holes',
        content: `
            <h3>The Ultimate Cosmic Vacuum Cleaners</h3>
            <p>Black holes are regions in spacetime where gravity is so strong that nothing, not even light, can escape from them. They are formed when massive stars collapse under their own gravity.</p>
            <h4>Types of Black Holes:</h4>
            <ul>
                <li><strong>Stellar Black Holes:</strong> Formed from collapsed stars</li>
                <li><strong>Supermassive Black Holes:</strong> Found at galaxy centers</li>
                <li><strong>Primordial Black Holes:</strong> Hypothetical tiny black holes</li>
            </ul>
            <p>The event horizon is the boundary beyond which nothing can return. Inside lies the singularity, where our current understanding of physics breaks down.</p>
        `
    },
    'dark-matter': {
        title: 'Dark Matter',
        content: `
            <h3>The Invisible Matter of the Universe</h3>
            <p>Dark matter is a form of matter that doesn't interact with electromagnetic radiation, making it invisible to telescopes. It makes up about 27% of the universe's mass-energy content.</p>
            <h4>Evidence for Dark Matter:</h4>
            <ul>
                <li><strong>Galaxy Rotation Curves:</strong> Galaxies rotate faster than expected</li>
                <li><strong>Gravitational Lensing:</strong> Bending of light by unseen mass</li>
                <li><strong>Cosmic Microwave Background:</strong> Fluctuations in the CMB</li>
            </ul>
            <p>While we know dark matter exists through its gravitational effects, its exact nature remains one of physics' greatest mysteries.</p>
        `
    },
    'dark-energy': {
        title: 'Dark Energy',
        content: `
            <h3>The Accelerating Universe</h3>
            <p>Dark energy is the name given to the unknown force that causes the expansion of the universe to accelerate. It makes up about 68% of the total energy in the cosmos.</p>
            <h4>How We Know It Exists:</h4>
            <ul>
                <li><strong>Supernova Observations:</strong> Distant supernovae appear fainter than expected</li>
                <li><strong>Cosmic Microwave Background:</strong> Patterns in the early universe</li>
                <li><strong>Large Scale Structure:</strong> The way galaxies cluster over time</li>
            </ul>
            <p>Dark energy is one of the biggest mysteries in modern physics, and unlocking it could reshape our understanding of space and time.</p>
        `
    },
    'boltzmann-brain': {
        title: 'Boltzmann Brain',
        content: `
            <h3>When Random Fluctuations Become Conscious</h3>
            <p>The Boltzmann Brain thought experiment suggests that in a universe with enough time, random fluctuations could produce a self-aware entity that falsely believes it is part of an ordered cosmos.</p>
            <h4>Why It Matters:</h4>
            <ul>
                <li><strong>Probability:</strong> Random fluctuations in a high-entropy universe might create a conscious mind</li>
                <li><strong>Philosophical Puzzle:</strong> If Boltzmann Brains are more likely than ordered observers, what does that mean for our assumptions about reality?</li>
                <li><strong>Cosmological Implications:</strong> Some models avoid this paradox by ensuring a low-entropy start</li>
            </ul>
            <p>It is an unsettling idea: could you be a brain that just popped into existence, complete with false memories?</p>
        `
    },
    'fermi-paradox': {
        title: 'Fermi Paradox',
        content: `
            <h3>Where Is Everyone?</h3>
            <p>The Fermi Paradox points out a contradiction: our galaxy should be teeming with life, yet we have no clear evidence of extraterrestrials.</p>
            <h4>Possible Explanations:</h4>
            <ul>
                <li><strong>Rare Earth:</strong> Complex life is extremely rare</li>
                <li><strong>Great Filters:</strong> Civilizations may destroy themselves</li>
                <li><strong>Zoo Hypothesis:</strong> Aliens observe us from afar</li>
                <li><strong>We’re Too Early:</strong> The universe is still young for life of our type</li>
            </ul>
            <p>The Fermi Paradox invites questions about technology, communication, and the future of intelligent life.</p>
        `
    },
    'quantum-physics': {
        title: 'Quantum Physics',
        content: `
            <h3>The Strange World of the Very Small</h3>
            <p>Quantum physics describes the behavior of matter and energy at the smallest scales. It reveals that particles can exist in multiple states simultaneously and that measurement affects the system being observed.</p>
            <h4>Key Principles:</h4>
            <ul>
                <li><strong>Superposition:</strong> Particles can be in multiple states at once</li>
                <li><strong>Entanglement:</strong> Particles can be linked across distances</li>
                <li><strong>Uncertainty Principle:</strong> Can't know both position and momentum precisely</li>
            </ul>
            <p>Quantum mechanics has led to technologies like lasers, transistors, and MRI machines.</p>
        `
    },
    'string-theory': {
        title: 'String Theory',
        content: `
            <h3>The Theory of Everything</h3>
            <p>String theory proposes that the fundamental constituents of the universe are tiny, vibrating strings rather than point-like particles. It attempts to unify quantum mechanics and general relativity.</p>
            <h4>Key Features:</h4>
            <ul>
                <li><strong>Extra Dimensions:</strong> Universe may have more than 4 dimensions</li>
                <li><strong>Supersymmetry:</strong> Each particle has a superpartner</li>
                <li><strong>M-Theory:</strong> 11-dimensional theory unifying string theories</li>
            </ul>
            <p>While mathematically elegant, string theory remains unproven and controversial in the physics community.</p>
        `
    },
    'multiverse': {
        title: 'The Multiverse Theory',
        content: `
            <h3>Parallel Universes and Beyond</h3>
            <p>The multiverse hypothesis suggests that our universe is just one of many universes that exist. These parallel universes might have different physical laws, constants, or dimensions.</p>
            <h4>Types of Multiverses:</h4>
            <ul>
                <li><strong>Level 1:</strong> Beyond our cosmic horizon</li>
                <li><strong>Level 2:</strong> Bubble universes in eternal inflation</li>
                <li><strong>Level 3:</strong> Many-worlds interpretation of quantum mechanics</li>
                <li><strong>Level 4:</strong> Different mathematical structures</li>
            </ul>
            <p>The multiverse remains speculative, but it could explain why our universe's constants are finely tuned for life.</p>
        `
    }
};

// Cosmic facts and quotes
const cosmicFacts = [
    {
        type: 'fact',
        content: "The universe is 13.8 billion years old, but we can see light from objects up to 46.5 billion light-years away due to cosmic expansion.",
        source: "Hubble Space Telescope observations"
    },
    {
        type: 'quote',
        content: "The most beautiful thing we can experience is the mysterious. It is the source of all true art and science.",
        source: "Albert Einstein"
    },
    {
        type: 'fact',
        content: "A teaspoon of neutron star material would weigh about 10 million tons on Earth.",
        source: "Neutron star physics"
    },
    {
        type: 'quote',
        content: "Look up at the stars and not down at your feet. Try to make sense of what you see, and wonder about what makes the universe exist.",
        source: "Stephen Hawking"
    },
    {
        type: 'fact',
        content: "The Milky Way galaxy contains between 100-400 billion stars, and we're just one of them.",
        source: "Astronomical surveys"
    },
    {
        type: 'quote',
        content: "The universe is not only stranger than we imagine, it is stranger than we can imagine.",
        source: "Sir Arthur Eddington"
    },
    {
        type: 'fact',
        content: "Dark energy makes up 68% of the universe, but we don't know what it is.",
        source: "Cosmological observations"
    },
    {
        type: 'quote',
        content: "Science progresses best when observations force us to alter our preconceptions.",
        source: "Vera Rubin"
    },
    {
        type: 'fact',
        content: "The largest known structure in the universe is the Hercules-Corona Borealis Great Wall, spanning 10 billion light-years.",
        source: "Cosmic structure surveys"
    },
    {
        type: 'quote',
        content: "The important thing is not to stop questioning. Curiosity has its own reason for existing.",
        source: "Albert Einstein"
    }
];

// Event listeners
searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

loginBtn.addEventListener('click', () => openModal(modal));
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal(modal);
    }
});

loginForm.addEventListener('submit', handleLogin);
signupLink.addEventListener('click', handleSignup);

enterBtn.addEventListener('click', () => {
    hideLanding();
});

// Automatically hide landing after a few seconds
window.addEventListener('load', () => {
    startLandingStars();
    setTimeout(hideLanding, 4200);
});

interactiveButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        if (action === 'trivia') {
            openModal(triviaModal);
            startTrivia();
        }
        if (action === 'star-game') {
            openModal(starGameModal);
        }
    });
    btn.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            btn.click();
        }
    });
});

nextTriviaBtn.addEventListener('click', () => {
    startTrivia();
});

startStarGameBtn.addEventListener('click', () => {
    startStarGame();
});

topicCards.forEach(card => {
    card.addEventListener('click', () => {
        const topic = card.dataset.topic;
        displayTopicContent(topic);
        awardPoints(10);
    });
});

exploreBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const topic = btn.closest('.topic-card').dataset.topic;
        displayTopicContent(topic);
        awardPoints(10);
    });
});

// Functions
function performSearch() {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) return;

    // Simple search implementation
    const matchingTopics = Object.keys(topicContent).filter(topic =>
        topicContent[topic].title.toLowerCase().includes(query) ||
        topicContent[topic].content.toLowerCase().includes(query)
    );

    if (matchingTopics.length > 0) {
        displayTopicContent(matchingTopics[0]);
        awardPoints(5); // Bonus points for search
    } else {
        contentDisplay.innerHTML = `
            <div class="content-placeholder">
                <h3>No results found for "${query}"</h3>
                <p>Try searching for topics like "Big Bang", "Black Holes", "Dark Matter", etc.</p>
            </div>
        `;
    }
}

function displayTopicContent(topic) {
    const content = topicContent[topic];
    if (!content) return;

    const { average, count } = getRatingStats(topic);
    const comments = getComments(topic);

    contentDisplay.innerHTML = `
        <div class="topic-content" role="region" aria-labelledby="topic-title">
            <div class="cosmic-rocket" id="cosmic-rocket" role="button" tabindex="0" aria-label="Click for cosmic fact" title="Click for a cosmic fact or quote!">
                🚀
            </div>
            <h2 id="topic-title">${content.title}</h2>
            ${content.content}

            <section class="rating-section" aria-label="Rating">
                <div class="rating-header">
                    <span class="rating-title">Rate this topic</span>
                    <span class="rating-average" aria-live="polite">Average: ${average.toFixed(1)} / 5 (${count} ratings)</span>
                </div>
                <div class="rating-stars" data-topic="${topic}" role="radiogroup" aria-label="Rating stars">
                    ${generateRatingStars(average)}
                </div>
            </section>

            <section class="comments-section" aria-label="Comments">
                <h4>Comments</h4>
                <div class="comments-list" aria-live="polite">
                    ${renderCommentsHtml(comments)}
                </div>
                <form class="comment-form" data-topic="${topic}">
                    <label>
                        Name
                        <input type="text" name="name" required placeholder="Your name" />
                    </label>
                    <label>
                        Comment
                        <textarea name="text" required placeholder="Share your thoughts..."></textarea>
                    </label>
                    <button type="submit" class="explore-btn">Post comment</button>
                </form>
            </section>

            <div class="topic-actions">
                <button class="explore-btn" onclick="awardPoints(5)">Mark as Read (+5 points)</button>
            </div>
        </div>
    `;

    attachCommentHandlers(topic);
    attachRatingHandlers(topic);

    // Add rocket click handler
    const rocket = document.getElementById('cosmic-rocket');
    if (rocket) {
        rocket.addEventListener('click', showCosmicFact);
        rocket.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') showCosmicFact();
        });
    }

    // Smooth scroll to content
    contentDisplay.scrollIntoView({ behavior: 'smooth' });
}

function getStorageKey(topic) {
    return `cosmora_topic_${topic}`;
}

function getTopicData(topic) {
    const raw = localStorage.getItem(getStorageKey(topic));
    if (!raw) return { comments: [], rating: { total: 0, count: 0 } };
    try {
        return JSON.parse(raw);
    } catch {
        return { comments: [], rating: { total: 0, count: 0 } };
    }
}

function setTopicData(topic, data) {
    localStorage.setItem(getStorageKey(topic), JSON.stringify(data));
}

function getComments(topic) {
    return getTopicData(topic).comments || [];
}

function getRatingStats(topic) {
    const { rating } = getTopicData(topic);
    const count = rating?.count || 0;
    const average = count ? (rating.total / count) : 0;
    return { average, count };
}

function addComment(topic, name, text) {
    const data = getTopicData(topic);
    const comment = {
        name,
        text,
        time: new Date().toISOString(),
    };
    data.comments = [comment, ...(data.comments || [])];
    setTopicData(topic, data);
    return data.comments;
}

function addRating(topic, value) {
    const data = getTopicData(topic);
    if (!data.rating) data.rating = { total: 0, count: 0 };
    data.rating.total += value;
    data.rating.count += 1;
    setTopicData(topic, data);
    return getRatingStats(topic);
}

function generateRatingStars(average) {
    const rounded = Math.round(average);
    return [1, 2, 3, 4, 5]
        .map((value) => {
            const filled = value <= rounded;
            return `<button type="button" class="star" data-value="${value}" role="radio" aria-checked="${filled}" aria-label="${value} star${value === 1 ? '' : 's'}">
                        ${filled ? '★' : '☆'}
                    </button>`;
        })
        .join('');
}

function renderCommentsHtml(comments) {
    if (!comments || comments.length === 0) {
        return '<p class="empty">No comments yet. Be the first to share your view!</p>';
    }
    return comments
        .map(
            (comment) => `
                <div class="comment">
                    <div class="comment-header">
                        <span class="comment-name">${escapeHtml(comment.name)}</span>
                        <span class="comment-time">${new Date(comment.time).toLocaleString()}</span>
                    </div>
                    <p class="comment-text">${escapeHtml(comment.text)}</p>
                </div>
            `
        )
        .join('');
}

function escapeHtml(value) {
    const div = document.createElement('div');
    div.textContent = value;
    return div.innerHTML;
}

function attachCommentHandlers(topic) {
    const form = contentDisplay.querySelector('.comment-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const name = formData.get('name').trim();
        const text = formData.get('text').trim();

        if (!name || !text) return;

        const comments = addComment(topic, name, text);
        const list = contentDisplay.querySelector('.comments-list');
        if (list) list.innerHTML = renderCommentsHtml(comments);

        form.reset();
        awardPoints(3); // small bonus for commenting
    });
}

function attachRatingHandlers(topic) {
    const stars = contentDisplay.querySelectorAll('.rating-stars .star');
    stars.forEach((star) => {
        star.addEventListener('click', () => {
            const value = Number(star.dataset.value);
            const { average, count } = addRating(topic, value);
            updateRatingUI(average, count);
            awardPoints(2); // bonus for rating
        });
    });
}

function updateRatingUI(average, count) {
    const avgEl = contentDisplay.querySelector('.rating-average');
    const starGroup = contentDisplay.querySelector('.rating-stars');
    if (avgEl) avgEl.textContent = `Average: ${average.toFixed(1)} / 5 (${count} ratings)`;
    if (starGroup) {
        starGroup.innerHTML = generateRatingStars(average);
        attachRatingHandlers(starGroup.dataset.topic);
    }
}

// Cosmic rocket fact popup
function showCosmicFact() {
    const randomFact = cosmicFacts[Math.floor(Math.random() * cosmicFacts.length)];
    
    // Create popup
    const popup = document.createElement('div');
    popup.className = 'cosmic-fact-popup';
    popup.innerHTML = `
        <div class="cosmic-fact-content">
            <span class="cosmic-fact-close" role="button" tabindex="0" aria-label="Close fact popup">&times;</span>
            <div class="cosmic-fact-icon">${randomFact.type === 'quote' ? '💭' : '🔭'}</div>
            <h3>${randomFact.type === 'quote' ? 'Inspiring Quote' : 'Cosmic Fact'}</h3>
            <p class="cosmic-fact-text">"${randomFact.content}"</p>
            <p class="cosmic-fact-source">— ${randomFact.source}</p>
        </div>
    `;
    
    document.body.appendChild(popup);
    
    // Add close functionality
    const closeBtn = popup.querySelector('.cosmic-fact-close');
    closeBtn.addEventListener('click', () => document.body.removeChild(popup));
    closeBtn.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') document.body.removeChild(popup);
    });
    
    // Close on background click
    popup.addEventListener('click', (e) => {
        if (e.target === popup) document.body.removeChild(popup);
    });
    
    // Award points for discovering fact
    awardPoints(2);
    
    // Auto-close after 8 seconds
    setTimeout(() => {
        if (document.body.contains(popup)) {
            document.body.removeChild(popup);
        }
    }, 8000);
}

// Trivia quiz logic
const triviaQuestions = [
    {
        question: 'Which phenomenon provides evidence for the Big Bang theory?',
        options: ['Cosmic Microwave Background', 'Gravity waves', 'Black hole evaporation', 'Solar wind'],
        answer: 0,
    },
    {
        question: 'What is the term for the point of no return around a black hole?',
        options: ['Event horizon', 'Singularity', 'Photon sphere', 'Ergosphere'],
        answer: 0,
    },
    {
        question: 'What does dark matter primarily interact with?',
        options: ['Gravity', 'Electromagnetism', 'Strong nuclear force', 'Weak nuclear force'],
        answer: 0,
    },
    {
        question: 'Which theory suggests that the universe might be one of many?',
        options: ['Steady State', 'Multiverse', 'Inflation', 'String Theory'],
        answer: 1,
    },
    {
        question: 'What does the Fermi Paradox question?',
        options: ['Why stars burn out', 'Where all the aliens are', 'How galaxies rotate', 'Why the universe is expanding'],
        answer: 1,
    }
];

let triviaScore = 0;
let currentTriviaIndex = 0;

function startTrivia() {
    triviaScore = 0;
    currentTriviaIndex = Math.floor(Math.random() * triviaQuestions.length);
    triviaScoreEl.textContent = `Score: ${triviaScore}`;
    renderTriviaQuestion();
}

function renderTriviaQuestion() {
    const question = triviaQuestions[currentTriviaIndex];
    if (!question) return;

    triviaContent.innerHTML = `
        <p class="trivia-question">${question.question}</p>
        <div class="trivia-options">
            ${question.options
                .map(
                    (option, idx) =>
                        `<div class="trivia-option" data-index="${idx}" role="button" tabindex="0" aria-label="Answer: ${option}">${option}</div>`
                )
                .join('')}
        </div>
    `;

    const optionEls = triviaContent.querySelectorAll('.trivia-option');
    optionEls.forEach((opt) => {
        opt.addEventListener('click', () => handleTriviaAnswer(Number(opt.dataset.index)));
        opt.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleTriviaAnswer(Number(opt.dataset.index));
        });
    });
}

function handleTriviaAnswer(selected) {
    const question = triviaQuestions[currentTriviaIndex];
    const optionEls = triviaContent.querySelectorAll('.trivia-option');
    optionEls.forEach((opt) => {
        const idx = Number(opt.dataset.index);
        if (idx === question.answer) {
            opt.classList.add('correct');
        } else if (idx === selected) {
            opt.classList.add('wrong');
        }
        opt.setAttribute('aria-disabled', 'true');
    });

    if (selected === question.answer) {
        triviaScore += 10;
        awardPoints(10);
    }

    triviaScoreEl.textContent = `Score: ${triviaScore}`;
}

// Star catcher game logic
let starGameScore = 0;
let starGameTime = 30;
let starGameInterval = null;
let starGameTimer = null;

function startStarGame() {
    starGameScore = 0;
    starGameTime = 30;
    starGameScoreEl.textContent = `Score: ${starGameScore}`;
    starGameTimeEl.textContent = `Time: ${starGameTime}s`;
    starGameArea.innerHTML = '';

    starGameInterval = setInterval(createStar, 750);
    starGameTimer = setInterval(() => {
        starGameTime -= 1;
        starGameTimeEl.textContent = `Time: ${starGameTime}s`;
        if (starGameTime <= 0) {
            stopStarGame();
        }
    }, 1000);
}

function stopStarGame() {
    clearInterval(starGameInterval);
    clearInterval(starGameTimer);
    starGameInterval = null;
    starGameTimer = null;

    const endMessage = document.createElement('div');
    endMessage.className = 'star-game-end';
    endMessage.innerHTML = `<p>Game over! Your score is ${starGameScore}.</p>`;
    starGameArea.appendChild(endMessage);
}

function createStar() {
    const star = document.createElement('div');
    star.className = 'star-game-star';
    const left = Math.random() * 90;
    star.style.left = `${left}%`;
    star.style.top = '-30px';

    star.addEventListener('click', () => {
        starGameScore += 5;
        awardPoints(5);
        starGameScoreEl.textContent = `Score: ${starGameScore}`;
        star.remove();
    });

    starGameArea.appendChild(star);

    const duration = 3000 + Math.random() * 2000;
    star.animate([
        { transform: 'translateY(0)', opacity: 1 },
        { transform: 'translateY(320px)', opacity: 0 }
    ], {
        duration,
        easing: 'linear'
    }).onfinish = () => {
        star.remove();
    };
}

function hideLanding() {
    if (!landing) return;
    stopLandingStars();
    landing.classList.add('hidden');
    setTimeout(() => {
        landing.style.display = 'none';
    }, 900);
}

function awardPoints(points) {
    userPoints += points;
    updatePointsDisplay();
    localStorage.setItem('cosmoraPoints', userPoints);

    // Show points animation
    showPointsAnimation(points);
}

function updatePointsDisplay() {
    pointsDisplay.textContent = `Points: ${userPoints}`;
}

function showPointsAnimation(points) {
    const animation = document.createElement('div');
    animation.textContent = `+${points}`;
    animation.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #ffd700;
        font-size: 2rem;
        font-weight: bold;
        pointer-events: none;
        z-index: 1001;
        animation: fadeUp 2s ease-out forwards;
    `;
    document.body.appendChild(animation);

    setTimeout(() => {
        document.body.removeChild(animation);
    }, 2000);
}

function openModal(el) {
    if (!el) return;
    el.style.display = 'block';
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeModal(el) {
    if (!el) return;
    el.style.display = 'none';
    el.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
}

// Close buttons for modal dialogs
const closeButtons = document.querySelectorAll('[data-close]');
closeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const modalType = btn.dataset.close;
        if (modalType === 'trivia') closeModal(triviaModal);
        if (modalType === 'star') {
            stopStarGame();
            closeModal(starGameModal);
        }
        if (modalType === 'login') closeModal(modal);
    });
});

function handleLogin(e) {
    e.preventDefault();
    // Simple login simulation
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;

    if (email && password) {
        alert('Login successful! Welcome to COSMORA.');
        closeModal(modal);
        loginBtn.textContent = 'Logged In';
        loginBtn.disabled = true;
    } else {
        alert('Please fill in all fields.');
    }
}

function handleSignup() {
    alert('Signup functionality coming soon! For now, use any email and password to login.');
}

// Add some interactive effects
document.addEventListener('DOMContentLoaded', () => {
    // Add parallax effect to stars
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const stars = document.querySelector('.stars');
        stars.style.transform = `translateY(${scrolled * 0.5}px)`;
    });

    // Add hover effects to topic cards
    topicCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// CSS animation for points
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeUp {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -100%) scale(1.5);
        }
    }
`;
document.head.appendChild(style);