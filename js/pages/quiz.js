// Logika Kuis — ADAPTIV

document.addEventListener('DOMContentLoaded', () => {
  // Data 10 Soal Kuis (Simulasi hasil generate dari dokumen)
  const quizData = [
    {
      question: "Apa fungsi utama dari Sistem Operasi?",
      options: [
        "Menghubungkan hardware dengan software aplikasi",
        "Membuat dokumen teks",
        "Mengedit video resolusi tinggi",
        "Menghapus virus secara otomatis"
      ],
      correct: 0
    },
    {
      question: "Manakah yang merupakan komponen inti dari sistem operasi?",
      options: [
        "Compiler",
        "Kernel",
        "Web Browser",
        "Database"
      ],
      correct: 1
    },
    {
      question: "Apa yang dimaksud dengan 'Deadlock' dalam sistem operasi?",
      options: [
        "Komputer mati mendadak",
        "Situasi di mana dua atau lebih proses saling menunggu sumber daya yang dipegang oleh proses lain",
        "Kecepatan internet yang menurun drastis",
        "Proses pembersihan cache otomatis"
      ],
      correct: 1
    },
    {
      question: "Algoritma penjadwalan yang memberikan waktu CPU yang sama untuk setiap proses secara bergiliran disebut...",
      options: [
        "First Come First Served (FCFS)",
        "Shortest Job First (SJF)",
        "Round Robin",
        "Priority Scheduling"
      ],
      correct: 2
    },
    {
      question: "Memori virtual biasanya diimplementasikan menggunakan teknik...",
      options: [
        "Paging atau Segmentation",
        "Formatting",
        "Defragmentation",
        "Overclocking"
      ],
      correct: 0
    },
    {
      question: "Apa singkatan dari GUI dalam antarmuka pengguna?",
      options: [
        "General User Information",
        "Graphical User Interface",
        "Global Utility Infrastructure",
        "General Utility Interface"
      ],
      correct: 1
    },
    {
      question: "Manakah dari berikut ini yang merupakan contoh Sistem Operasi open-source?",
      options: [
        "Windows 11",
        "macOS",
        "Linux",
        "iOS"
      ],
      correct: 2
    },
    {
      question: "Proses memindahkan data dari memori utama ke disk untuk mengosongkan ruang memori disebut...",
      options: [
        "Swapping",
        "Buffering",
        "Caching",
        "Spooling"
      ],
      correct: 0
    },
    {
      question: "Bagian dari memori yang digunakan untuk menampung data sementara saat ditransfer antar perangkat disebut...",
      options: [
        "Register",
        "Cache",
        "Buffer",
        "RAM"
      ],
      correct: 2
    },
    {
      question: "Apa kepanjangan dari CPU?",
      options: [
        "Central Processing Unit",
        "Computer Personal Utility",
        "Central Power Unit",
        "Control Processing User"
      ],
      correct: 0
    }
  ];

  let currentQuestionIndex = 0;
  let score = 0;
  let selectedOptionIndex = null;
  let answered = false;

  // DOM Elements
  const questionTextEl = document.getElementById('question-text');
  const optionsGridEl = document.getElementById('options-grid');
  const progressCountEl = document.getElementById('progress-count');
  const progressFillEl = document.getElementById('progress-fill');
  const btnNext = document.getElementById('btn-next');
  const btnPrev = document.getElementById('btn-prev');
  const scoreDisplayEl = document.getElementById('quiz-score-display');
  
  const resultsScreenEl = document.getElementById('results-screen');
  const finalScoreEl = document.getElementById('final-score');
  const correctCountEl = document.getElementById('correct-count');
  const wrongCountEl = document.getElementById('wrong-count');

  // Initialize Quiz
  function initQuiz() {
    renderQuestion();
    updateProgress();
  }

  // Render Current Question
  function renderQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionTextEl.textContent = currentQuestion.question;
    optionsGridEl.innerHTML = '';
    
    selectedOptionIndex = null;
    answered = false;
    btnNext.disabled = true;

    currentQuestion.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.classList.add('option-btn');
      
      const prefix = document.createElement('div');
      prefix.classList.add('option-prefix');
      prefix.textContent = String.fromCharCode(65 + index); // A, B, C, D
      
      const text = document.createElement('span');
      text.textContent = option;
      
      button.appendChild(prefix);
      button.appendChild(text);
      
      button.addEventListener('click', () => selectOption(index, button));
      
      optionsGridEl.appendChild(button);
    });
  }

  // Handle Option Selection
  function selectOption(index, buttonElement) {
    if (answered) return;

    // Reset previous selection
    const buttons = optionsGridEl.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));
    
    // Set new selection
    buttonElement.classList.add('selected');
    selectedOptionIndex = index;
    
    // Auto-check or enable next button
    // To make it interactive, let's auto-submit and show right/wrong
    checkAnswer(buttonElement);
  }

  // Check Answer
  function checkAnswer(selectedButton) {
    answered = true;
    const currentQuestion = quizData[currentQuestionIndex];
    const buttons = optionsGridEl.querySelectorAll('.option-btn');

    if (selectedOptionIndex === currentQuestion.correct) {
      selectedButton.classList.add('correct');
      score += 10;
      scoreDisplayEl.textContent = `Skor: ${score}`;
    } else {
      selectedButton.classList.add('wrong');
      // Show the correct answer
      buttons[currentQuestion.correct].classList.add('correct');
    }

    // Disable all options
    buttons.forEach(btn => btn.disabled = true);
    
    // Enable next button
    btnNext.disabled = false;
  }

  // Update Progress Bar and Text
  function updateProgress() {
    const total = quizData.length;
    const current = currentQuestionIndex + 1;
    progressCountEl.textContent = `Soal ${current} dari ${total}`;
    
    const percentage = (current / total) * 100;
    progressFillEl.style.width = `${percentage}%`;
  }

  // Show Results
  function showResults() {
    resultsScreenEl.classList.remove('hidden');
    finalScoreEl.textContent = score;
    
    const correctCount = score / 10;
    const wrongCount = quizData.length - correctCount;
    
    correctCountEl.textContent = correctCount;
    wrongCountEl.textContent = wrongCount;
  }

  // Event Listeners
  btnNext.addEventListener('click', () => {
    if (currentQuestionIndex < quizData.length - 1) {
      currentQuestionIndex++;
      renderQuestion();
      updateProgress();
    } else {
      showResults();
    }
  });

  // Optional: Prev button logic (if you want to allow going back, but usually quizzes don't allow it after answering)
  // Since we auto-check, going back is disabled or not useful.
  
  // Timer Simulation
  let seconds = 0;
  const timerEl = document.getElementById('quiz-timer');
  setInterval(() => {
    seconds++;
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    timerEl.textContent = `${mins}:${secs}`;
  }, 1000);

  // Start the quiz
  initQuiz();
});
