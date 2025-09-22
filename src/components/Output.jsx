import '../css/Output.css'
import MathContext from '../context/math';
import { useContext } from 'react';


function Output(){

    const { 
        tip,
        total,
        reset} = useContext(MathContext);

    return(
        <div className='output__section'>
            <div className='output__section-tip'>
                <div className='output__section-tip-text'>
                    <p className='output__section-tip-title output__section-title'>Tip Amount</p>
                    <p className='output__section-tip-label output__section-label'>/ person</p>
                </div>
                <div>
                    <p className='output__section-tip-result output__section-result'>${tip}</p>
                </div>
            </div>
            <div className='output__section-total'>
                <div className='output__section-total-text'>
                    <p className='output__section-total-title output__section-title'>Total</p>
                    <p className='output__section-total-label output__section-label'>/ person</p>
                </div>
                <div>
                    <p className='output__section-total-result output__section-result'>${total}</p>
                </div>
            </div>
            <button onClick={reset} className={`output__section-reset ${(tip == 0) && (total==0) && 'deactive'}`}>RESET</button>
        </div>
    );
}

export default Output;