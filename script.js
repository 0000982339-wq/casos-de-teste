// --- LOGIN ---
function login() {
    let email = document.getElementById("loginEmail").value;
    let senha = document.getElementById("loginSenha").value;

    if (email === "" || senha === "") {
        alert("Preencha todos os campos.");
    } else {
        window.location.href = "home.html";
    }
}

// --- RESET DE SENHA ---
function enviarReset() {
    let email = document.getElementById("resetEmail").value;

    if (email === "") {
        alert("Digite seu e-mail.");
    } else {
        alert("Link de recuperação enviado para: " + email);
    }
}

// --- CADASTRAR NOVA CONTA ---
function cadastrar() {
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;

    if (nome === "" || email === "" || senha === "") {
        alert("Preencha todos os campos.");
    } else {
        alert("Conta criada com sucesso!");
        window.location.href = "index.html";
    }
}

// --- SAIR ---
function sair() {
    window.location.href = "index.html";
}