// window.onload = () => {
    if (sessionStorage.getItem("user") == null) {
        window.location.replace("../index.html");
    }

    else {
        

        let profile_name = document.getElementById("profile_name");
        let profile_username = document.getElementById("profile_username");
        let user_email = sessionStorage.getItem("user");
        let json_text = localStorage.getItem(user_email);
        let json_obj_data = JSON.parse(json_text);
        profile_name.innerHTML = atob(json_obj_data.Name);
        profile_username.innerHTML = "Mr.  "+atob(json_obj_data.Name);

        // profile DP coding

        let img_url =  localStorage.getItem(user_email + "Image");
        let profile_picture = document.getElementById("profile_picture");
        profile_picture.style.background =  "url(" +img_url +")";
        profile_picture.style.backgroundSize = "cover";
        // profile_pic.style.backgroundPosition = "center";


        if(localStorage.getItem(user_email + "Image") != null)
        {
              let container = document.getElementById("container");
              container.style.display = "none";
        }




        let profile_upload = document.getElementById("profile_upload");
        profile_upload.onchange = () => {

            let reader = new FileReader();
            reader.readAsDataURL(profile_upload.files[0]);
            reader.onload = () => {

                let filename = reader.result;
                let profile_pic = document.getElementById("profile_pic");
                let profile_icon = document.getElementById("profile_icon");
                profile_pic.style.backgroundImage = "url(" + filename + ")";
                profile_pic.style.backgroundSize = "cover";
                profile_pic.style.backgroundPosition = "center";
                profile_icon.style.display = "none";



                let next_btn = document.getElementById("next_btn");
                next_btn.style.display = "block";

                next_btn.onclick = ()=>{

                    localStorage.setItem(user_email + "Image",filename);
                    let container = document.getElementById("container");
                    container.style.display = "none";
                    window.location = location.href;
                }

                
            }
        }


        // logout button coding

        let logout = document.getElementById("logout");
        logout.onclick = ()=>{

            sessionStorage.clear();
            // localStorage.clear();
            let logout_text = document.getElementById("logout_text");
            logout_text.innerText = "Please Wait...";

            setTimeout(
                function(){
                    window.location = "../index.html";
                    //  window.location.href = './index.html';  // ← ./ add करें
                    //  window.location.replace('index.html');  // ← double sure

            },2000);


        }

    }
// }