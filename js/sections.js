/* =========================================================
   SECTION-BASED EXAM FLOW
   Sections are loaded from the supplied question bank.
========================================================= */

questionDataReady.then(() => (() => {
    const startButton = document.getElementById("startExamBtn");
    const exitButton = document.getElementById("exitExamButton");
    const nextButton = document.getElementById("nextQuestionButton");
    const examPage = document.getElementById("examPage");
    const homePage = document.querySelector(".home-page");
    const questionArea = document.querySelector(".question-area");
    const card = document.querySelector(".question-card");
    const sectionNumber = document.getElementById("questionNumber");
    const sectionTitle = document.getElementById("questionText");
    const headerSectionNumber = document.getElementById("examSectionLabel");
    const headerSectionTitle = document.getElementById("examSectionTitle");
    const progressText = document.getElementById("questionProgress");
    const progressFill = document.getElementById("progressFill");
    const list = document.getElementById("optionsContainer");
    const status = document.getElementById("answerStatus");

    if (!startButton || !nextButton || !examPage || !list) return;

    /* Cloning removes the earlier single-question listeners. */
    const replaceButton = button => {
        const replacement = button.cloneNode(true);
        button.replaceWith(replacement);
        return replacement;
    };

    const cleanStart = replaceButton(startButton);
    const cleanExit = exitButton ? replaceButton(exitButton) : null;
    const cleanNext = replaceButton(nextButton);

    /* Section identity belongs in the fixed exam header, not inside
       the scrollable question-card list. */
    sectionNumber.parentElement.remove();
    sectionTitle.remove();

    let sectionIndex = 0;
    let attemptSections = [];
    let globalAnswers = [];
    let globalResults = [];
    let sectionAnswered = [];

    /*
       Create an attempt-local copy. Each option is shuffled together
       with its original index so the correct answer remains attached
       to the correct text without changing examSections or questions.
    */
    const shuffleQuestion = question => {
        const shuffledOptions = question.options.map((text, originalIndex) => ({
            text,
            originalIndex
        }));

        for (let index = shuffledOptions.length - 1; index > 0; index--) {
            const randomIndex = Math.floor(Math.random() * (index + 1));
            [shuffledOptions[index], shuffledOptions[randomIndex]] =
                [shuffledOptions[randomIndex], shuffledOptions[index]];
        }

        return {
            ...question,
            options: shuffledOptions.map(option => option.text),
            correct: shuffledOptions.findIndex(
                option => option.originalIndex === question.correct
            )
        };
    };

    const createAttemptSections = () =>
        examSections.map(section => ({
            ...section,
            questions: section.questions.map(shuffleQuestion)
        }));

    let allQuestions = [];
    const globalOffset = sectionIndex =>
        attemptSections.slice(0, sectionIndex)
            .reduce((total, section) => total + section.questions.length, 0);

    function resetState() {
        sectionIndex = 0;
        attemptSections = createAttemptSections();
        allQuestions = attemptSections.flatMap(section => section.questions);
        globalAnswers = new Array(allQuestions.length).fill(null);
        globalResults = new Array(allQuestions.length).fill("unanswered");
        sectionAnswered = attemptSections.map(() => []);
        renderSection();
    }

    function renderSection() {
        const section = attemptSections[sectionIndex];
        const offset = globalOffset(sectionIndex);
        headerSectionNumber.textContent = `SECTION ${sectionIndex + 1}`;
        headerSectionTitle.textContent = section.name;
        progressText.textContent =
            `Section ${sectionIndex + 1} of ${attemptSections.length} · ` +
            `${section.questions.length} questions`;
        progressFill.style.width =
            `${((sectionIndex + 1) / attemptSections.length) * 100}%`;
        status.textContent = "Answer every question to continue";
        cleanNext.disabled = true;
        cleanNext.innerHTML = sectionIndex === attemptSections.length - 1
            ? "<span>Finish Exam</span><span class=\"next-arrow\">✓</span>"
            : "<span>Next Section</span><span class=\"next-arrow\">→</span>";

        list.innerHTML = "";
        section.questions.forEach((question, localIndex) => {
            const globalIndex = offset + localIndex;
            const questionCard = document.createElement("article");
            questionCard.className = "section-question-card";
            questionCard.innerHTML = `
                <div class="section-question-label">
                    QUESTION ${String(globalIndex + 1).padStart(3, "0")}
                </div>
                <h2>${question.question}</h2>
                <div class="section-options"></div>
                <div class="section-explanation" hidden>
                    <strong class="section-feedback"></strong>
                    <p>${question.explanation}</p>
                </div>
            `;
            const options = questionCard.querySelector(".section-options");
            const explanation = questionCard.querySelector(".section-explanation");
            const feedback = questionCard.querySelector(".section-feedback");

            question.options.forEach((text, optionIndex) => {
                const option = document.createElement("button");
                option.type = "button";
                option.className = "answer-option";
                option.innerHTML = `
                    <span class="option-letter">${String.fromCharCode(65 + optionIndex)}</span>
                    <span class="option-text">${text}</span>
                `;
                option.addEventListener("click", () => {
                    if (globalAnswers[globalIndex] !== null) return;
                    globalAnswers[globalIndex] = optionIndex;
                    const correct = optionIndex === question.correct;
                    globalResults[globalIndex] = correct ? "correct" : "wrong";
                    if (correct) {
                        option.classList.add("correct");
                        feedback.textContent = "✓ Correct Answer";
                        feedback.className = "section-feedback feedback-correct";
                    } else {
                        option.classList.add("wrong");
                        options.children[question.correct].classList.add("correct");
                        feedback.textContent = "✕ Incorrect Answer";
                        feedback.className = "section-feedback feedback-wrong";
                    }
                    options.querySelectorAll("button").forEach(item => {
                        item.disabled = true;
                    });
                    explanation.hidden = false;
                    sectionAnswered[sectionIndex].push(localIndex);
                    const complete = sectionAnswered[sectionIndex].length === section.questions.length;
                    cleanNext.disabled = !complete;
                    status.textContent = complete
                        ? "Section complete · Ready to continue"
                        : `${sectionAnswered[sectionIndex].length} of ${section.questions.length} answered`;
                });
                options.appendChild(option);
            });
            list.appendChild(questionCard);
        });

        questionArea.scrollTop = 0;
    }

    function finish() {
        const correct = globalResults.filter(result => result === "correct").length;
        const wrong = allQuestions.length - correct;
        const percentage = Math.round((correct / allQuestions.length) * 100);
        document.getElementById("scorePercentage").textContent = `${percentage}%`;
        document.getElementById("scoreCorrect").textContent = correct;
        document.getElementById("scoreTotal").textContent = allQuestions.length;
        document.getElementById("correctCount").textContent = correct;
        document.getElementById("wrongCount").textContent = wrong;
        document.getElementById("scorecardMessage").textContent =
            percentage >= 90 ? "Outstanding! You've mastered this test." :
            percentage >= 75 ? "Great work! Keep building on this performance." :
            percentage >= 50 ? "Good effort! A little more practice will make you stronger." :
            "Keep practicing! Every attempt is progress.";
        questionArea.style.display = "none";
        document.getElementById("scorecardView").style.display = "flex";
        window.selectedAnswers = globalAnswers;
        window.questionResults = globalResults;
        window.score = correct;
    }

    function openSectionReview() {
        document.getElementById("reviewAnswersPage")?.remove();
        const page = document.createElement("section");
        page.id = "reviewAnswersPage";
        page.className = "review-answers-page";
        page.innerHTML = `
            <div class="review-header">
                <div>
                    <span class="review-label">EXAM REVIEW</span>
                    <h1>Review Your Answers</h1>
                    <p>Check every answer across all ten sections.</p>
                </div>
                <button type="button" class="review-close-button">Back to Results</button>
            </div>
            <div class="review-summary">
                <div class="review-summary-item"><strong>${allQuestions.length}</strong><span>Total Questions</span></div>
                <div class="review-summary-item correct-summary"><strong>${globalResults.filter(r => r === "correct").length}</strong><span>Correct</span></div>
                <div class="review-summary-item wrong-summary"><strong>${globalResults.filter(r => r !== "correct").length}</strong><span>Wrong</span></div>
            </div>
            <div class="review-list"></div>
        `;
        const reviewList = page.querySelector(".review-list");
        let cursor = 0;
        attemptSections.forEach((section, currentSection) => {
            section.questions.forEach((question, localIndex) => {
                const selected = globalAnswers[cursor];
                const correct = selected === question.correct;
                const answerText = selected === null ? "Not answered" : question.options[selected];
                const article = document.createElement("article");
                article.className = `review-question-card ${correct ? "review-correct" : "review-wrong"}`;
                article.innerHTML = `
                    <div class="review-question-top">
                        <span class="review-question-number">SECTION ${currentSection + 1} · QUESTION ${String(cursor + 1).padStart(3, "0")}</span>
                        <span class="review-result-badge">${correct ? "✓ Correct" : "✕ Wrong"}</span>
                    </div>
                    <h2 class="review-question-text">${question.question}</h2>
                    <div class="review-answer-row">
                        <div class="review-answer-box ${correct ? "your-answer-correct" : "your-answer-wrong"}">
                            <span class="review-answer-label">YOUR ANSWER</span>
                            <div class="review-answer-value"><span class="review-answer-letter">${selected === null ? "—" : String.fromCharCode(65 + selected)}</span><span>${answerText}</span></div>
                        </div>
                        ${correct ? "" : `<div class="review-answer-box correct-answer-box"><span class="review-answer-label">CORRECT ANSWER</span><div class="review-answer-value"><span class="review-answer-letter">${String.fromCharCode(65 + question.correct)}</span><span>${question.options[question.correct]}</span></div></div>`}
                    </div>
                    <div class="review-explanation"><div class="review-explanation-title">💡 Supporting statement</div><p>${question.explanation}</p></div>
                `;
                reviewList.appendChild(article);
                cursor++;
            });
        });
        page.querySelector(".review-close-button").addEventListener("click", () => page.remove());
        document.body.appendChild(page);
        page.scrollTop = 0;
    }

    cleanStart.addEventListener("click", () => {
        homePage.classList.add("home-hidden");
        examPage.classList.add("exam-visible");
        resetState();
    });

    cleanExit?.addEventListener("click", () => {
        examPage.classList.remove("exam-visible");
        homePage.classList.remove("home-hidden");
    });

    cleanNext.addEventListener("click", () => {
        if (cleanNext.disabled) return;
        if (sectionIndex === attemptSections.length - 1) finish();
        else {
            sectionIndex++;
            renderSection();
        }
    });

    document.getElementById("restartExamButton")?.addEventListener("click", () => {
        document.getElementById("scorecardView").style.display = "none";
        questionArea.style.display = "flex";
        resetState();
    });

    document.getElementById("reviewAnswersButton")?.addEventListener("click", openSectionReview);

    resetState();
})());