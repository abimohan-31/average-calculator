// alert()
 function calc_Average() {
    event.preventDefault();

    const n1 = parseInt(document.getElementById("num1").value);
    const n2 = parseInt(document.getElementById("num2").value);
    const n3 = parseInt(document.getElementById("num3").value);
    const n4 = parseInt(document.getElementById("num4").value);
    let sum;
    let ave;

       
        sum = n1 + n2 + n3 + n4;
        ave = sum / 4

        document.getElementById("demo").innerHTML = `Average: ${ave}`;

    }

   
    function clearAll() {
        document.getElementById("num1").value = "";
        document.getElementById("num2").value = "";
        document.getElementById("num3").value = "";
        document.getElementById("num4").value = "";
        document.getElementById("demo").innerText = "";

    }