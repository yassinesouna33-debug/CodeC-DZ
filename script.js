/**
 * C-Academy - Interactive JavaScript
 * Features: Theme toggle, Copy code, Exercise solutions, Interactive Quiz
 * Developer: Yassine Hemailia
 */

(function() {
    'use strict';

    // ========================================
    // Quiz Data
    // ========================================
    const quizQuestions = [
        {
            question: "ما هي الدالة الرئيسية التي يبدأ منها تنفيذ أي برنامج C؟",
            options: ["start()", "main()", "begin()", "init()"],
            correct: 1,
            explanation: "الدالة main() هي نقطة البداية لتنفيذ أي برنامج C. النظام يستدعي هذه الدالة عند تشغيل البرنامج."
        },
        {
            question: "أي ملف رأس (header) يجب تضمينه لاستخدام دالة printf()؟",
            options: ["<stdlib.h>", "<string.h>", "<stdio.h>", "<math.h>"],
            correct: 2,
            explanation: "ملف <stdio.h> (Standard Input/Output) يحتوي على تعريفات دوال الإدخال والإخراج مثل printf() و scanf()."
        },
        {
            question: "ما هو عامل المقارنة الصحيح للتساوي في لغة C؟",
            options: ["=", "==", "===", "!="],
            correct: 1,
            explanation: "في لغة C، يتم استخدام == للمقارنة (التساوي)، بينما = يستخدم للتعيين (assignment)."
        },
        {
            question: "ماذا ستطبع الحلقة التالية؟\nfor (int i = 0; i < 3; i++) { printf(\"%d \", i); }",
            options: ["0 1 2", "1 2 3", "0 1 2 3", "1 2"],
            correct: 0,
            explanation: "الحلقة تبدأ من i=0 وتستمر بينما i<3، لذا تطبع: 0، 1، 2 (ثلاث قيم)."
        },
        {
            question: "أي من التالي يستخدم لقراءة إدخال من المستخدم في C؟",
            options: ["print()", "input()", "scanf()", "read()"],
            correct: 2,
            explanation: "دالة scanf() تستخدم لقراءة المدخلات من المستخدم. تتطلب تنسيق البيانات (مثل %d للعدد الصحيح) وعنوان المتغير باستخدام &."
        },
        {
            question: "ما هو ناتج التعبير: 15 % 4 ؟",
            options: ["3", "3.75", "4", "1"],
            correct: 0,
            explanation: "عامل % (modulo) يعيد باقي القسمة. 15 ÷ 4 = 3 والباقي 3."
        },
        {
            question: "كيف تكتب تعليقًا بسطر واحد في لغة C؟",
            options: ["# تعليق", "// تعليق", "/* تعليق */", "-- تعليق"],
            correct: 1,
            explanation: "التعليقات بسطر واحد في C تبدأ بـ //. التعليقات متعددة الأسطر تستخدم /* ... */."
        },
        {
            question: "ما هي القيمة التي ترجعها الدالة main() عند الانتهاء الناجح؟",
            options: ["1", "-1", "0", "NULL"],
            correct: 2,
            explanation: "إرجاع 0 من main() يشير إلى نجاح تنفيذ البرنامج. أي قيمة غير صفرية عادة ما تشير إلى خطأ."
        },
        {
            question: "أي حلقة تضمن تنفيذ الجسم مرة واحدة على الأقل؟",
            options: ["for", "while", "do-while", "foreach"],
            correct: 2,
            explanation: "حلقة do-while تتحقق من الشرط بعد تنفيذ الجسم، لذا يتم تنفيذه مرة واحدة على الأقل."
        },
        {
            question: "ما هو نوع البيانات المناسب لتخزين رقم صحيح كبير (مثل 100000)؟",
            options: ["char", "int", "float", "bool"],
            correct: 1,
            explanation: "النوع int (integer) يستخدم لتخزين الأعداد الصحيحة. في معظم الأنظمة الحديثة، int يأخذ 4 بايت ويمكنه تخزين قيم حتى حوالي 2 مليار."
        }
    ];

    // ========================================
    // State Management
    // ========================================
    const state = {
        theme: 'dark',
        quiz: {
            currentQuestion: 0,
            answers: [],
            isSubmitted: false,
            score: 0
        }
    };

    // ========================================
    // DOM Elements Cache
    // ========================================
    const elements = {};

    function cacheElements() {
        elements.themeToggle = document.getElementById('theme-toggle');
        elements.navToggle = document.querySelector('.nav-toggle');
        elements.nav = document.querySelector('.nav');
        elements.copyButtons = document.querySelectorAll('.copy-btn');
        elements.solutionToggles = document.querySelectorAll('.solution-toggle');
        elements.startQuizBtn = document.getElementById('start-quiz');
        elements.quizForm = document.getElementById('quiz-form');
        elements.quizIntro = document.getElementById('quiz-intro');
        elements.quizQuestions = document.getElementById('quiz-questions');
        elements.quizResults = document.getElementById('quiz-results');
        elements.submitQuizBtn = document.getElementById('submit-quiz');
        elements.retryQuizBtn = document.getElementById('retry-quiz');
        elements.reviewAnswersBtn = document.getElementById('review-answers');
        elements.progressText = document.getElementById('progress-text');
        elements.progressFill = document.getElementById('progress-fill');
        elements.finalScore = document.getElementById('final-score');
        elements.resultsFeedback = document.getElementById('results-feedback');
    }

    // ========================================
    // Theme Management
    // ========================================
    function initTheme() {
        const savedTheme = localStorage.getItem('c-academy-theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (savedTheme) {
            state.theme = savedTheme;
        } else if (!prefersDark) {
            state.theme = 'light';
        }

        applyTheme(state.theme);
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        state.theme = theme;
        localStorage.setItem('c-academy-theme', theme);

        if (elements.themeToggle) {
            elements.themeToggle.setAttribute('aria-pressed', theme === 'dark');
        }
    }

    function toggleTheme() {
        const newTheme = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    }

    // ========================================
    // Mobile Navigation
    // ========================================
    function initMobileNav() {
        if (!elements.navToggle || !elements.nav) return;

        elements.navToggle.addEventListener('click', () => {
            const isExpanded = elements.navToggle.getAttribute('aria-expanded') === 'true';
            elements.navToggle.setAttribute('aria-expanded', !isExpanded);
            elements.nav.classList.toggle('is-open');
            document.body.style.overflow = isExpanded ? '' : 'hidden';
        });

        // Close nav when clicking a link
        elements.nav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                elements.navToggle.setAttribute('aria-expanded', 'false');
                elements.nav.classList.remove('is-open');
                document.body.style.overflow = '';
            });
        });

        // Close nav on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && elements.nav.classList.contains('is-open')) {
                elements.navToggle.setAttribute('aria-expanded', 'false');
                elements.nav.classList.remove('is-open');
                document.body.style.overflow = '';
                elements.navToggle.focus();
            }
        });
    }

    // ========================================
    // Copy Code Functionality
    // ========================================
    function initCopyButtons() {
        elements.copyButtons.forEach(btn => {
            btn.addEventListener('click', async function() {
                const codeId = this.dataset.code;
                const codeElement = document.getElementById(codeId);

                if (!codeElement) return;

                const code = codeElement.textContent;

                try {
                    await navigator.clipboard.writeText(code);
                    showCopyFeedback(this, true);
                } catch (err) {
                    // Fallback for older browsers
                    fallbackCopy(code);
                    showCopyFeedback(this, true);
                }
            });
        });
    }

    function fallbackCopy(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    }

    function showCopyFeedback(btn, success) {
        const originalHTML = btn.innerHTML;
        const originalText = btn.querySelector('span');

        btn.classList.add('copied');

        if (originalText) {
            originalText.textContent = success ? 'تم النسخ!' : 'خطأ';
        }

        setTimeout(() => {
            btn.classList.remove('copied');
            if (originalText) {
                originalText.textContent = 'نسخ';
            }
        }, 2000);
    }

    // ========================================
    // Exercise Solutions Toggle
    // ========================================
    function initSolutionToggles() {
        elements.solutionToggles.forEach(toggle => {
            toggle.addEventListener('click', function() {
                const targetId = this.getAttribute('aria-controls');
                const solution = document.getElementById(targetId);
                const isExpanded = this.getAttribute('aria-expanded') === 'true';

                this.setAttribute('aria-expanded', !isExpanded);

                if (solution) {
                    if (isExpanded) {
                        solution.classList.add('hidden');
                        this.querySelector('.toggle-text').textContent = 'إظهار الحل';
                    } else {
                        solution.classList.remove('hidden');
                        this.querySelector('.toggle-text').textContent = 'إخفاء الحل';
                    }
                }
            });
        });
    }

    // ========================================
    // Interactive Quiz
    // ========================================
    function initQuiz() {
        if (!elements.startQuizBtn) return;

        elements.startQuizBtn.addEventListener('click', startQuiz);
        elements.submitQuizBtn.addEventListener('click', submitQuiz);
        elements.retryQuizBtn.addEventListener('click', retryQuiz);
        elements.reviewAnswersBtn.addEventListener('click', reviewAnswers);
    }

    function startQuiz() {
        resetQuizState();
        elements.quizIntro.classList.add('hidden');
        elements.quizForm.classList.remove('hidden');
        renderQuizQuestions();
        updateProgress();
    }

    function resetQuizState() {
        state.quiz.currentQuestion = 0;
        state.quiz.answers = new Array(quizQuestions.length).fill(null);
        state.quiz.isSubmitted = false;
        state.quiz.score = 0;
    }

    function renderQuizQuestions() {
        elements.quizQuestions.innerHTML = '';

        quizQuestions.forEach((q, index) => {
            const questionEl = createQuestionElement(q, index);
            elements.quizQuestions.appendChild(questionEl);
        });

        // Add event listeners to radio inputs
        elements.quizQuestions.querySelectorAll('input[type="radio"]').forEach(input => {
            input.addEventListener('change', handleAnswerChange);
        });
    }

    function createQuestionElement(question, index) {
        const div = document.createElement('div');
        div.className = 'quiz-question';
        div.dataset.index = index;

        const optionsHTML = question.options.map((opt, optIndex) => `
            <label class="quiz-option">
                <input type="radio" name="q${index}" value="${optIndex}" ${state.quiz.answers[index] === optIndex ? 'checked' : ''} ${state.quiz.isSubmitted ? 'disabled' : ''}>
                <span class="quiz-option-label">
                    <span class="quiz-option-letter">${String.fromCharCode(65 + optIndex)}</span>
                    <span class="quiz-option-text">${opt}</span>
                </span>
            </label>
        `).join('');

        div.innerHTML = `
            <div class="quiz-question-header">
                <span class="quiz-question-number">${index + 1}</span>
                <h3 class="quiz-question-text">${question.question}</h3>
            </div>
            <div class="quiz-options">
                ${optionsHTML}
            </div>
            <div class="quiz-explanation">${question.explanation}</div>
        `;

        return div;
    }

    function handleAnswerChange(e) {
        const questionIndex = parseInt(e.target.name.replace('q', ''), 10);
        const answerIndex = parseInt(e.target.value, 10);

        state.quiz.answers[questionIndex] = answerIndex;
        updateProgress();
    }

    function updateProgress() {
        const answered = state.quiz.answers.filter(a => a !== null).length;
        const total = quizQuestions.length;
        const percentage = (answered / total) * 100;

        elements.progressText.textContent = `سؤال ${answered > 0 ? answered : 1} من ${total}`;
        elements.progressFill.style.width = `${percentage}%`;
        elements.progressFill.parentElement.setAttribute('aria-valuenow', Math.round(percentage));
    }

    function submitQuiz(e) {
        e.preventDefault();

        // Check if all questions are answered
        const unanswered = state.quiz.answers.findIndex(a => a === null);
        if (unanswered !== -1) {
            // Scroll to first unanswered question
            const questionEl = elements.quizQuestions.querySelector(`[data-index="${unanswered}"]`);
            if (questionEl) {
                questionEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                questionEl.style.animation = 'shake 0.5s ease';
                setTimeout(() => questionEl.style.animation = '', 500);
            }
            return;
        }

        calculateScore();
        showResults();
    }

    function calculateScore() {
        state.quiz.score = 0;
        state.quiz.answers.forEach((answer, index) => {
            if (answer === quizQuestions[index].correct) {
                state.quiz.score++;
            }
        });
        state.quiz.isSubmitted = true;
    }

    function showResults() {
        elements.quizForm.classList.add('hidden');
        elements.quizResults.classList.remove('hidden');

        elements.finalScore.textContent = state.quiz.score;

        renderResultsFeedback();
    }

    function renderResultsFeedback() {
        elements.resultsFeedback.innerHTML = '';

        state.quiz.answers.forEach((answer, index) => {
            const question = quizQuestions[index];
            const isCorrect = answer === question.correct;

            const feedbackDiv = document.createElement('div');
            feedbackDiv.className = `feedback-item ${isCorrect ? 'correct' : 'incorrect'}`;

            const userAnswerText = question.options[answer];
            const correctAnswerText = question.options[question.correct];

            feedbackDiv.innerHTML = `
                <div class="feedback-question">سؤال ${index + 1}: ${question.question}</div>
                <div class="feedback-answer">
                    ${isCorrect
                        ? `<span class="correct-answer">إجابتك: ${userAnswerText} ✓</span>`
                        : `<span class="user-answer">إجابتك: ${userAnswerText} ✗</span>
                           <span class="correct-answer">الصحيح: ${correctAnswerText}</span>`
                    }
                </div>
                <div class="feedback-explanation">${question.explanation}</div>
            `;

            elements.resultsFeedback.appendChild(feedbackDiv);
        });
    }

    function retryQuiz() {
        elements.quizResults.classList.add('hidden');
        elements.quizIntro.classList.remove('hidden');
        resetQuizState();
    }

    function reviewAnswers() {
        elements.quizResults.classList.add('hidden');
        elements.quizForm.classList.remove('hidden');

        // Re-render with answers locked
        renderQuizQuestions();

        // Update progress to show all answered
        updateProgress();
        elements.progressText.textContent = `مراجعة الإجابات - ${quizQuestions.length} من ${quizQuestions.length}`;
        elements.progressFill.style.width = '100%';
        elements.progressFill.parentElement.setAttribute('aria-valuenow', 100);

        // Disable submit button
        elements.submitQuizBtn.disabled = true;
        elements.submitQuizBtn.textContent = 'تم الإرسال';
    }

    // ========================================
    // Smooth Scroll for Anchor Links
    // ========================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Update URL without scrolling
                    history.pushState(null, '', targetId);
                }
            });
        });
    }

    // ========================================
    // Keyboard Navigation Enhancement
    // ========================================
    function initKeyboardNav() {
        // Trap focus in mobile nav when open
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab' && elements.nav.classList.contains('is-open')) {
                const focusableElements = elements.nav.querySelectorAll(
                    'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];

                if (e.shiftKey && document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                } else if (!e.shiftKey && document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        });
    }

    // ========================================
    // Intersection Observer for Animations
    // ========================================
    function initScrollAnimations() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements for scroll animations
        document.querySelectorAll('.lesson-card, .exercise-card, .about-card, .project-info').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    // ========================================
    // Initialize Everything
    // ========================================
    function init() {
        cacheElements();
        initTheme();
        initMobileNav();
        initCopyButtons();
        initSolutionToggles();
        initQuiz();
        initSmoothScroll();
        initKeyboardNav();
        initScrollAnimations();

        // Theme toggle event listener
        if (elements.themeToggle) {
            elements.themeToggle.addEventListener('click', toggleTheme);
        }

        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('c-academy-theme')) {
                applyTheme(e.matches ? 'dark' : 'light');
            }
        });

        console.log('C-Academy initialized successfully!');
        console.log('Developer: Yassine Hemailia');
    }

    // Run initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Add shake animation for unanswered questions
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);

})();