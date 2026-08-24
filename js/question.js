/*
   Question data loader.

   The source text files are kept as the editable question bank. This
   loader converts them to the existing question structure without
   changing the wording, option order, answer key, or explanations.
*/

const questions = [];
const examSections = [];

function parseSectionFile(source) {
    const sectionMatch = source.match(/^PART\s+\d+\s+—\s*(.+)$/m);
    const sectionName = sectionMatch ? sectionMatch[1].trim() : "";
    const blocks = source.split(/(?=^\d+\.\s)/m).slice(1);

    const parsedQuestions = blocks.map(block => {
        const questionMatch = block.match(/^\s*(\d+)\.\s*([\s\S]*?)(?=^[a-dA-D]\.\s)/m);
        if (!questionMatch) return null;

        const number = Number(questionMatch[1]);
        const question = questionMatch[2].trim();
        const optionMatches = [...block.matchAll(/^[a-dA-D]\.\s*(.+)$/gm)];
        const answerMatch = block.match(/^Correct Answer:\s*([A-D])/mi);
        const supportingMatch = block.match(/^Supporting statement:\s*([\s\S]*?)(?=^Dataset note:|$)/mi);

        if (!answerMatch || optionMatches.length !== 4) {
            throw new Error(`Invalid question data for question ${number}`);
        }

        return {
            number,
            question,
            options: optionMatches.map(match => match[1].trim()),
            correct: answerMatch[1].toUpperCase().charCodeAt(0) - 65,
            explanation: supportingMatch
                ? supportingMatch[1].trim()
                : ""
        };
    });

    if (parsedQuestions.some(question => question === null)) {
        throw new Error(`Unable to parse ${sectionName || "a section"}`);
    }

    return {
        name: sectionName,
        questions: parsedQuestions
    };
}

const questionDataReady = Promise.all(
    Array.from({ length: 10 }, (_, index) =>
        fetch(`dataset/section${index + 1}.txt`)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Unable to load section${index + 1}.txt`);
                }
                return response.text();
            })
            .then(parseSectionFile)
    )
).then(parsedSections => {
    parsedSections.forEach(section => {
        examSections.push(section);
        questions.push(...section.questions);
    });
});