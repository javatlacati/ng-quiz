import { CheckQuestionStrategy } from "./CheckQuestionStrategy";
import Question from "../../model/Question";
import FillBlankQuestion from "../../model/FillBlankQuestion";

export class FillBlankCheckStrategy implements CheckQuestionStrategy {
  check(question: Question): number {
    const fillBlankQuestion = question as FillBlankQuestion;

    if (fillBlankQuestion.userAnswer === '') {
      return 0.0;
    }

    const delims = /[ ]+/;
    const tokens = fillBlankQuestion.userAnswer.split(delims);
    const answers = [...tokens];
    const correctAnswers = fillBlankQuestion._correctAnswers;
    const totRightAnswers = correctAnswers.length;
    let grade = 0.0;

    for (let i = 0; i < answers.length; i++) {
      if (i < correctAnswers.length && answers[i] === correctAnswers[i]) {
        grade += 1.0 / totRightAnswers;
      }
    }

    return grade;
  }
}
