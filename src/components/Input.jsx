import '../css/Input.css'
import MathContext from '../context/math';
import { useContext } from 'react';
import dolar_icon from '../images/icon-dollar.svg'

function Input(){

    const {percent,
        localPercent, 
        localBill,
        localPeople,
        onClickPercentHandler,
        onChangePercentHandler, 
        getPeople, 
        getBill} = useContext(MathContext);

    return(
        <div className='input__section'>
            <div className='input__section-bill'>
                <p className='input__section-bill-label input__section-label'>Bill</p>
                <input onChange={getBill} value={localBill} className='input__section-bill-input input__section-input' placeholder='0' type="text" />
            </div>
            <div className='input__section-tip'>
                <p className='input__section-tip-label input__section-label'>Select Tip %</p>
                <div className='input__section-tip-inputs'>
                    <button value={5} onClick={onClickPercentHandler} className={`input__section-tip-button ${percent === 5 ? "active" : ""}`}>5%</button>
                    <button value={10} onClick={onClickPercentHandler} className={`input__section-tip-button ${percent === 10 ? "active" : ""}`}>10%</button>
                    <button value={15} onClick={onClickPercentHandler} className={`input__section-tip-button ${percent === 15 ? "active" : ""}`}>15%</button>
                    <button value={25} onClick={onClickPercentHandler} className={`input__section-tip-button ${percent === 25 ? "active" : ""}`}>25%</button>
                    <button value={50} onClick={onClickPercentHandler} className={`input__section-tip-button ${percent === 50 ? "active" : ""}`}>50%</button>
                    <input onChange={onChangePercentHandler} value={localPercent} className='input__section-tip-custominput' placeholder='Custom' type="text" />
                </div>
            </div>
            <div className='input__section-people'>
                <div className='input__section-info'>
                    <p className='input__section-people-label input__section-label'>Number of People</p>
                    { (/^0+$/.test(localPeople)) && <p className='input__section-people-label--warning'>Can't be zero</p> }
                </div>
                
                <input onChange={getPeople} value={localPeople} className={`input__section-people-input input__section-input ${(/^0+$/.test(localPeople)) && 'input__section-input--warning'}`} placeholder='0' type="text" />
            </div>
        </div>
    );
}

export default Input;