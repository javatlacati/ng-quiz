import { CheckQuestionStrategy } from "./CheckQuestionStrategy";
import {OneExampleQuestion} from "../../model/OneExampleQuestion";
import Question from "../../model/Question";

export class OneExampleCheckStrategy implements CheckQuestionStrategy {
  check(question: Question): number {
    const oneExampleQuestion = question as OneExampleQuestion;
    return oneExampleQuestion.choices.some((correctChoice) => correctChoice === oneExampleQuestion.userAnswer) ? 1.0 : 0.0;
  }
}
