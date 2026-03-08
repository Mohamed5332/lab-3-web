let display = document.querySelector('.display');
let numbers_operations = document.querySelector('.NumbersAndOperations');



numbers_operations.addEventListener('click' , (event)=>{
    if(event.target.tagName === "BUTTON"){    
       switch(event.target.textContent)
       {
            case "AC" : // works correctly.
                AC();
                break; 
            case "=":
                display.textContent = equal();
                break;    
            default : 
                display_on_screen(event.target.textContent);    
        }
}
   
});



function display_on_screen(sentence)
{
    display.textContent += sentence;
}

function equal()
{
    try 
    {
        let result =  math.evaluate(display.textContent);
        return result;
    }
    catch(error)
    {
        return "Invalid arguments";
    }

}

function AC()
{
    display.textContent = "";
}




