import { CheckQuestionStrategy } from "./CheckQuestionStrategy";
import Question from "../../model/Question";
import MultipleAnswerQuestion from "../../model/MultipleAnswerQuestion";

export class MultipleAnswerCheckStrategy implements CheckQuestionStrategy {
  check(question: Question): number {
    const multipleAnswerQuestion = question as MultipleAnswerQuestion;

    const delims = /[ ]+/g;
    const tokens = multipleAnswerQuestion.userAnswer.split(delims);
    const answers = [...tokens];
    const correctAnswers = multipleAnswerQuestion._correctAnswers;
    const totRightAnswers = correctAnswers.length;
    let wrongAnswers = tokens.length;
    let grade = 0.0;

    for (let i = 0; i < answers.length; i++) {
      for (let j = 0; j < correctAnswers.length; j++) {
        if (answers[i] === correctAnswers[j]) {
          grade += 1.0 / totRightAnswers;
          wrongAnswers -= 1.0;
        }
      }
    }

    // Deducts points for answers given that were not correct or in excess.
    grade -= wrongAnswers * (1.0 / totRightAnswers);

    // If more answers were wrong/in excess than were right, bring grade back to 0.
    if (grade < 0.0) {
      grade = 0.0;
    }

    return grade;
  }
}
