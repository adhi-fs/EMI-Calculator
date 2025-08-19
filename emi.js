var result=document.getElementById('result')
function emiCalc(){
    var p=parseFloat(document.getElementById('p').value)
    var n=parseFloat(document.getElementById('n').value)
    var r=parseFloat(document.getElementById('r').value)
    if(isNaN(p) || isNaN(n) || isNaN(r) || p<=0 || n<=0 || r<=0 ){
        alert("Enter  valid details")
        return;
    }
    r=r/(12*100)
    n=n*12
    var emi=(p*r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1)
    var totalPayment=emi*n
    var totalInterest=totalPayment-p
    result.innerText="Monthly EMI: "+emi.toFixed(2)
    document.getElementById('Interest').innerText="Total Interest:"+totalInterest.toFixed(2)
    document.getElementById('Total').innerText="Total Payment:"+totalPayment.toFixed(2)
}