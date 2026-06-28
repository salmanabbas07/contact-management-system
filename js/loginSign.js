let sign_form = document.getElementById("sign_btn");
sign_form.onclick = function () {

    let user = btoa(document.getElementById("sign_user").value);
    let email = btoa(document.getElementById("sign_email").value);
    let phone = btoa(document.getElementById("sign_phone").value);
    let pass = btoa(document.getElementById("sign_pass").value);

    let user_object_data = {
        Name: user,
        Email: email,
        Phone: phone,
        Password: pass,
    };

    let user_text_data = JSON.stringify(user_object_data); // convert to sting formate

    if (user != "" && email != "" && phone != "" && pass != "") {
        localStorage.setItem(email, user_text_data);

        let sign_btn = document.getElementById("sign_btn");
        sign_btn.style.background = "#0fd72aff";
        sign_btn.innerHTML = "Sign-Up Successful !";


        setTimeout(function () {
            sign_btn.style.background = "linear-gradient(to right, #E100FF, #7F00FF)";
            sign_btn.innerHTML = "Sign-Up";
            let signup_form = document.getElementById("signup_form")
            signup_form.reset();
        }, 3000)





        return false;
    }



}

let email_input = document.getElementById("sign_email");
email_input.onchange = () => {

    let email = btoa(document.getElementById("sign_email").value);
    let exist_id = document.getElementById("exist_id");
    let exist_mark = document.getElementById("exist_mark");
    let sign_btn = document.getElementById("sign_btn");

    if (localStorage.getItem(email) != null) {
        exist_id.style.display = "block";
        exist_mark.style.display = "block";
        email_input.style.borderBottom = "2px solid red";;
        sign_btn.style.background = "gray";

        sign_btn.disabled = true;





        email_input.onclick = () => {

            exist_id.style.display = "none";
            exist_mark.style.display = "none";
            email_input.style.borderBottom = "";
            email_input.value = "";
            sign_btn.style.background = "linear-gradient(to right, #E100FF, #7F00FF)";

            sign_btn.disabled = false;
        }
    }
}


// login page 

let login_form = document.getElementById("login_btn");
login_form.onclick = () => {

    let login_email = document.getElementById("login_email");
    let login_pass = document.getElementById("login_pass");

    let email_mark = document.getElementById("login_email_mark");
    let email_warning = document.getElementById("login_email_warning");
    let pass_mark = document.getElementById("login_pass_mark");
    let pass_warning = document.getElementById("login_pass_warning");

    if (login_email.value === "" || login_pass.value === "") {

        if (login_email.value == "" && login_pass.value == "") {
            a.style.display = "block";
            b.style.display = "block";
            login_email.style.borderBottom = "2px solid red";
            login_pass.style.borderBottom = "2px solid red";
            // login_err.innerText = "All feild are Empty !"
            alert("All feild are Empty !");


            login_email.onclick = () => {
                a.style.display = "none";
                login_email.style.borderBottom = "";
                // email_err.innerText = "";




            }

            login_pass.onclick = () => {
                b.style.display = "none";
                login_pass.style.borderBottom = "";
                // login_pass_err.innerText = "";



            }




        }



        return false;

    }
    // return false; // agar koi field empty hai to yahin ruk jao
// }



if (localStorage.getItem(btoa(login_email.value)) == null) {
    // email_mark.style.marginTop = "261px";
    email_warning.style.display = "block";
    login_email.style.borderBottom = "2px solid red";





    login_email.onclick = ()=>{
      email_warning.style.display = "none";
      login_email.style.borderBottom = "";
    // email_mark.style.marginTop = "268px";



    }
}
else {
    let text_data = localStorage.getItem(btoa(login_email.value));
    let object_data = JSON.parse(text_data);
    // alert(object_data.useremail);
    let correct_email = object_data.Email;
    let correct_pass = object_data.Password;

    if (btoa(login_email.value) == correct_email) {

        if (btoa(login_pass.value) == correct_pass) {
            
            sessionStorage.setItem("user",btoa(login_email.value));
            // window.location.replace("../profile/profile.html");
            window.location.replace("./profile/profile.html");


        } 
        else {

            // login_pass != correct_pass
            // alert("wrong password");
            // pass_mark.style.display = "block";
            pass_warning.style.display = "block";
            login_pass.style.borderBottom = "2px solid red";
            // pass_mark.style.marginTop = "321px";
    



            login_pass.onclick = ()=>{

                pass_warning.style.display = "none";
                login_pass.style.borderBottom = "";
            }


        }

    }

}
return false;
}




