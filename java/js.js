var usuarioValido="michelle";
var pswvalido="12345";
var loginform=document.getElementById("loginF");
loginform.addEventListener("submit",
    function(event){
        event.preventDefault();
        var usr2=document.getElementById("usr").value;
        var psw2=document.getElementById("psw").value;
        if(usr2==usuarioValido && psw2==pswvalido){
            window.location.href="pag/pag3.html";
        }
        else{
            alert("Usuario o contraseña incorrectos")
        }
}
);
