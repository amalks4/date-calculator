async function calculateDate() {
  let firstInput = document.getElementById('inpOne').value;
  let secondInput = document.getElementById('inpTwo').value;
  let selectValue = document.getElementById('selectOption').value;

  if (firstInput && secondInput && selectValue) {
    let obj = {};
    obj.convertDate = await new Date(secondInput) - new Date(firstInput);
    obj.select = selectValue;
    //console.log(obj.convertDate)
    switch (obj.select) {
      case 'Year':
        let getYear = await obj.convertDate / 1000 / 60 / 60 / 24 / 365;
        obj.convertResult = getYear;
        //console.log(getYear)
        break;
      case 'Month':
        let getMonth = await obj.convertDate / 1000 / 60 / 60 / 24 / 30;
        obj.convertResult = getMonth;
        break;
      case 'Weak':
        let getWeak = await obj.convertDate / 1000 / 60 / 60 / 24 / 7;
        obj.convertResult = getWeak;
        break;
      case 'Day':
        let getDay = await obj.convertDate / 1000 / 60 / 60 / 24;
        obj.convertResult = getDay;
        break;
      case 'Hour':
        let getHour = await obj.convertDate / 1000 / 60 / 60;
        obj.convertResult = getHour;
        break;
      case 'Minute':
        let getMinute = await obj.convertDate / 1000 / 60;
        obj.convertResult = getMinute;
        break;
      case 'Second':
        let getSecond = await obj.convertDate / 1000;
        obj.convertResult = getSecond;
        break;
    }

    let result = obj.convertResult;
    let countNoun = result == 1 ? '' : "'s";
    
    let printData = `${result} ${obj.select}${countNoun}`;
    document.getElementById('displayDataInput').value = printData;
  
  }
  
    
}

const clearDisplayInput = () => {
  document.getElementById('displayDataInput').value = '';
  document.getElementById('inpOne').value = '';
  document.getElementById('inpTwo').value = '';
  document.getElementById('selectOption').value = '';
}


document.getElementById('calculate').addEventListener('click', calculateDate);
document.getElementById('clr').addEventListener('click', clearDisplayInput);