import {CheckQuestionStrategy} from "./checkstrategy/CheckQuestionStrategy";
import {FillBlankCheckStrategy} from "./checkstrategy/FillBlankCheckStrategy";
import {MultipleChoiceCheckStrategy} from "./checkstrategy/MultipleChoiceCheckStrategy";
import {MultipleAnswerCheckStrategy} from "./checkstrategy/MultipleAnswerCheckStrategy";
import {OneExampleCheckStrategy} from "./checkstrategy/OneExampleCheckStrategy";
import {DefaultCheckStrategy} from "./checkstrategy/DefaultCheckStrategy";

export class CheckStrategyChooser {
  private static strategies: Map<string, CheckQuestionStrategy> =
    new Map<string, CheckQuestionStrategy>([
      ["FillBlankQuestion", new FillBlankCheckStrategy()],
      ["MultipleChoiceQuestion", new MultipleChoiceCheckStrategy()],
      ["MultipleAnswerQuestion", new MultipleAnswerCheckStrategy()],
      ["OneExampleQuestion", new OneExampleCheckStrategy()]
    ]);

  public static getStrategy(className: string): CheckQuestionStrategy {
    return this.strategies.get(className) || new DefaultCheckStrategy();
  }
}
