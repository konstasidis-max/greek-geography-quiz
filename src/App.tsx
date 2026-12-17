import { useState } from "react";
import geographyImg from "./assets/img.png";

interface AnswerOption {
    answerText: string;
    isCorrect: boolean;
}

interface Question {
    questionText: string;
    answerOptions: AnswerOption[];
}

const questions: Question[] = [
    {
        questionText: 'Ποια είναι η πρωτεύουσα της Ελλάδας;',
        answerOptions: [
            { answerText: 'Θεσσαλονίκη', isCorrect: false },
            { answerText: 'Αθήνα', isCorrect: true },
            { answerText: 'Πάτρα', isCorrect: false },
            { answerText: 'Ηράκλειο', isCorrect: false },
        ],
    },
    {
        questionText: 'Πόσα γεωγραφικά διαμερίσματα έχει η Ελλάδα;',
        answerOptions: [
            { answerText: '7', isCorrect: false },
            { answerText: '9', isCorrect: true },
            { answerText: '11', isCorrect: false },
            { answerText: '13', isCorrect: false },
        ],
    },
    {
        questionText: 'Ποιος είναι ο μεγαλύτερος ποταμός που ρέει εξ ολοκλήρου στην Ελλάδα;',
        answerOptions: [
            { answerText: 'Πηνειός', isCorrect: false },
            { answerText: 'Αχελώος', isCorrect: false },
            { answerText: 'Αλιάκμονας', isCorrect: true },
            { answerText: 'Έβρος', isCorrect: false },
        ],
    },
    {
        questionText: 'Ποια είναι η μεγαλύτερη φυσική λίμνη της Ελλάδας;',
        answerOptions: [
            { answerText: 'Βόλβη', isCorrect: false },
            { answerText: 'Τριχωνίδα', isCorrect: true },
            { answerText: 'Πρέσπα', isCorrect: false },
            { answerText: 'Παμβώτιδα', isCorrect: false },
        ],
    },
    {
        questionText: 'Ποια είναι η ψηλότερη κορυφή της Ελλάδας;',
        answerOptions: [
            { answerText: 'Σμόλικας ', isCorrect: false },
            { answerText: 'Μύτικας - Όλυμπος ', isCorrect: true },
            { answerText: 'Βόρας - Καϊμακτσαλάν ', isCorrect: false },
            { answerText: 'Παρνασσός ', isCorrect: false },
        ],
    },
    {
        questionText: 'Ποιος νομός (περιφερειακή ενότητα) έχει τον μεγαλύτερο πληθυσμό;',
        answerOptions: [
            { answerText: 'Θεσσαλονίκης', isCorrect: false },
            { answerText: 'Αττικής (Κεντρικός Τομέας Αθηνών)', isCorrect: true },
            { answerText: 'Αχαΐας', isCorrect: false },
            { answerText: 'Ηρακλείου', isCorrect: false },
        ],
    },
    {
        questionText: 'Ποιος νομός έχει τον μικρότερο πληθυσμό στην Ελλάδα;',
        answerOptions: [
            { answerText: 'Γρεβενών', isCorrect: false },
            { answerText: 'Ευρυτανίας', isCorrect: true },
            { answerText: 'Φωκίδας', isCorrect: false },
            { answerText: 'Καστοριάς', isCorrect: false },
        ],
    },
    {
        questionText: 'Ποιος νομός έχει τη μεγαλύτερη έκταση στην Ελλάδα;',
        answerOptions: [
            { answerText: 'Ιωαννίνων', isCorrect: false },
            { answerText: 'Αιτωλοακαρνανίας', isCorrect: true },
            { answerText: 'Λάρισας', isCorrect: false },
            { answerText: 'Αρκαδίας', isCorrect: false },
        ],
    },
    {
        questionText: 'Ποιο από τα παρακάτω νησιά ανήκει στα Δωδεκάνησα;',
        answerOptions: [
            { answerText: 'Σύρος', isCorrect: false },
            { answerText: 'Κάρπαθος', isCorrect: true },
            { answerText: 'Σκιάθος', isCorrect: false },
            { answerText: 'Κεφαλονιά', isCorrect: false },
        ],
    },
    {
        questionText: 'Ποιο είναι το βορειότερο άκρο της Ελλάδας;',
        answerOptions: [
            { answerText: 'Ορμένιο', isCorrect: true },
            { answerText: 'Ακρωτήριο Ταίναρο', isCorrect: false },
            { answerText: 'Καστελλόριζο', isCorrect: false },
            { answerText: 'Οθωνοί', isCorrect: false },
        ],
    },
];

