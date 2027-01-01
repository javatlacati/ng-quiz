import { CheckQuestionStrategy } from "./CheckQuestionStrategy";
import Question from "../../model/Question";

export class MultipleChoiceCheckStrategy implements CheckQuestionStrategy {
  check(question: Question): number {
    return question.answer === question.userAnswer ? 1 : 0;
  }
}
