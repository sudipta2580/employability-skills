/* =========================================================
   MCQ EXAM — HOME PAGE
========================================================= */


/* =========================================================
   RAIN SYSTEM
========================================================= */

const rainLayer = document.getElementById("rainLayer");

const RAIN_COUNT = 70;


function createRain() {

    for (let i = 0; i < RAIN_COUNT; i++) {

        const drop = document.createElement("span");

        drop.classList.add("rain-drop");


        /* Random horizontal position */

        drop.style.left = `${Math.random() * 100}%`;


        /* Random length */

        const height = 20 + Math.random() * 30;

        drop.style.height = `${height}px`;


        /* Random speed */

        const duration = 0.7 + Math.random() * 0.9;

        drop.style.animationDuration = `${duration}s`;


        /* Random starting delay */

        const delay = Math.random() * 2;

        drop.style.animationDelay = `${delay}s`;


        /* Slight randomness in opacity */

        drop.style.opacity = `${0.18 + Math.random() * 0.35}`;


        rainLayer.appendChild(drop);
    }
}


createRain();

/* =========================================================
   TREE LEAF DROPLETS
========================================================= */

const leafDropLayer = document.getElementById("leafDropLayer");


/*
   These positions correspond to the hanging foliage
   in the upper-left area of the background image.

   Each number represents a percentage of the screen.
*/

const leafDropPositions = [
    { x: 27.0, y: 17.5 },
    { x: 31.5, y: 21.0 },
    { x: 34.5, y: 25.0 },
    { x: 36.8, y: 29.0 },
    { x: 30.0, y: 27.5 },
    { x: 25.5, y: 23.0 },
    { x: 38.5, y: 20.0 },
    { x: 41.0, y: 26.0 }
];


function createLeafDrops() {

    leafDropPositions.forEach((position, index) => {

        const drop = document.createElement("span");

        drop.classList.add("leaf-drop");


        /* Position */

        drop.style.left = `${position.x}%`;
        drop.style.top = `${position.y}%`;


        /* Slight variation */

        const duration =
            2.8 + Math.random() * 2.5;

        const delay =
            Math.random() * 4;


        const fallDistance =
            35 + Math.random() * 70;

        const fallX =
            -8 + Math.random() * 16;


        drop.style.setProperty(
            "--drop-duration",
            `${duration}s`
        );

        drop.style.setProperty(
            "--drop-delay",
            `${delay}s`
        );

        drop.style.setProperty(
            "--fall-distance",
            `${fallDistance}px`
        );

        drop.style.setProperty(
            "--fall-x",
            `${fallX}px`
        );


        leafDropLayer.appendChild(drop);
    });
}


createLeafDrops();

/* =========================================================
   STREET LAMP GLOW
========================================================= */

const lampGlowLayer =
    document.getElementById("lampGlowLayer");


/*
   Approximate lamp positions based on
   the 1536 × 1024 homepage image.
*/

const lampPositions = [

    /* Foreground left */
    { x: 14.5, y: 29 },

    /* Left middle */
    { x: 19.0, y: 48 },

    /* Left road */
    { x: 21.0, y: 57 },

    /* Road distance */
    { x: 27.5, y: 60 },

    { x: 34.0, y: 57 },

    { x: 38.0, y: 51 },

    /* Central lamps */
    { x: 46.0, y: 43 },

    { x: 51.0, y: 39 },

    /* Right foreground */
    { x: 83.0, y: 29 },

    { x: 91.0, y: 52 }
];


function createLampGlows() {

    lampPositions.forEach((lamp) => {

        const glow =
            document.createElement("div");

        glow.classList.add("lamp-glow");


        glow.style.left =
            `${lamp.x}%`;

        glow.style.top =
            `${lamp.y}%`;


        /* Different lamps breathe independently */

        const speed =
        5.5 + Math.random() * 3.5;

        const delay =
        Math.random() * -6;


        glow.style.setProperty(
            "--lamp-speed",
            `${speed}s`
        );

        glow.style.setProperty(
            "--lamp-delay",
            `${delay}s`
        );


        /* Distant lamps should be smaller */

        const scale =
            lamp.y > 52
            ? 0.45 + Math.random() * 0.20
            : 0.90 + Math.random() * 0.35;


        glow.style.width =
            `${90 * scale}px`;

        glow.style.height =
            `${90 * scale}px`;


        lampGlowLayer.appendChild(glow);
    });
}


createLampGlows();

/* =========================================================
   TAXI REAR LIGHT GLOW
========================================================= */

const taxiLightLayer =
    document.getElementById("taxiLightLayer");


