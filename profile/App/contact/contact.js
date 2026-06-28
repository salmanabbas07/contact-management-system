// add new contact box



if (sessionStorage.getItem("user") == null) {
    window.location.replace("../../../index.html");
}

else {

    let user_email = sessionStorage.getItem("user");


    // dp profile

    let dp_url = localStorage.getItem(user_email + "Image");
    let profile_dp = document.getElementById("profile_dp");
    profile_dp.style.backgroundImage = "url(" + dp_url + ")";
    profile_dp.style.backgroundSize = "cover";










    let plus_icon = document.getElementById("plus_icon");
    plus_icon.onclick = () => {

        let contact_add_bg = document.getElementById("contact_add_bg");
        contact_add_bg.style.display = "block";
        contact_add_bg.style.transition = "1s";

    }


    //  add contact => close button


    let close_btn = document.getElementById("close_btn");
    close_btn.onclick = () => {

        let contact_add_bg = document.getElementById("contact_add_bg");
        contact_add_bg.style.display = "none";
    }



    // add contact => add btn and condition coding

    let add_btn = document.getElementById("add_btn");
    let add_contact_name = document.getElementById("add_contact_name");
    let add_contact_number = document.getElementById("add_contact_number");

    // start me hi disable
    add_btn.disabled = true;

    // input change hote hi check
    function toggleAddBtn() {
        const nameOk = add_contact_name.value.trim() !== "";
        const num = add_contact_number.value.trim();
        const numOk = num.length === 10;   // exactly 10 digit

        add_btn.disabled = !(nameOk && numOk);
    }

    add_contact_name.addEventListener("input", toggleAddBtn);
    add_contact_number.addEventListener("input", toggleAddBtn);

    // sirf EK hi onclick rakho
    add_btn.onclick = function () {
        const name = add_contact_name.value.trim();
        const num = add_contact_number.value.trim();

        // if (name === "" || num.length === 10) {
        //     // alert("Name aur 10 digit number required hai");
        //     return false;
        // }

        let add_new_contact = {
            name: name,
            number: num
        };

        let json_text = JSON.stringify(add_new_contact);
        localStorage.setItem(user_email + "_contact" + name, json_text);

        // alert("Contact saved!");
        location.reload();
    };





    // add contact localstorage to UI coding


    // alert(localStorage.length);
    // alert(localStorage.key([10]));

    function all_contacts() {
        for (let i = 0; i < localStorage.length; i++) {
            let all_keys = localStorage.key(i);

            if (all_keys.match(sessionStorage.getItem("user") + "_contact")) {
                let json_text = localStorage.getItem(all_keys);
                let obj = JSON.parse(json_text);

                // alert(obj.name);

                let contact_list = document.createElement("DIV");
                contact_list.setAttribute("id", "contact_list");

                let name_p = document.createElement("P");
                name_p.setAttribute("class", "mb-0 c_p_name");

                let name_icon = document.createElement("I");
                name_icon.setAttribute("class", "fas fa-user");

                let whatsapp = document.createElement("DIV");
                whatsapp.setAttribute("id", "whatsapp");

                let phone_icon = document.createElement("I");
                phone_icon.setAttribute("class", "fa-solid fa-phone")

                let whatsapp_icon = document.createElement("I");
                whatsapp_icon.setAttribute("class", "fab fa-whatsapp-square");
                whatsapp_icon.setAttribute("style", "cursor: pointer");

                // wahtsapp icon coding

                whatsapp_icon.onclick = function () {
                    let rawNum = obj.number.trim();
                    let onlyDigits = rawNum.replace(/\D/g, "");


                    if (onlyDigits.length === 10) {
                        onlyDigits = "91" + onlyDigits;
                    }


                    let waLink = "https://wa.me/" + onlyDigits;
                    window.open(waLink, "_blank");
                };

                // end 


                // calling icon start

                phone_icon.onclick = function () {
                    let rawNum = obj.number.trim();
                    let onlyDigits = rawNum.replace(/\D/g, "");

                    // agar 10 digit hai to India code add karo
                    if (onlyDigits.length === 10) {
                        onlyDigits = "91" + onlyDigits;
                    }

                    // tel: se dialer open hota hai
                    window.location.href = "tel:+" + onlyDigits;
                    // ya: window.open("tel:+" + onlyDigits, "_self");
                };

                // end




                let tools = document.createElement("DIV");
                tools.setAttribute("id", "tool");

                let edit_icon = document.createElement("I");
                edit_icon.setAttribute("class", "fas fa-edit edit_icon");
                edit_icon.setAttribute("style", "cursor: pointer");






                let delete_icon = document.createElement("I");
                delete_icon.setAttribute("class", "fas fa-trash contact_del");
                delete_icon.setAttribute("style", "cursor: pointer");



                let hr_line = document.createElement("HR");


                let number_p = document.createElement("P");
                number_p.setAttribute("class", "mb-0");

                let number_icon = document.createElement("I");
                number_icon.setAttribute("class", "fas fa-mobile-alt");


                name_p.appendChild(name_icon);
                name_p.innerHTML += obj.name;

                whatsapp.appendChild(whatsapp_icon);
                whatsapp.appendChild(phone_icon);

                tools.appendChild(edit_icon);
                tools.appendChild(delete_icon);
                // tools.appendChild(whatsapp_icon);


                number_p.appendChild(number_icon);
                number_p.innerHTML += obj.number;

                contact_list.appendChild(name_p);
                contact_list.appendChild(whatsapp);
                contact_list.appendChild(tools);
                contact_list.appendChild(hr_line);
                contact_list.appendChild(number_p);

                let all_contact_box = document.getElementById("all_contact_box");

                all_contact_box.appendChild(contact_list);





            }

        }

    }

    all_contacts();


    // serach coding

    let contact_search = document.getElementById("contact_search");
    contact_search.oninput = function () {


        // alert();
        let c_p_name = document.getElementsByClassName("c_p_name");

        for (let i = 0; i < c_p_name.length; i++) {


            if (c_p_name[i].innerHTML.toUpperCase().match(contact_search.value.toUpperCase())) {
                c_p_name[i].parentElement.style.display = "block";
            }

            else {
                c_p_name[i].parentElement.style.display = "none";

            }
        }


    }



    // delete contact coding

    function delete_btn() {
        let contact_del = document.getElementsByClassName("contact_del");

        for (let i = 0; i < contact_del.length; i++) {

            contact_del[i].onclick = function () {
                let parent = this.parentElement.parentElement;
                // parent.remove();

                let pera_ele_name = parent.getElementsByClassName("c_p_name")[0]
                let username = pera_ele_name.innerHTML.replace('<i class="fas fa-user"></i>', '');
                // alert(username);

                let current_user = sessionStorage.getItem("user");
                localStorage.removeItem(current_user + "_contact" + username.trim());

                parent.className = "animate__animated animate__bounceOut";
                setTimeout(() => {
                    parent.remove();

                }, 1000);




            }


        }

    }

    delete_btn();


    // edit number coding


    function edit() {
        let edit_icon = document.getElementsByClassName("edit_icon");

        for (let i = 0; i < edit_icon.length; i++) {
            edit_icon[i].onclick = function () {
                let perent = this.parentElement.parentElement;
                let pera = perent.getElementsByTagName("P");

                let e_name = (pera[0].innerHTML.replace('<i class="fas fa-user"></i>', "").trim());
                let e_number = (pera[1].innerHTML.replace('<i class="fas fa-mobile-alt"></i>', "").trim());

                let add_contact_name = document.getElementById("add_contact_name");
                let add_contact_number = document.getElementById("add_contact_number");

                add_contact_name.value = e_name;
                add_contact_number.value = e_number;




                let update_heading = document.getElementById("update_heading");
                update_heading.innerText = "Edit Contact";

                let add_btn = document.getElementById("add_btn");
                add_btn.innerHTML = "Update"

                let close_btn = document.getElementById("close_btn");
                close_btn.style.display = "none";

                let contact_update_bg = document.getElementById("contact_add_bg");
                contact_update_bg.style.display = "block";
                contact_update_bg.style.transition = "1s";

                localStorage.removeItem(user_email + "_contact" + e_name);






            }


        }
    }

    edit();




}



