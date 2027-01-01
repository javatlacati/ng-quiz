import Question from "../../model/Question";

export interface CheckQuestionStrategy {
  check(question: Question): number;
}
