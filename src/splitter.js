class TipCalculatorComponent {
  #btn = /**@type {HTMLButtonElement} */ (document.querySelector('.reset-btn'));
  #form = /**@type {HTMLFormElement}*/ (document.getElementById('form'));
  constructor() {
    this.#form?.addEventListener('input', this.#handleFormInput.bind(this));
  }

  /**
   * Handles changes to the calculator form inputs.
   * @param {Event} evtObj - The input event.
   * @returns {void} - Returns nothing.
   */
  #handleFormInput(evtObj) {
    const bill = document.getElementById('bill');
    const numOfPeople = document.getElementById('number-of-people');
    const customTip = document.getElementById('tip-custom');
    const tipOptions = document.querySelectorAll("input[type='radio']");
    // if (!(evtObj.target instanceof HTMLInputElement)) return;

    // Find a way to ensure that the user cannot enter “-” or “+” when entering input field with type of number.
  }
}

new TipCalculatorComponent();