/*
   Approximate positions based on the
   1536 × 1024 homepage image.

   Left and right rear lights.
*/

const taxiTailLights = [

    {
        x: 23.8,
        y: 76.8
    },

    {
        x: 37.8,
        y: 76.8
    }

];


function createTaxiTailLights() {

    taxiTailLights.forEach((light) => {

        const glow =
            document.createElement("div");

        glow.classList.add(
            "taxi-tail-glow"
        );


        glow.style.left =
            `${light.x}%`;

        glow.style.top =
            `${light.y}%`;


        const speed =
            6.5 + Math.random() * 2.5;

        const delay =
            Math.random() * -7;


        glow.style.setProperty(
            "--tail-speed",
            `${speed}s`
        );

        glow.style.setProperty(
            "--tail-delay",
            `${delay}s`
        );


        taxiLightLayer.appendChild(glow);
    });
}


createTaxiTailLights();


/* =========================================================
   TAXI RED ROAD REFLECTION
========================================================= */

const taxiReflection =
    document.createElement("div");

taxiReflection.classList.add(
    "taxi-road-reflection"
);


/*
   Reflection is positioned between
   the rear of the taxi and the road.
*/

taxiReflection.style.left = "31%";

taxiReflection.style.top = "84.5%";


const reflectionSpeed =
    7 + Math.random() * 2.5;

const reflectionDelay =
    Math.random() * -6;


taxiReflection.style.setProperty(
    "--reflection-speed",
    `${reflectionSpeed}s`
);

taxiReflection.style.setProperty(
    "--reflection-delay",
    `${reflectionDelay}s`
);


taxiLightLayer.appendChild(
    taxiReflection
);

/* =========================================================
   WET ROAD — RANDOM RAIN IMPACTS
========================================================= */

const roadRippleLayer =
    document.getElementById("roadRippleLayer");


function createRoadRipple() {

    if (!roadRippleLayer) return;


    const ripple =
        document.createElement("div");

    ripple.classList.add("road-ripple");


    /*
       Keep impacts mostly on the visible roadway.

       X: roughly 15% → 90%
       Y: roughly 66% → 94%
    */

/* =========================================================
   FOREGROUND ROAD ZONE
   Keep ripples away from Victoria Memorial,
   sidewalks and the taxi.
========================================================= */

let x;
let y;

do {

    /*
       Concentrate most impacts on the
       foreground portion of the wet road.
    */

    x = 20 + Math.random() * 78;
    y = 72 + Math.random() * 25;


} while (

    /*
       LEFT SIDE / SIDEWALK
    */

    (x < 24 && y < 82)


    ||

    /*
       TAXI AREA
       Don't put ripples on the taxi itself.
    */

    (
        x > 18 &&
        x < 44 &&
        y > 70 &&
        y < 91
    )


    ||

    /*
       FAR ROAD NEAR VICTORIA
       Reject impacts that are too high.
    */

    (
        y < 77 &&
        x > 35 &&
        x < 82
    )


    ||

    /*
       FAR RIGHT SIDE / WALKWAY
    */

    (
        x > 91 &&
        y < 84
    )

);


    ripple.style.left =
        `${x}%`;

    ripple.style.top =
        `${y}%`;


    /*
       Every impact has a slightly
       different size and duration.
    */

    const size =
        0.65 + Math.random() * 0.8;

    ripple.style.width =
        `${3 * size}px`;

    ripple.style.height =
        `${3 * size}px`;


    const duration =
        0.75 + Math.random() * 0.75;

    ripple.style.setProperty(
        "--ripple-duration",
        `${duration}s`
    );


    roadRippleLayer.appendChild(ripple);


    /*
       Remove it after the animation.
    */

    setTimeout(() => {

        ripple.remove();

    }, (duration + 0.2) * 1000);
}


/*
   Don't create them at a perfectly
   regular interval.

   Rain is chaotic.
*/

function scheduleRoadRipple() {

    createRoadRipple();


    const next =
        350 + Math.random() * 900;


    setTimeout(
        scheduleRoadRipple,
        next
    );
}
scheduleRoadRipple();

/* =========================================================
   HOME → EXAM
========================================================= */

const startExamButton =
    document.getElementById("startExamBtn");

const homePage =
    document.querySelector(".home-page");

const examPage =
    document.getElementById("examPage");

const exitExamButton =
    document.getElementById("exitExamButton");


