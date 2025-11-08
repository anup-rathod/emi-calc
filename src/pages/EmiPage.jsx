import React, { useState } from 'react'

function EmiPage() {

    // const [formData, setFormData] = useState({
    //     loanAmount: "",
    //     annualInterestRate: "",
    //     loanTerm: 0 
    // })

    const [loanAmount, setLoanAmount] = useState(0)
    const [annualInterest, setAnnualInterest] = useState(0)
    const [loanTerm, setLoanTerm] = useState(0)

    const [emiValue, setEmiValue] = useState(0)
    const [totalPayment, setTotalPayment] = useState(0)



    function calculatEMI () {
        // Principal
        const P = loanAmount
        // Rate of Interest 
        const R = annualInterest / 1200
        console.log(R)
        // tenure   year * month
        const N = loanTerm * 12

        // P x R x (1+R)^N / [(1+R)^N-1]

        if(loanAmount === 0 || annualInterest === 0 || loanTerm === 0){
            alert("All fields are required");
        }
        
        const emi = P * R * (Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
        const totalPayment = loanAmount * annualInterest/100 * (Math.pow(1 + annualInterest/100, loanTerm)) / (Math.pow(1 + annualInterest/100, loanTerm) - 1);
        setTotalPayment(totalPayment)
        console.log(emi)
        setEmiValue(emi.toFixed(2))
    }

  return (
    <div className='container mx-auto' >
        <h1 className='text-2xl '>EMI Calculator</h1>
        <div>
        <label htmlFor="loanAmount">Loan Amount: </label>
        <input type="text" name="loanAmount" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)}/> <br />
        </div>
        <div>
        <label htmlFor="annualInterestRate">Annual Interest Rate: </label>
        <input type="text" name="annualInterestRate" value={annualInterest} onChange={(e) => setAnnualInterest(e.target.value)}/> <br />
        </div>
        <div>
        <label htmlFor="loanTerm">Loan Term: </label>
        <input type="number" name="loanTerm" value={loanTerm} onChange={(e) => setLoanTerm(e.target.value)}/> <br />
        </div><br />
        <button  style={{backgroundColor: "blue", color: "white", padding: "5px", border: "2px solid black", borderRadius: "2%" }} onClick={calculatEMI}>Calculate EMI</button> <br />

        Monthly Payment : Rs.{emiValue}
        Total Payment: Rs.{totalPayment}
        {/* Total Interest: Rs.{totalInterest} */}
    </div>
  )
}

export default EmiPage