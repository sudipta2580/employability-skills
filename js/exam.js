/* =========================================================
   EXAM — SINGLE QUESTION ENGINE
========================================================= */

const examState = {

    questionNumber: 1,

    totalQuestions: 10,

    answered: false,

    selectedAnswer: null,

    correctAnswer: "A"

};


/* =========================================================
   ELEMENTS
========================================================= */

const answerOptions =
    document.querySelectorAll(
        ".answer-option"
    );

const explanation =
    document.getElementById(
        "answerExplanation"
    );

const explanationText =
    document.getElementById(
        "explanationText"
    );

const resultTitle =
    document.getElementById(
        "resultTitle"
    );

const resultIcon =
    document.getElementById(
        "resultIcon"
    );

const answerStatus =
    document.getElementById(
        "answerStatus"
    );

const nextButton =
    document.getElementById(
        "nextQuestionButton"
    );


/* =========================================================
   OPTION CLICK
========================================================= */

answerOptions.forEach((option) => {

    option.addEventListener(
        "click",
        () => {

            /*
               Already answered?
               Do absolutely nothing.
            */

            if (examState.answered) {
                return;
            }


            examState.answered = true;

            examState.selectedAnswer =
                option.dataset.option;


            /*
               Lock every option immediately.
            */

            answerOptions.forEach((item) => {

                item.classList.add(
                    "locked"
                );

            });


            checkAnswer(option);
        }
    );

});


/* =========================================================
   CHECK ANSWER
========================================================= */

function checkAnswer(selectedOption) {

    const selected =
        selectedOption.dataset.option;


    const correct =
        examState.correctAnswer;


    if (selected === correct) {

        /* -------------------------
           CORRECT
        ------------------------- */

        selectedOption.classList.add(
            "correct"
        );


        resultIcon.textContent =
            "✓";

        resultTitle.textContent =
            "Correct Answer";


        answerStatus.textContent =
            "Answer locked · Correct";


        explanationText.textContent =
            "An operating system manages computer hardware and software resources and provides a platform for applications to run.";


    } else {

        /* -------------------------
           WRONG
        ------------------------- */

        selectedOption.classList.add(
            "wrong"
        );


        /*
           Find and highlight
           the actual correct answer.
        */

        answerOptions.forEach((option) => {

            if (
                option.dataset.option === correct
            ) {

                option.classList.add(
                    "correct"
                );

            }

        });


        resultIcon.textContent =
            "✓";

        resultTitle.textContent =
            "Correct Answer";


        answerStatus.textContent =
            "Answer locked · Incorrect";


        explanationText.textContent =
            "The operating system manages hardware resources and provides services that allow application programs to function.";
    }


    /*
       Show explanation.
    */

    explanation.hidden = false;


    /*
       Enable NEXT.
    */

    nextButton.disabled = false;
}


/* =========================================================
   NEXT QUESTION
========================================================= */

nextButton.addEventListener(
    "click",
    () => {

        if (!examState.answered) {
            return;
        }


        /*
           For now we're only testing
           the interaction.

           The real question engine will
           be added after this screen is
           visually finalized.
        */

        console.log(
            "Next question requested."
        );
    }
);