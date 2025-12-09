

 const populateData = async (value , currency)=>{

    URL = "https://api.currencyapi.com/v3/latest?apikey=cur_live_FZznSHPTE2UmgsEOhhtyF9f6oSLk783DywPE2TOZ";
     "apikey: cur_live_FZznSHPTE2UmgsEOhhtyF9f6oSLk783DywPE2TOZ&base_currency=INR&currencies="+ currency;
    let response = await fetch(URL)
    let data = await response.json();
    console.log(data);
    console.log("yaha tak thik hai");
    for(let key in Objects.keys(data["data"])){
        myString += `<tr>
        <td>${key}</td>
        <td>${data["data"][key]["code"]}</td>
        <td>${data["data"][key]["value"]*value}</td>
        </tr>`;
        
    }
    const table =document.querySelector("tbody");
    table.innerHTML= myString;
 }
  



const btn = document.querySelector(".btn")
btn.addEventListener("click",(e)=>{
        e.preventDefault();
    console.log("button clicked")
    const value = parseInt(document.querySelector("input[name = 'number']").value);
    const currency = document.querySelector("select[name = 'currency']").value;
    populateData(value,currency);
})

