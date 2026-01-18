const disp=document.getElementById("inputt");

const display = (input)=>{
    disp.value+=input;
}
const clearIP = () =>{
    disp.value="";
}

const calculate = () =>{
    try{
        disp.value=new Function('return '+ disp.value)();
    }
    catch(error){
        disp.value="Error";
    }
}