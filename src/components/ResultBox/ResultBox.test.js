import ResultBox from './ResultBox';
import { render, screen, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import userEvent from '@testing-library/user-event';

describe('Component ResultBox', () => {
  it('should render without crashing', () => {
    render(<ResultBox from="PLN" to="USD" amount={100} />);
  });

  it('should render proper info about conversion when PLN -> USD', () => {
    const testCases = [
      { amountPLN: '100', amountUSD: '28.57' },
      { amountPLN: '55', amountUSD: '15.71' },
      { amountPLN: '188', amountUSD: '53.71' },
      { amountPLN: '5', amountUSD: '1.43' },
    ];

    for (const testObj of testCases) {
      render(
        <ResultBox from="PLN" to="USD" amount={Number(testObj.amountPLN)} />
      );

      const resultBox = screen.getByTestId('result-box');
      expect(resultBox).toHaveTextContent(
        `PLN ${testObj.amountPLN}.00 = $${testObj.amountUSD}`
      );

      cleanup();
    }
  });

  it('should render proper info about conversion when USD -> PLN', () => {
    const testCases = [
      { amountUSD: '5', amountPLN: '17.50' },
      { amountUSD: '100', amountPLN: '350.00' },
      { amountUSD: '43', amountPLN: '150.50' },
      { amountUSD: '122', amountPLN: '427.00' },
    ];

    for (const testObj of testCases) {
      render(
        <ResultBox from="USD" to="PLN" amount={Number(testObj.amountUSD)} />
      );

      const resultBox = screen.getByTestId('result-box');
      expect(resultBox).toHaveTextContent(
        `$${testObj.amountUSD}.00 = PLN ${testObj.amountPLN}`
      );

      cleanup();
    }
  });

  it('should render proper info about conversion when from and to are same', () => {
    const testCases = [
      { fromAndTo: 'PLN', amount: '17.50' },
      { fromAndTo: 'USD', amount: '350.00' },
      { fromAndTo: 'PLN', amount: '150.50' },
      { fromAndTo: 'USD', amount: '427.00' },
    ];

    for (const testObj of testCases) {
      render(
        <ResultBox
          from={testObj.fromAndTo}
          to={testObj.fromAndTo}
          amount={Number(testObj.amount)}
        />
      );

      const resultBox = screen.getByTestId('result-box');
      let expectedText;

      if (testObj.fromAndTo === 'PLN') {
        expectedText = `PLN ${testObj.amount} = PLN ${testObj.amount}`;
      } else {
        expectedText = `$${testObj.amount} = $${testObj.amount}`;
      }

      expect(resultBox).toHaveTextContent(expectedText);

      cleanup();
    }
  });

  it('should render proper information when from number is below zero', () => {
    const testCases = [
      { amount: '-5' },
      { amount: '-100' },
      { amount: '-43' },
      { amount: '-122' },
    ];

    for (const testObj of testCases) {
      render(<ResultBox from="USD" to="PLN" amount={Number(testObj.amount)} />);

      const resultBox = screen.getByTestId('result-box');
      expect(resultBox).toHaveTextContent('Wrong value...');

      cleanup();
    }
  });
});
