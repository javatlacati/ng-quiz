import MultipleChoiceQuestion from "./MultipleChoiceQuestion";

export default class MultipleAnswerQuestion extends MultipleChoiceQuestion {

  public _correctAnswers: string[];

  /**
   * Constructs a choice question with no choices.
   */
  constructor(vettedness: string) {
    super(vettedness);
    this.choices = [];
    this._correctAnswers = [];
  }

  /**
   * Adds an answer choice to this question.
   *
   * @param choice the choice to add
   * @param correct true if this is the correct choice, false otherwise
   */
  setChoice(choice: string, correct: boolean) {
    this.choices.push(choice);
    this.correctAnswers.push(`${correct}`);
    if (correct) {
      this.userAnswer = JSON.stringify(this.correctAnswers);//`${this.choices.length}`
    }
  }

  set answer(answer: string) {
    this._answer = answer;
//        int correctAnswer = choices.indexOf(answer);
  }

  get answer(): string {
    return this._answer; //JSON.stringify(this.correctAnswers)
  }

  // set answer(answer: string) {
  //     this._correctAnswers.push(answer);
  // }
  //
  // get answer() {
  //     return JSON.stringify(this._correctAnswers);
  // }

  get correctAnswers() {
    return this._correctAnswers;
  }

  public set correctAnswers(value: string[]) {
    this._correctAnswers = value;
  }

  checkQuestionProvidingAnswer(answer: string) {
    this.userAnswer = answer;
    return this.checkQuestion();
  }

  /**
   * @return
   */
  display() {

    let display = `${this._text}<br><br>`;

    // for (let i = 0; i < this.choices.length; i++) {
    //   let choiceNumber = i + 1;
    //   display += `${choiceNumber}: ${this.choices[i]}<br>`;
    // }

    return display;

  }

}