if (startExamButton && homePage && examPage) {

    startExamButton.addEventListener("click", () => {

        /* Hide homepage */

        homePage.classList.add("home-hidden");


        /* Show exam */

examPage.classList.add("exam-visible");

requestAnimationFrame(() => {
    resetExam();
});
        
        /* Make sure the exam starts cleanly */

        examPage.scrollTop = 0;

        window.scrollTo(0, 0);

    });

}


/* =========================================================
   EXAM → HOME
========================================================= */

if (exitExamButton && homePage && examPage) {

    exitExamButton.addEventListener("click", () => {

        /* Hide exam */

        examPage.classList.remove("exam-visible");


        /* Restore homepage */

        homePage.classList.remove("home-hidden");


        /* Remove any old inline display values */

        homePage.style.removeProperty("display");

        examPage.style.removeProperty("display");


        /* Return to top */

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    });

}

/* =========================================================
   MCQ EXAM ENGINE
========================================================= */

let currentQuestionIndex = 0;
let score = 0;
let answerSelected = false;
let selectedAnswers = [];


/* ---------------------------------------------------------
   RESULT TRACKING
--------------------------------------------------------- */

let questionResults = [];


/* ---------------------------------------------------------
   GET EXAM ELEMENTS
--------------------------------------------------------- */

const questionNumber =
    document.getElementById("questionNumber");

const questionProgress =
    document.getElementById("questionProgress");

const progressFill =
    document.getElementById("progressFill");

const questionText =
    document.getElementById("questionText");

const optionsContainer =
    document.getElementById("optionsContainer");

const answerExplanation =
    document.getElementById("answerExplanation");

const resultIcon =
    document.getElementById("resultIcon");

const resultTitle =
    document.getElementById("resultTitle");

const explanationText =
    document.getElementById("explanationText");

const answerStatus =
    document.getElementById("answerStatus");

const nextQuestionButton =
    document.getElementById("nextQuestionButton");


/* ---------------------------------------------------------
   LOAD QUESTION
--------------------------------------------------------- */

function loadQuestion() {

    const currentQuestion =
        questions[currentQuestionIndex];


    answerSelected = false;


    /* Question number */

    questionNumber.textContent =
        String(currentQuestionIndex + 1)
            .padStart(2, "0");


    /* Progress text */

    questionProgress.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;


    /* Progress bar */

    const progress =
        ((currentQuestionIndex + 1) / questions.length) * 100;

    progressFill.style.width =
        `${progress}%`;


    /* Question */

    questionText.textContent =
        currentQuestion.question;


    /* Reset explanation */

    answerExplanation.hidden = true;
    answerExplanation.classList.remove("explanation-wrong");


    /* Reset status */

    answerStatus.textContent =
        "Select an answer";


    /* Disable Next */

    nextQuestionButton.disabled = true;


    /* Remove old options */

    optionsContainer.innerHTML = "";


    /* Create options */

    currentQuestion.options.forEach(
        (optionText, index) => {

            const optionButton =
                document.createElement("button");

            optionButton.type = "button";

            optionButton.className =
                "answer-option";


            optionButton.dataset.option =
                String.fromCharCode(65 + index);


            optionButton.innerHTML = `
                <span class="option-letter">
                    ${String.fromCharCode(65 + index)}
                </span>

                <span class="option-text">
                    ${optionText}
                </span>
            `;


            optionButton.addEventListener(
                "click",
                () => {

                    selectAnswer(
                        index,
                        optionButton
                    );

                }
            );


            optionsContainer.appendChild(
                optionButton
            );

        }
    );

}


/* ---------------------------------------------------------
   SELECT ANSWER
--------------------------------------------------------- */

function selectAnswer(
    selectedIndex,
    selectedButton
) {

    /* Prevent changing answer */

    if (answerSelected) {
        return;
    }


    answerSelected = true;


    const currentQuestion =
        questions[currentQuestionIndex];


    const allOptions =
        document.querySelectorAll(
            ".answer-option"
        );


    /* Disable all options */

    allOptions.forEach(
        option => {

            option.disabled = true;

        }
    );


    /* Check answer */
    selectedAnswers[currentQuestionIndex] =
        selectedIndex;
    const isCorrect =
        selectedIndex === currentQuestion.correct;
        questionResults[currentQuestionIndex] =
        isCorrect ? "correct" : "wrong";


    if (isCorrect) {

        score++;

        answerExplanation.classList.remove("explanation-wrong");

        selectedButton.classList.add(
            "correct"
        );

        resultIcon.textContent = "✓";

        resultTitle.textContent =
            "Correct Answer";

        answerStatus.textContent =
            "Correct";

    } else {

        answerExplanation.classList.add("explanation-wrong");

        selectedButton.classList.add(
            "wrong"
        );

        resultIcon.textContent = "✕";

        resultTitle.textContent =
            "Incorrect Answer";

        answerStatus.textContent =
            "Incorrect";


        /* Highlight correct answer */

        allOptions[
            currentQuestion.correct
        ].classList.add(
            "correct"
        );

    }


    /* Show explanation */

    explanationText.textContent =
        currentQuestion.explanation;

    answerExplanation.hidden = false;


    /* Enable Next */

    nextQuestionButton.disabled = false;

}


