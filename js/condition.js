

let login_link = document.getElementById("login_link");
let sign_link = document.getElementById("sign_link");
let login_page = document.getElementById("login_page");
let sign_up = document.getElementById("sign_up");

login_link.onclick = () => {
    login_page.style.display = "none";
    sign_up.style.display = "block";
}

sign_link.onclick = () => {
    sign_up.style.display = "none";
    login_page.style.display = "block";
    login_page.className = "animate__animated animate__flipInY";
}


// login page condition


// let login_btn = document.getElementById("login_btn");
// login_btn.onclick = () => {

//     let a = document.getElementById("a");
//     let b = document.getElementById("b");
//     let c = document.getElementById("c");
//     let d = document.getElementById("d");
//     let e = document.getElementById("e");
//     let f = document.getElementById("f");
//     let login_email = document.getElementById("login_email");
//     let login_pass = document.getElementById("login_pass");
//     let login_err = document.getElementById("login_err");
//     let email_err = document.getElementById("email_err");
//     let login_pass_err = document.getElementById("login_pass_err");



//     if (login_email.value == "" && login_pass.value == "") {
//         a.style.display = "block";
//         b.style.display = "block";
//         login_email.style.borderBottom = "2px solid red";
//         login_pass.style.borderBottom = "2px solid red";
//         // login_err.innerText = "All feild are Empty !"
//         alert("All feild are Empty !");


//         login_email.onclick = () => {
//             a.style.display = "none";
//             login_email.style.borderBottom = "";
//             email_err.innerText = "";




//         }

//         login_pass.onclick = () => {
//             b.style.display = "none";
//             login_pass.style.borderBottom = "";
//             login_pass_err.innerText = "";



//         }
          



//     }

  

//     return false;
    
// }

let login_email = document.getElementById("login_email");
login_email.onblur = () => {
    let login_email = document.getElementById("login_email");
    let email_err = document.getElementById("email_err");
    let email_input = document.getElementById("login_email").value;

    if (email_input == "") {
        login_email.style.borderBottom = "2px solid red";
        // email_err.innerText = "pls enter username->";
        email_err.style.marginTop = "235px";



        login_email.onclick = () => {
            login_email.style.borderBottom = "none";
            email_err.innerText = "";
            // email_err.style.marginTop = "400px";
            // a.style.display = "none";



        }
    }

// return false;
}


let login_pass = document.getElementById("login_pass");
login_pass.onblur = () => {
    let login_email = document.getElementById("login_pass");
    let login_pass_err = document.getElementById("login_pass_err");
    let pass_input = document.getElementById("login_pass").value;
    let b = document.getElementById("b");



    if (pass_input == "") {
        login_pass.style.borderBottom = "2px solid red";
        // login_pass_err.innerText = "pls enter password->";
        login_pass_err.style.marginTop = "300px";




        login_pass.onclick = () => {
            // b.style.display = "none";
            login_pass.style.borderBottom = "none";
            login_pass_err.innerText = "";



        }
    }

// return false;
}


// sign up condition




let sign_btn = document.getElementById("sign_btn");
sign_btn.onclick = () => {

    let c = document.getElementById("c");
    let d = document.getElementById("d");
    let e = document.getElementById("e");
    let f = document.getElementById("f");
    let sign_user = document.getElementById("sign_user");
    let sign_email = document.getElementById("sign_email");
    let sign_pass = document.getElementById("sign_pass");
    let sign_phone = document.getElementById("sign_phone");

    let sign_user_err = document.getElementById("sign_user_err");
    let sign_email_err = document.getElementById("sign_email_err");
    let sign_pass_err = document.getElementById("sign_pass_err");
    let sign_phone_err = document.getElementById("sign_phone_err");

    let sign_err = document.getElementById("sign_err");

    if (sign_email.value == "" && sign_pass.value == "" && sign_user.value == "" && sign_phone.value == "") {
        c.style.display = "block";
        d.style.display = "block";
        e.style.display = "block";
        f.style.display = "block";

        sign_user_err.style.display = "none";
        sign_email_err.style.display = "none";
        sign_phone_err.style.display = "none";
        sign_pass_err.style.display = "none";


        sign_email.style.borderBottom = "2px solid red";
        sign_pass.style.borderBottom = "2px solid red";
        sign_user.style.borderBottom = "2px solid red";
        sign_phone.style.borderBottom = "2px solid red";

        // login_err.innerText = "All feild are Empty !"
        alert("All feild are Empty !");


        sign_user_err.style.display = "none";
        sign_email_err.style.display = "none";
        sign_phone_err.style.display = "none";
        sign_pass_err.style.display = "none";

        sign_user.onclick = () => {
            c.style.display = "none";
            sign_user.style.borderBottom = ""

        }

        sign_email.onclick = () => {
            d.style.display = "none";
            sign_email.style.borderBottom = ""

        }

        sign_phone.onclick = () => {
            e.style.display = "none";
            sign_phone.style.borderBottom = ""

        }

        sign_pass.onclick = () => {
            f.style.display = "none";
            sign_pass.style.borderBottom = ""


        }


    }

    return false;

}

let sign_user = document.getElementById("sign_user");
sign_user.onblur = () => {
    let sign_user = document.getElementById("sign_user");
    let sign_user_err = document.getElementById("sign_user_err");
    let sign_user_err_input = document.getElementById("sign_user").value;

    if (sign_user_err_input == "") {
        sign_user.style.borderBottom = "2px solid red";
        sign_user_err.style.display = "block";
        



        sign_user.onclick = () => {
            sign_user.style.borderBottom = "none";
            sign_user_err.style.display = "none";
            



        }
    }


}

let sign_email = document.getElementById("sign_email");
sign_email.onblur = () => {
    let sign_email = document.getElementById("sign_email");
    let sign_email_err = document.getElementById("sign_email_err");
    let sign_email_err_input = document.getElementById("sign_email").value;

    if (sign_email_err_input == "") {
        sign_email.style.borderBottom = "2px solid red";
        sign_email_err.style.display = "block";
        



        sign_email.onclick = () => {
            sign_email.style.borderBottom = "none";
            sign_email_err.style.display = "none";
            



        }
    }


}

let sign_phone = document.getElementById("sign_phone");
sign_phone.onblur = () => {
    let sign_phone = document.getElementById("sign_phone");
    let sign_phone_err = document.getElementById("sign_phone_err");
    let sign_phone_err_input = document.getElementById("sign_phone").value;

    if (sign_phone_err_input == "") {
        sign_phone.style.borderBottom = "2px solid red";
        sign_phone_err.style.display = "block";
        



        sign_phone.onclick = () => {
            sign_phone.style.borderBottom = "none";
            sign_phone_err.style.display = "none";
            



        }
    }


}

let sign_pass = document.getElementById("sign_pass");
sign_pass.onblur = () => {
    let sign_pass = document.getElementById("sign_pass");
    let sign_pass_err = document.getElementById("sign_pass_err");
    let sign_pass_err_input = document.getElementById("sign_pass").value;

    if (sign_pass_err_input == "") {
        sign_pass.style.borderBottom = "2px solid red";
        sign_pass_err.style.display = "block";
        



        sign_pass.onclick = () => {
            sign_pass.style.borderBottom = "none";
            sign_pass_err.style.display = "none";
            



        }
    }


}




