document.getElementById("btn-login").addEventListener("click", login); 

function validation_alert(ptext) {
    Swal.fire({
        title: "Verificar la entrada de datos",
        html: `
            <div class="alert-content">
                <iframe src="https://lottie.host/embed/ed21e10c-d708-4722-bdd1-604fecf88948/O2kOFref49.json" frameborder="0"></iframe>
                <p>${ptext}</p>
            </div>
        `,
        confirmButtonText: "Intentar de nuevo",
        customClass: {
            popup: 'lumina-alert',
            title: 'lumina-alert-title',
            confirmButton: 'lumina-alert-btn'
        }
    });
}

function login() {
    let user_input = document.getElementById("in-txt-user").value;
    let pass_input = document.getElementById("in-txt-pass").value;

    let username = "cenfo";
    let password = "123"; 
    let input = [user_input, pass_input];
    let input_id = ["in-txt-user", "in-txt-pass"];
    let error_count = 0; 
    let text = "";

    for (let i = 0; i < input.length; i++) {
        document.getElementById(input_id[i]).classList.remove("error");
        if (input[i] == "") { 
            text = "Los campos requeridos NO pueden estar vacios.";
            validation_alert(text);
            document.getElementById(input_id[i]).classList.add("error"); 
            error_count++;
        }
    }


    if (error_count == 0) {
    if (user_input == username && pass_input == password) {
        Swal.fire({
            title: "Acceso correcto",
            showConfirmButton: false,
            timer: 4000,
            html: `
                <div class="alert-content">
                    <iframe src="https://lottie.host/embed/193edd31-53ad-4153-98d3-be65ee45052d/KrQsj6BMPO.json" frameborder="0"></iframe>
                    <p>Espera un momento...</p>
                </div>
            `,
            customClass: {
                popup: 'lumina-alert',
                title: 'lumina-alert-title'
            }
        }).then(() => {
            window.location.href = "landing.html", "blank"; 
        });

        } else {
            text = "Usuario o contraseña incorrecta."; 
            validation_alert(text);
        }
    }
}

function limpiar(){
    document.getElementById('in-txt-user').value = "";
    document.getElementById('in-txt-pass').value = "";
}