/* ---------------------------------------------------------
   NEXT QUESTION
--------------------------------------------------------- */

nextQuestionButton.addEventListener(
    "click",
    () => {

        if (!answerSelected) {
            return;
        }


        currentQuestionIndex++;


        /* More questions */

        if (
            currentQuestionIndex <
            questions.length
        ) {

            loadQuestion();

        }

        /* Exam finished */

        else {

            finishExam();

        }

    }
);


/* ---------------------------------------------------------
   FINISH EXAM
--------------------------------------------------------- */

function finishExam() {

    /* -----------------------------------------------------
       CALCULATE FINAL RESULTS
    ----------------------------------------------------- */

    const totalQuestions =
        questionResults.length;

    const correctAnswers =
        questionResults.filter(
            result => result === "correct"
        ).length;

    const wrongAnswers =
        questionResults.filter(
            result => result === "wrong"
        ).length;


    const percentage =
        totalQuestions > 0
            ? Math.round(
                (correctAnswers / totalQuestions) * 100
            )
            : 0;


    /* -----------------------------------------------------
       SCORECARD ELEMENTS
    ----------------------------------------------------- */

    const scorecardView =
        document.getElementById(
            "scorecardView"
        );

    const scorePercentage =
        document.getElementById(
            "scorePercentage"
        );

    const scoreCorrect =
        document.getElementById(
            "scoreCorrect"
        );

    const scoreTotal =
        document.getElementById(
            "scoreTotal"
        );

    const correctCount =
        document.getElementById(
            "correctCount"
        );

    const wrongCount =
        document.getElementById(
            "wrongCount"
        );

    const scorecardMessage =
        document.getElementById(
            "scorecardMessage"
        );


    /* -----------------------------------------------------
       UPDATE SCORECARD
    ----------------------------------------------------- */

    scorePercentage.textContent =
        `${percentage}%`;

    scoreCorrect.textContent =
        correctAnswers;

    scoreTotal.textContent =
        totalQuestions;

    correctCount.textContent =
        correctAnswers;

    wrongCount.textContent =
        wrongAnswers;


    /* -----------------------------------------------------
       PERFORMANCE MESSAGE
    ----------------------------------------------------- */

    if (percentage >= 90) {

        scorecardMessage.textContent =
            "Outstanding! You've mastered this test.";

    } else if (percentage >= 75) {

        scorecardMessage.textContent =
            "Great work! Keep building on this performance.";

    } else if (percentage >= 50) {

        scorecardMessage.textContent =
            "Good effort! A little more practice will make you stronger.";

    } else {

        scorecardMessage.textContent =
            "Keep practicing! Every attempt is progress.";

    }


    /* -----------------------------------------------------
       SWITCH FROM EXAM TO SCORECARD
    ----------------------------------------------------- */

    document
        .querySelector(".question-area")
        .style.display = "none";

    scorecardView.style.display =
        "flex";
    document
        .getElementById("reviewAnswersButton")
        .onclick = openReviewAnswers;
}

/* =========================================================
   REVIEW ANSWERS
========================================================= */

