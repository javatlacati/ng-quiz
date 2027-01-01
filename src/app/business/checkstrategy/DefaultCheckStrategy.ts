import { CheckQuestionStrategy } from "./CheckQuestionStrategy";
import Question from "../../model/Question";

export class DefaultCheckStrategy implements CheckQuestionStrategy {
  check(question: Question): number {
    if (question.userAnswer !== '') {
      if (question.userAnswer === question.answer) {
        return 1.0;
      }
    }
    return 0.0;
  }
}
