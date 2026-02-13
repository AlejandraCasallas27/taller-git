let SecretNum = Math.floor(Math.random() * 20) + 1;

function VerifyNum() {

    let num = document.getElementById("PlayerNumber").value;
    let message = document.getElementById("message");

    num = Number(num);

    if (num == SecretNum) {
        message.innerHTML = "Got it!";
    }
    else {
        let diff = SecretNum - num;

        if (diff < 0) {
            diff = diff * -1; 
        }

        if (diff <= 3) {
            message.innerHTML = "Hot";
        } else {
            message.innerHTML = "Ice";
        }
    }
}

