'use client'
import { useState, useEffect } from 'react';

export default function DonateBox() {
    const [windowWidth, setWindowWidth] = useState(0);

    const handleResize = () => {
        setWindowWidth(window.innerWidth);
    };

    useEffect(() => {
        setWindowWidth(window.innerWidth);

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);
    const [donationAmount, m_donationAmount] = useState(0);
    const [otherExpanded, m_otherExpanded] = useState(false);
    const [otherValue, m_otherValue] = useState(NaN);
    function getOptionClass(amt: number) {
        if (amt === donationAmount) {
            return 'donation-selected';
        } else {
            return 'donation-not-selected'
        }
    }
    function checkOther() {
        if (otherValue < 1) {
            m_otherValue(1);
        }
    }
    function getDonationAmt() {
        if (otherExpanded) {
            if (isNaN(otherValue)) {
                return;
            } else {
                const formatted = otherValue.toLocaleString();
                return `$${formatted}`;
            }
        } else {
            const formatted2 = donationAmount.toLocaleString();
            return `$${formatted2}`;
        }
    }
    function getNumericalAmt() {
        if (otherExpanded) {
            if (isNaN(otherValue)) {
                return;
            } else {
                return otherValue;
            }
        } else {
            return donationAmount;
        }
    }
    function getTransactionFee() {
        // @ts-ignore
        return (((getNumericalAmt() + 0.3)/(1 - 0.029)) - getNumericalAmt()).toFixed(2);
    }
    async function handleDonate() {
        return;
        /* // @ts-ignore
        const amt: number  = getNumericalAmt() + parseFloat(getTransactionFee());
        if (!isNaN(amt) && amt !== 0.31 && amt <= 999999) {
            const res = await fetch('/api/pay', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                // @ts-ignore
                body: JSON.stringify({ amount: getNumericalAmt() * 100, transactionFee: Math.round(parseFloat(getTransactionFee()) * 100) })
            });

            const { url } = await res.json();
            window.location.href = url;
        } */
    }
    return(
        <>
            <div className="secondary-section">
                <div className="section-title">One-Time Donation</div>
                <div id="donations-container">
                    { windowWidth > 500 && <div className={getOptionClass(25)} onClick={() => {m_donationAmount(25);m_otherExpanded(false);}}>$25</div> }
                    <div className={getOptionClass(50)} onClick={() => {m_donationAmount(50);m_otherExpanded(false);}}>$50</div>
                    <div className={getOptionClass(100)} onClick={() => {m_donationAmount(100);m_otherExpanded(false);}}>$100</div>
                    <div className={getOptionClass(200)} onClick={() => {m_donationAmount(200);m_otherExpanded(false);}}>$200</div>
                    <div className={getOptionClass(-1)} onClick={() => {m_donationAmount(-1);m_otherExpanded(true);}}>Other</div>
                </div>
                { otherExpanded && <div id="other-amt-container">$<input type="number" inputMode="numeric" id="other-amt" placeholder="Enter a value..." value={otherValue} onChange={(e) => {m_otherValue(parseInt(e.target.value));checkOther()}} /></div> }
            </div>
            { donationAmount !== 0 && <p id="transaction-fee">A transaction fee of ${ !isNaN(getNumericalAmt() as number) ? parseFloat(getTransactionFee()).toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            }) : 0 } will be added so that we receive the full amount of your intended donation.</p> }
            { donationAmount !== 0 && <button id="begin-donation" onClick={handleDonate}>Donate { getDonationAmt() }</button> }
        </>
    )
}