function openReviewAnswers() {

    /* Prevent duplicate review screens */
    const existingReview =
        document.getElementById("reviewAnswersPage");

    if (existingReview) {
        existingReview.remove();
    }


    /* Create review page */
    const reviewPage =
        document.createElement("section");

    reviewPage.id =
        "reviewAnswersPage";

    reviewPage.className =
        "review-answers-page";


    /* Header */
    reviewPage.innerHTML = `
        <div class="review-header">

            <div>
                <span class="review-label">
                    EXAM REVIEW
                </span>

                <h1>
                    Review Your Answers
                </h1>

                <p>
                    Check your answers and understand
                    where you went right or wrong.
                </p>
            </div>

            <button
                type="button"
                class="review-close-button"
                id="closeReviewAnswers"
            >
                Back to Results
            </button>

        </div>

        <div
            class="review-summary"
            id="reviewSummary"
        ></div>

        <div
            class="review-list"
            id="reviewList"
        ></div>
    `;


    document.body.appendChild(reviewPage);


    /* ---------------------------------------------------------
       SUMMARY
    --------------------------------------------------------- */

    const reviewSummary =
        document.getElementById("reviewSummary");

    const wrongCount =
        questions.length - score;

    reviewSummary.innerHTML = `
        <div class="review-summary-item">
            <strong>${questions.length}</strong>
            <span>Total Questions</span>
        </div>

        <div class="review-summary-item correct-summary">
            <strong>${score}</strong>
            <span>Correct</span>
        </div>

        <div class="review-summary-item wrong-summary">
            <strong>${wrongCount}</strong>
            <span>Wrong</span>
        </div>
    `;


    /* ---------------------------------------------------------
       QUESTION LIST
    --------------------------------------------------------- */

    const reviewList =
        document.getElementById("reviewList");


    questions.forEach(
        (question, index) => {

            const selected =
                selectedAnswers[index];

            const correct =
                question.correct;

            const isCorrect =
                selected === correct;


            const selectedText =
                selected !== null &&
                selected !== undefined
                    ? question.options[selected]
                    : "Not answered";


            const correctText =
                question.options[correct];


            const card =
                document.createElement("article");


            card.className =
                `review-question-card ${
                    isCorrect
                        ? "review-correct"
                        : "review-wrong"
                }`;


            card.innerHTML = `

                <div class="review-question-top">

                    <span class="review-question-number">
                        QUESTION ${String(index + 1).padStart(2, "0")}
                    </span>

                    <span class="review-result-badge">
                        ${
                            isCorrect
                                ? "✓ Correct"
                                : "✕ Wrong"
                        }
                    </span>

                </div>


                <h2 class="review-question-text">
                    ${question.question}
                </h2>


                <div class="review-answer-row">

                    <div class="review-answer-box ${
                        isCorrect
                            ? "your-answer-correct"
                            : "your-answer-wrong"
                    }">

                        <span class="review-answer-label">
                            YOUR ANSWER
                        </span>

                        <div class="review-answer-value">

                            <span class="review-answer-letter">
                                ${
                                    selected !== null &&
                                    selected !== undefined
                                        ? String.fromCharCode(
                                            65 + selected
                                        )
                                        : "—"
                                }
                            </span>

                            <span>
                                ${selectedText}
                            </span>

                        </div>

                    </div>


                    ${
                        !isCorrect
                            ? `
                            <div class="review-answer-box correct-answer-box">

                                <span class="review-answer-label">
                                    CORRECT ANSWER
                                </span>

                                <div class="review-answer-value">

                                    <span class="review-answer-letter">
                                        ${String.fromCharCode(
                                            65 + correct
                                        )}
                                    </span>

                                    <span>
                                        ${correctText}
                                    </span>

                                </div>

                            </div>
                            `
                            : ""
                    }

                </div>


                <div class="review-explanation">

                    <div class="review-explanation-title">
                        <span>💡</span>
                        Explanation
                    </div>

                    <p>
                        ${question.explanation}
                    </p>

                </div>

            `;


            reviewList.appendChild(card);

        }
    );


    /* ---------------------------------------------------------
       CLOSE REVIEW
    --------------------------------------------------------- */

    document
        .getElementById("closeReviewAnswers")
        .addEventListener(
            "click",
            () => {

                reviewPage.remove();

            }
        );


    /* Start at top */
    reviewPage.scrollTop = 0;

}

/* ---------------------------------------------------------
   RESET EXAM
--------------------------------------------------------- */

function resetExam() {

    const reviewPage = document.getElementById("reviewAnswersPage");
    if (reviewPage) {
        reviewPage.remove();
    }

    currentQuestionIndex = 0;
    score = 0;
    answerSelected = false;
    selectedAnswers =
    new Array(questions.length).fill(null);

    questionResults = new Array(questions.length).fill("unanswered");

    /* Return the exam view to its initial state. */
    document.querySelector(".question-area").style.display = "flex";
    document.getElementById("scorecardView").style.display = "none";

    nextQuestionButton.innerHTML = `
        <span>Next</span>
        <span class="next-arrow">→</span>
    `;

    loadQuestion();

}

/* Scorecard → fresh attempt, without a browser refresh. */
const restartExamButton = document.getElementById("restartExamButton");
if (restartExamButton) {
    restartExamButton.addEventListener("click", () => {
        resetExam();
        document.getElementById("examPage").classList.add("exam-visible");
        window.scrollTo({ top: 0, behavior: "instant" });
    });
}
