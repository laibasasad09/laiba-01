/* ===============================
   ❤️ VALENTINE WEBSITE MAIN JS
   ============================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ===============================
       🎬 SCREEN ELEMENTS
    =================================*/
    const proposalScreen = document.getElementById("proposal-screen");
    const wishScreen = document.getElementById("wish-screen");
    const giftScreen = document.getElementById("gift-screen");

    const yesBtn = document.getElementById("yes-btn");
    const noBtn = document.getElementById("no-btn");
    const nextBtn = document.getElementById("next-btn");

    const bgMusic = document.getElementById("bgMusic");

    /* ===============================
       ❤️ FLOATING HEARTS BACKGROUND
    =================================*/
    function createFloatingHearts() {
        const heartsContainer = document.querySelector('.hearts-container');
        if (!heartsContainer) return;

        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 10 + 15) + 's';
            heart.style.opacity = Math.random() * 0.5 + 0.3;
            heartsContainer.appendChild(heart);
        }
    }

    /* ===============================
       💘 YES BUTTON
    =================================*/
    if (yesBtn) {
        yesBtn.addEventListener("click", () => {
            proposalScreen.classList.remove("active");
            wishScreen.classList.add("active");

            if (bgMusic) {
                bgMusic.play().catch(() => {});
            }

            createHeartBurst(40);
        });
    }

    /* ===============================
       ➡️ NEXT BUTTON
    =================================*/
    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            wishScreen.classList.remove("active");
            giftScreen.classList.add("active");
        });
    }

    /* ===============================
       😈 NO BUTTON RUN AWAY
    =================================*/
    if (noBtn) {
        noBtn.addEventListener("mouseover", () => {
            const x = Math.random() * (window.innerWidth - 200);
            const y = Math.random() * (window.innerHeight - 100);

            noBtn.style.position = "absolute";
            noBtn.style.left = x + "px";
            noBtn.style.top = y + "px";
        });
    }

    /* ===============================
       💥 HEART BURST ANIMATION
    =================================*/
    function createHeartBurst(count) {
        const container = document.getElementById("heart-burst-container");
        if (!container || !yesBtn) return;

        for (let i = 0; i < count; i++) {
            const heart = document.createElement('div');
            heart.className = 'heart-burst';

            const rect = yesBtn.getBoundingClientRect();
            heart.style.left = rect.left + "px";
            heart.style.top = rect.top + "px";

            container.appendChild(heart);

            setTimeout(() => {
                heart.style.opacity = "0";
            }, 1000);
        }
    }

    /* ===============================
       🎁 GIFT CLICK OPEN MODAL (FIXED)
    =================================*/
    document.querySelectorAll('.gift-card').forEach(card => {
        card.addEventListener('click', function (e) {
            e.preventDefault();
            const giftId = this.getAttribute('data-gift');
            const modal = document.getElementById(`gift${giftId}-modal`);
            if (modal) {
                modal.style.display = "flex";
                document.body.style.overflow = "hidden";
            }
        });
    });

    /* ===============================
       ❌ CLOSE MODAL (FIXED)
    =================================*/
    document.querySelectorAll(".close-modal, .back-to-gifts").forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            const modal = this.closest(".modal");
            if (modal) {
                modal.style.display = "none";
                document.body.style.overflow = "auto";
            }
        });
    });

    /* ===============================
       🔙 BACK TO PROPOSAL
    =================================*/
    const backProposal = document.getElementById("back-to-proposal");
    if (backProposal) {
        backProposal.addEventListener("click", () => {
            giftScreen.classList.remove("active");
            proposalScreen.classList.add("active");
        });
    }

    /* ===============================
       💌 GIFT 2: LOVE LETTER (FIXED)
    =================================*/
    const gift2Card = document.querySelector('.gift-card[data-gift="2"]');
    const gift2Modal = document.getElementById("gift2-modal");

    if (gift2Card && gift2Modal) {
        gift2Card.addEventListener("click", function (e) {
            e.preventDefault();
            gift2Modal.style.display = "flex";
            document.body.style.overflow = "hidden";

            const letterPaper = gift2Modal.querySelector(".letter-paper");
            if (letterPaper) {
                letterPaper.style.opacity = "0";
                setTimeout(() => {
                    letterPaper.style.transition = "opacity 0.5s ease";
                    letterPaper.style.opacity = "1";
                }, 100);
            }
        });
    }

    /* ===============================
       🖼️ GIFT 3: SINGLE IMAGE MODAL (FIXED & COMPLETE)
    =================================*/
    const imageConfig = {
        imageSrc: 'assets/your-special-image.jpg', // CHANGE THIS
        caption: 'Every moment with you is a beautiful memory I cherish forever. ❤️',
        altText: 'Romantic memory with my Valentine'
    };

    const gift3Card = document.querySelector('.gift-card[data-gift="3"]');
    const gift3Modal = document.getElementById('gift3-modal');

    function initializeImage() {
        const imageElement = document.getElementById('valentine-single-image');
        const captionElement = document.getElementById('image-caption-single');
        
        if (imageElement) {
            imageElement.src = imageConfig.imageSrc;
            imageElement.alt = imageConfig.altText;
            
            imageElement.classList.add('loading');
            
            imageElement.addEventListener('load', function() {
                this.classList.remove('loading');
                this.classList.add('loaded');
            });
            
            imageElement.addEventListener('error', function() {
                this.src = 'https://via.placeholder.com/600x400/ff6b8b/ffffff?text=❤️+Our+Memory';
                this.alt = 'Placeholder image';
                this.classList.remove('loading');
                this.classList.add('loaded');
            });
        }
        
        if (captionElement) {
            captionElement.textContent = imageConfig.caption;
        }
    }

    if (gift3Card && gift3Modal) {
        gift3Card.addEventListener('click', function(e) {
            e.preventDefault();
            gift3Modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            initializeImage();
            
            const imageFrame = gift3Modal.querySelector('.image-frame-single');
            if (imageFrame) {
                imageFrame.style.opacity = '0';
                imageFrame.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    imageFrame.style.transition = 'all 0.4s ease';
                    imageFrame.style.opacity = '1';
                    imageFrame.style.transform = 'scale(1)';
                }, 50);
            }
        });
    }

    /* ===============================
       🧠 GIFT 1: QUIZ (FIXED & COMPLETE)
    =================================*/
    const gift1Card = document.querySelector('.gift-card[data-gift="1"]');
    const gift1Modal = document.getElementById('gift1-modal');

    // Quiz State
    let currentQuestion = 1;
    const totalQuestions = 4;

    function showQuestion(questionNum) {
        document.querySelectorAll('#gift1-modal .question-container').forEach(q => {
            q.style.display = 'none';
        });
        
        const currentQ = document.querySelector(`#gift1-modal .question-container[data-question="${questionNum}"]`);
        if (currentQ) {
            currentQ.style.display = 'block';
        }
        
        document.getElementById('current-question').textContent = questionNum;
        
        const progressFill = document.querySelector('#gift1-modal .progress-fill');
        if (progressFill) {
            progressFill.style.width = `${(questionNum / totalQuestions) * 100}%`;
        }
        
        const prevBtn = document.getElementById('prev-question');
        const nextBtn = document.getElementById('next-question');
        
        if (prevBtn) {
            prevBtn.disabled = questionNum === 1;
        }
        
        if (nextBtn) {
            nextBtn.disabled = questionNum === totalQuestions;
        }
    }

    function resetQuiz() {
        currentQuestion = 1;
        showQuestion(1);
        
        document.querySelectorAll('#gift1-modal input[type="radio"]').forEach(radio => {
            radio.checked = false;
        });
        
        const response = document.getElementById('quiz-response');
        if (response) response.classList.add('hidden');
        
        const nav = document.querySelector('#gift1-modal .quiz-navigation');
        if (nav) nav.style.display = 'flex';
    }

    function showQuizAlert(message) {
        const alertDiv = document.createElement('div');
        alertDiv.className = 'quiz-alert';
        alertDiv.innerHTML = `
            <div class="quiz-alert-content">
                <span class="quiz-alert-close">&times;</span>
                <p>${message}</p>
            </div>
        `;
        
        document.body.appendChild(alertDiv);
        
        const closeBtn = alertDiv.querySelector('.quiz-alert-close');
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(alertDiv);
        });
        
        setTimeout(() => {
            if (alertDiv.parentNode) {
                document.body.removeChild(alertDiv);
            }
        }, 4000);
    }

    function showQuizResults(answers) {
        document.querySelectorAll('#gift1-modal .question-container').forEach(q => {
            q.style.display = 'none';
        });
        
        document.querySelector('#gift1-modal .quiz-navigation').style.display = 'none';
        document.querySelector('#gift1-modal .quiz-progress').style.display = 'none';
        
        const responseDiv = document.getElementById('quiz-response');
        if (responseDiv) {
            responseDiv.classList.remove('hidden');
            
            const summaryDiv = document.getElementById('answers-summary');
            if (summaryDiv) {
                summaryDiv.innerHTML = `
                    <div class="answer-summary">
                        <p><strong>Question 1:</strong> ${answers.q1 || 'Not answered'}</p>
                        <p><strong>Question 2:</strong> ${answers.q2 || 'Not answered'}</p>
                        <p><strong>Question 3:</strong> ${answers.q3 || 'Not answered'}</p>
                        <p><strong>Question 4:</strong> ${answers.q4 || 'Not answered'}</p>
                    </div>
                `;
            }
        }
    }

    if (gift1Card && gift1Modal) {
        gift1Card.addEventListener('click', function(e) {
            e.preventDefault();
            gift1Modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            resetQuiz();
        });
    }

    // Previous Question Button
    const prevQuestionBtn = document.getElementById('prev-question');
    if (prevQuestionBtn) {
        prevQuestionBtn.addEventListener('click', function() {
            if (currentQuestion > 1) {
                currentQuestion--;
                showQuestion(currentQuestion);
            }
        });
    }

    // Next Question Button
    const nextQuestionBtn = document.getElementById('next-question');
    if (nextQuestionBtn) {
        nextQuestionBtn.addEventListener('click', function() {
            if (currentQuestion < totalQuestions) {
                currentQuestion++;
                showQuestion(currentQuestion);
            }
        });
    }

    // Submit Quiz Button
    const submitQuizBtn = document.getElementById('submit-quiz');
    if (submitQuizBtn) {
        submitQuizBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            let allAnswered = true;
            const answers = {};
            
            for (let i = 1; i <= totalQuestions; i++) {
                const selected = document.querySelector(`#gift1-modal input[name="q${i}"]:checked`);
                if (selected) {
                    answers[`q${i}`] = selected.value;
                } else {
                    allAnswered = false;
                    break;
                }
            }
            
            if (!allAnswered) {
                showQuizAlert('Please answer all questions before submitting! 💖');
                return;
            }
            
            // Check for "Nothing" option in Question 4
            const nothingSelected = document.querySelector('#gift1-modal input[name="q4"]:checked');
            if (nothingSelected && nothingSelected.value === 'nothing') {
                showQuizAlert("You can't select this option because you love your wife sooo much 😘❤️");
                nothingSelected.checked = false;
                return;
            }
            
            showQuizResults(answers);
        });
    }

    /* ===============================
       🎬 VIDEO PLAYER (FIXED)
    =================================*/
    const video = document.getElementById('valentine-video');
    const overlay = document.getElementById('video-overlay');
    const playPauseBtn = document.getElementById('play-pause');
    const muteBtn = document.getElementById('mute-video');
    const fullscreenBtn = document.getElementById('fullscreen');

    if (video && overlay) {
        overlay.addEventListener('click', () => {
            video.play();
            overlay.classList.add('hidden');
            if (playPauseBtn) {
                playPauseBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
            }
        });
    }

    if (video && playPauseBtn) {
        playPauseBtn.addEventListener('click', () => {
            if (video.paused) {
                video.play();
                playPauseBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
                if (overlay) overlay.classList.add('hidden');
            } else {
                video.pause();
                playPauseBtn.innerHTML = '<i class="fas fa-play"></i> Play';
            }
        });
    }

    if (video && muteBtn) {
        muteBtn.addEventListener('click', () => {
            video.muted = !video.muted;
            muteBtn.innerHTML = video.muted ? 
                '<i class="fas fa-volume-mute"></i> Unmute' : 
                '<i class="fas fa-volume-up"></i> Mute';
        });
    }

    if (video && fullscreenBtn) {
        fullscreenBtn.addEventListener('click', () => {
            if (video.requestFullscreen) {
                video.requestFullscreen();
            } else if (video.webkitRequestFullscreen) {
                video.webkitRequestFullscreen();
            } else if (video.msRequestFullscreen) {
                video.msRequestFullscreen();
            }
        });
    }

    /* ===============================
       🔊 MUSIC TOGGLE (FIXED)
    =================================*/
    const musicToggle = document.getElementById("music-toggle");

    if (musicToggle && bgMusic) {
        musicToggle.addEventListener("click", () => {
            if (bgMusic.paused) {
                bgMusic.play();
                musicToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
            } else {
                bgMusic.pause();
                musicToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
            }
        });
    }

    /* ===============================
       🚀 INIT ON LOAD
    =================================*/
    createFloatingHearts();

    // Remove any duplicate event listeners
    const closeModalElements = document.querySelectorAll(".close-modal, .back-to-gifts");
    closeModalElements.forEach(btn => {
        btn.removeEventListener('click', function() {});
    });

});