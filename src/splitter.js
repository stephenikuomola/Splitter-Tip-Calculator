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


    // Input validation: if Bill or Number of people is 0, display an inline error message: “Can’t be zero”.

  }
}

new TipCalculatorComponent();
