import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  increment,
  decrement,
  incrementByAmount,
  reset,
  setStep,
  selectCount,
  selectStep
} from '../store/slices/counterSlice';
import Button from './Button';
import Input from './Input';
import './Counter.css';

const Counter = () => {
  const count = useSelector(selectCount);
  const step = useSelector(selectStep);
  const dispatch = useDispatch();

  const handleStepChange = (e) => {
    const value = parseInt(e.target.value) || 1;
    dispatch(setStep(value));
  };

  const handleIncrementByAmount = () => {
    const amount = parseInt(prompt('Enter amount to increment by:')) || 0;
    if (amount) {
      dispatch(incrementByAmount(amount));
    }
  };

  return (
    <div className="counter-container">
      <h2>Redux Counter Example</h2>
      
      <div className="counter-display">
        <span className="counter-value">{count}</span>
      </div>

      <div className="counter-controls">
        <Button
          variant="danger"
          onClick={() => dispatch(decrement())}
        >
          - {step}
        </Button>
        
        <Button
          variant="primary"
          onClick={() => dispatch(increment())}
        >
          + {step}
        </Button>
      </div>

      <div className="counter-step">
        <Input
          type="number"
          label="Step Amount"
          value={step}
          onChange={handleStepChange}
          min="1"
          className="step-input"
        />
      </div>

      <div className="counter-actions">
        <Button
          variant="secondary"
          onClick={handleIncrementByAmount}
        >
          Add Custom Amount
        </Button>
        
        <Button
          variant="outline"
          onClick={() => dispatch(reset())}
        >
          Reset to 0
        </Button>
      </div>

      <div className="counter-info">
        <p><strong>Current State:</strong></p>
        <pre>
{`{
  value: ${count},
  step: ${step}
}`}
        </pre>
      </div>
    </div>
  );
};

export default Counter; 