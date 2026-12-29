class TipCalculatorComponent {
  #btn = /**@type {HTMLButtonElement} */ (document.querySelector('.reset-btn'));
  #form = /**@type {HTMLFormElement}*/ (document.getElementById('form'));
  constructor() {
    this.#form?.addEventListener('input', this.#handleFormInput.bind(this));

    // Add the click even to the button to enable the user click reset and clear the input fields to their default.
    this.#btn?.addEventListener('click', this.#handleReset.bind(this));
  }

  /**
   * This function handles the tip calculator reset.
   * @param {Event} evtObj - The input event.
   */
  #handleReset(evtObj) {
    // Get the bill input
    const bill = /**@type {HTMLInputElement} */ (
      document.getElementById('bill')
    );
    const billErrorMessage = /**@type {HTMLSpanElement} */ (
      document.querySelector('.bill-section .errormessage')
    );
    bill.value = '';
    this.#inputState(bill, billErrorMessage);

    // Get the custom-tip input
    const customTip = /**@type {HTMLInputElement}*/ (
      document.getElementById('tip-custom')
    );
    const customTipErrorMessage = /**@type {HTMLSpanElement} */ (
      document.querySelector('.custom-tip-input .errormessage')
    );
    customTip.value = '';
    this.#inputState(customTip, customTipErrorMessage);

    // Get the radio-tip input
    const tipOptions = /** @type {NodeList} */ (
      document.querySelectorAll("input[type='radio']")
    );

    // We change the NodeList into an array
    const arrayOfTipOptions = /**@type {HTMLInputElement[]}*/ (
      Array.from(tipOptions)
    );

    arrayOfTipOptions.forEach(
      (arrayOfTipOption) => (arrayOfTipOption.checked = false)
    );

    // Get the number of people input
    const numOfPeople = /**@type {HTMLInputElement}*/ (
      document.getElementById('number-of-people')
    );
    numOfPeople.value = '';
    const numOfPeopleErrorMessage = /**@type {HTMLSpanElement} */ (
      document.querySelector('.number-of-people-section .errormessage')
    );
    this.#inputState(numOfPeople, numOfPeopleErrorMessage);

    // Get the tip amount per person output.
    const outputTipAmountPerPerson = /**@type {HTMLOutputElement} */ (
      document.querySelector('.tip-per-person')
    );
    outputTipAmountPerPerson.value = `₦0.00`;

    // Get the total per person output
    const outputTotalPerPerson = /**@type {HTMLOutputElement} */ (
      document.querySelector('.total-per-person')
    );
    outputTotalPerPerson.value = `₦0.00`;

    // Set the button to its default state
    if (!(evtObj.currentTarget instanceof HTMLButtonElement)) return;
    evtObj.currentTarget.setAttribute('disabled', '');
  }

  /**
   * Takes the values of the inputs and parses them as numbers.
   * @param {string} bill - The bill amount as a string.
   * @param {string} tipPercentage - The tip percentage as a string.
   * @param {string} numOfPeople - The number of people as a string.
   * @returns {number[]} The parsed bill, tip percentage, and number of people.
   */
  #changeToNumber(bill, tipPercentage, numOfPeople) {
    const ZERO = 0;
    const MAXPERCENTAGE = 100;

    // Validate the user input which will enable us show the error message or even remove the error message.
    const [billAmount, tipPercentageValue, numOfPeopleValue] =
      this.#validateInputs(
        bill,
        tipPercentage,
        numOfPeople,
        ZERO,
        MAXPERCENTAGE
      );

    // const billAmount = parseFloat(bill) || ZERO;
    // const tipPercentageValue = parseFloat(tipPercentage) || ZERO;
    // const numOfPeopleValue = parseFloat(numOfPeople) || ZERO;
    const calculatorInputs = new Array(
      billAmount,
      tipPercentageValue,
      numOfPeopleValue
    );

    return calculatorInputs;
  }

  /**
   * Determines the state of the user input depending on the number that the user enters.
   * @param {HTMLInputElement} inputElement - The Input Element that the user enters.
   * @param {HTMLSpanElement} errormessage - The error message depending on the state.
   * @param {boolean} condition - The condition for showing and removing the error message.
   */
  #inputState(inputElement, errormessage, condition = false) {
    if (condition) {
      inputElement.setAttribute('aria-invalid', 'true');
      inputElement.classList.add('error');
      errormessage.classList.remove('hidden');
      errormessage.removeAttribute('aria-hidden');
    } else {
      inputElement.removeAttribute('aria-invalid');
      inputElement.classList.remove('error');
      errormessage.classList.add('hidden');
      errormessage.setAttribute('aria-hidden', 'true');
    }
  }

  /**
   * This method validates the user input and then calls a function to calculate the desired results.
   * @param {string} billAsString - The bill to the paid.
   * @param {string} tipPercentageAsString - The tip given.
   * @param {string} numOfPeopleAsString - The number of persons or person.
   * @param {number} ZERO - Used for the condition.
   * @param {number} MAXPERCENTAGE - Used for the condition.
   * @returns {number[]} - Returns an array of numbers.
   */
  #validateInputs(
    billAsString,
    tipPercentageAsString,
    numOfPeopleAsString,
    ZERO,
    MAXPERCENTAGE
  ) {
    const bill = /**@type {HTMLInputElement} */ (
      document.getElementById('bill')
    );
    const numOfPeople = /**@type {HTMLInputElement}*/ (
      document.getElementById('number-of-people')
    );
    const customTip = /**@type {HTMLInputElement}*/ (
      document.getElementById('tip-custom')
    );
    const numOfPeopleErrorMessage = /**@type {HTMLSpanElement} */ (
      document.querySelector('.number-of-people-section .errormessage')
    );
    const customTipErrorMessage = /**@type {HTMLSpanElement} */ (
      document.querySelector('.custom-tip-input .errormessage')
    );
    const billErrorMessage = /**@type {HTMLSpanElement} */ (
      document.querySelector('.bill-section .errormessage')
    );

    // The input state for the bill
    this.#inputState(bill, billErrorMessage, parseFloat(billAsString) === ZERO);
    this.#inputState(
      customTip,
      customTipErrorMessage,
      parseFloat(tipPercentageAsString) > MAXPERCENTAGE
    );
    this.#inputState(
      numOfPeople,
      numOfPeopleErrorMessage,
      parseFloat(numOfPeopleAsString) === ZERO
    );

    const billAmount = parseFloat(billAsString) || ZERO;
    const tipPercentageValue =
      parseFloat(tipPercentageAsString) > MAXPERCENTAGE
        ? ZERO
        : parseFloat(tipPercentageAsString) || ZERO;
    const numOfPeopleValue = parseFloat(numOfPeopleAsString) || ZERO;

    return [billAmount, tipPercentageValue, numOfPeopleValue];
  }

  /**
   * This method calculates the tip per person.
   * @param {number} amount - The bill.
   * @param {number} tip - The tip percentage.
   * @param {number} person - The number of people.
   * @returns {number} - Returns tip per person.
   */
  #calcTipPerPerson(amount, tip, person) {
    const PERCENT = 100;
    const tipPerPerson = (amount * (tip / PERCENT)) / person;
    return tipPerPerson;
  }

  /**
   * This method calculates the total per person.
   * @param {number} amount - The bill.
   * @param {number} tip - The tip percentage.
   * @param {number} person - The number of people.
   * @returns {number} - Returns total per person .
   */
  #calcTotalPerPerson(amount, tip, person) {
    const PERCENT = 100;
    const totalPerPerson = (amount + amount * (tip / PERCENT)) / person;
    return totalPerPerson;
  }

  /**
   * This function displays the tip amount / person.
   * @param {HTMLOutputElement} element - The output element.
   * @param {number} tipAmountPerPerson - The value of the tip amount per person to be displayed.
   */
  #tipAmountPerPerson(element, tipAmountPerPerson) {
    if (!Number.isFinite(tipAmountPerPerson)) {
      element.value = `₦0.00`;
    } else {
      //Using the Intl.NumberFormat() constructor
      element.value = new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN'
      }).format(tipAmountPerPerson);
    }
  }

  /**
   * This function displays the total / person.
   * @param {HTMLOutputElement} element - The output element.
   * @param {number} totalPerPerson - The value of the total amount per person to be displayed.
   */
  #totalPerPerson(element, totalPerPerson) {
    if (!Number.isFinite(totalPerPerson)) {
      element.value = `₦0.00`;
    } else {
      element.value = new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN'
      }).format(totalPerPerson);
    }
  }

  /**
   * Handles changes to the calculator form inputs.
   * @param {Event} evtObj - The input event.
   * @returns {void} - Returns nothing.
   */
  #handleFormInput(evtObj) {
    const bill = /**@type {HTMLInputElement} */ (
      document.getElementById('bill')
    );
    const numOfPeople = /**@type {HTMLInputElement}*/ (
      document.getElementById('number-of-people')
    );
    const customTip = /**@type {HTMLInputElement}*/ (
      document.getElementById('tip-custom')
    );
    const tipOptions = /** @type {NodeList} */ (
      document.querySelectorAll("input[type='radio']")
    );

    const outputTipAmountPerPerson = /**@type {HTMLOutputElement} */ (
      document.querySelector('.tip-per-person')
    );

    const outputTotalPerPerson = /**@type {HTMLOutputElement} */ (
      document.querySelector('.total-per-person')
    );

    const arrayOfTipOptions = /**@type {HTMLInputElement[]}*/ (
      Array.from(tipOptions)
    );

    /**@type {string}*/
    let tipPercentage = customTip.value;

    if (!(evtObj.target instanceof HTMLInputElement)) return;

    // Remove the disabled attribute when the user triggers the input event.
    this.#btn.removeAttribute('disabled');

    switch (evtObj.target) {
      case bill:
        bill.value = evtObj.target.value
          .replace(/[^0-9.]/g, '')
          .replace(/(\..*)\./g, '$1');
        break;

      case customTip:
        arrayOfTipOptions.forEach(
          (arrayOfTipOption) => (arrayOfTipOption.checked = false)
        );
        customTip.value = evtObj.target.value
          .replace(/[^0-9.]/g, '')
          .replace(/(\..*)\./g, '$1')
          ? evtObj.target.value
              .replace(/[^0-9.]/g, '')
              .replace(/(\..*)\./g, '$1') + '%'
          : '';
        tipPercentage = customTip.value;
        break;

      case numOfPeople:
        numOfPeople.value = evtObj.target.value.replace(/\..*|[^0-9]/g, '');
        break;
    }

    arrayOfTipOptions.forEach(function (arrayTipOption) {
      if (!arrayTipOption.checked) return;
      customTip.value = '';
      tipPercentage = `${arrayTipOption.value}%`;
    });

    const [amount, tip, people] = this.#changeToNumber(
      bill.value,
      tipPercentage,
      numOfPeople.value
    );

    // Call the function that calculates the tip per person.
    const tipAmountPerPerson = this.#calcTipPerPerson(amount, tip, people);

    // Call the function that calculates the total per person.
    const totalPerPerson = this.#calcTotalPerPerson(amount, tip, people);

    // Display the tipPerPerson to the user.
    this.#tipAmountPerPerson(outputTipAmountPerPerson, tipAmountPerPerson);

    // Display the totalPerPerson to the user.
    this.#totalPerPerson(outputTotalPerPerson, totalPerPerson);
  }
}

new TipCalculatorComponent();
