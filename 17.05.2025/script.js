function calculate(a){
    const n1=document.getElementById('num1');
    const n2=document.getElementById('num2');
    const res=document.getElementById('result');
    const err=document.getElementById('error');

    const num1=parseFloat(n1.value);
    const num2=parseFloat(n2.value);

    if(isNaN(num1)|| isNaN(num2)){
        err.textContent="please input only numbers";
        res.textContent='';
        return;
    }
    err.textContent='';

    let number_result;

    switch(a){
        case '+':
            number_result=num1+num2;
            break;
        case '-':
            number_result=num1-num2;
            break;
        case '*':
            number_result=num1*num2;
            break;
        case '/':
            number_result=num1/num2;
            break;
    }
 res.textContent=`${num1}${a}${num2}=${number_result}`
}