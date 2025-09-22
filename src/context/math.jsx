import { createContext, useState, useEffect } from "react";

const MathContext = createContext();

function Provider({children}){

    const [bill, setBill] = useState(0);
    const [people, setPeople] = useState(1);
    const [percent, setPercent] = useState(0);

    const [tip, setTip] = useState(0);
    const [total, setTotal] = useState(0);

    const [localPercent, setLocalPercent] = useState('');
    const [localBill, setLocalBill] = useState('');
    const [localPeople, setLocalPeople] = useState('');

    useEffect(() => {
        if(bill > 0 && percent > 0 && people > 0){
            setTip((bill * (percent * 0.01))/people);
        } else {
            setTip(0);
        }
    }, [bill, percent, people]);

    useEffect(()=>{
        if(bill > 0 && people > 0){
            setTotal(bill / people + tip);
        } else {
            setTotal(0);
        }
    },[bill, people, tip]);

    const getBill = (e) => {
        setBill(Number(e.target.value));
        setLocalBill(e.target.value);
    };

    const getPeople = (e) => {
        const value = Number(e.target.value);
        setPeople(value >= 0 ? value : 0);
        setLocalPeople(e.target.value);
    };

    const onClickPercentHandler = (e) =>{
        setPercent(Number(e.target.value));
        setLocalPercent('');
    }

    const onChangePercentHandler = (e) =>{
        setPercent(Number(e.target.value));
        setLocalPercent(e.target.value);
    }

    const reset = () =>{
        setBill(0);
        setPeople(1);
        setPercent(0);
        setLocalPercent('');
        setLocalBill('');
        setLocalPeople('');
    }

    const valueToShare = {
        tip,
        total,
        bill,
        people,
        percent,
        localPercent,
        localBill,
        localPeople,
        getBill,
        getPeople,
        onClickPercentHandler,
        onChangePercentHandler,
        reset,
    }

    return <MathContext.Provider value={valueToShare}>
        {children}
    </MathContext.Provider>

}

export {Provider};
export default MathContext;