const App = () => {
    const title = "Γεωγραφία";
    const [hasStarted, setHasStarted] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showScore, setShowScore] = useState(false);
    const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);

    const handleAnswerOptionClick = (option: AnswerOption, index: number) => {
        if (selectedOptionIndex !== null) return;

        setSelectedOptionIndex(index);

        if (option.isCorrect) {
            setScore((prevScore) => prevScore + 1);
        }
    };

    const handleNextQuestion = () => {
        setSelectedOptionIndex(null);

        const nextQuestion = currentQuestion + 1;
        if (nextQuestion < questions.length) {
            setCurrentQuestion(nextQuestion);
        } else {
            setShowScore(true);
        }
    };

    const handleRestart = () => {
        setCurrentQuestion(0);
        setScore(0);
        setShowScore(false);
        setSelectedOptionIndex(null);
        // Ξεσχολίασε την παρακάτω γραμμή αν θέλεις να επιστρέφει στην αρχική οθόνη:
        // setHasStarted(false);
    };

    if (!hasStarted) {
        return (
            <div
                style={{
                    height: "100dvh",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    padding: "20px 16px 16px",
                }}
            >
                <h1 style={{ margin: 0, lineHeight: 1.2 }}>{title}</h1>

                <img
                    src={geographyImg}
                    alt={title}
                    style={{
                        flex: 1,
                        minHeight: 0,
                        width: "100%",
                        marginTop: "24px",
                        marginBottom: "12px",
                        objectFit: "contain",
                    }}
                />

                <button type="button" onClick={() => setHasStarted(true)}>
                    Ξεκίνα το κουίζ
                </button>
            </div>
        );
    }

    return (
        <div
            style={{
                minHeight: "100dvh",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: "24px 16px",
                textAlign: "center",
            }}
        >
            <div style={{ maxWidth: "640px", width: "100%" }}>
                {showScore ? (
                    <div>
                        <p>
                            Πέτυχες {score} από τις {questions.length} ερωτήσεις!
                        </p>
                        <button type="button" onClick={handleRestart}>
                            Παίξε ξανά
                        </button>
                    </div>
                ) : (
                    <div>
                        <p>
                            Ερώτηση {currentQuestion + 1} από {questions.length}
                        </p>
                        <h2>{questions[currentQuestion].questionText}</h2>

                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                justifyContent: "center",
                                gap: "8px",
                                marginTop: "16px",
                                marginBottom: "16px",
                            }}
                        >
                            {questions[currentQuestion].answerOptions.map((option, index) => {
                                let backgroundColor = "";

                                if (selectedOptionIndex !== null) {
                                    if (option.isCorrect) {
                                        backgroundColor = "green";
                                    } else if (index === selectedOptionIndex) {
                                        backgroundColor = "red";
                                    }
                                }

                                return (
                                    <button
                                        key={index}
                                        type="button"
                                        disabled={selectedOptionIndex !== null}
                                        onClick={() => handleAnswerOptionClick(option, index)}
                                        style={{
                                            backgroundColor,
                                            color: backgroundColor ? "white" : "inherit",
                                        }}
                                    >
                                        {option.answerText}
                                    </button>
                                );
                            })}
                        </div>

                        {selectedOptionIndex !== null && (
                            <button type="button" onClick={handleNextQuestion}>
                                {currentQuestion + 1 < questions.length
                                    ? "Επόμενη ερώτηση"
                                    : "Δες το σκορ"}
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;