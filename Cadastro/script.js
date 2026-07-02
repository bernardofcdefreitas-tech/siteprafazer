const realizarCadastro = (eventrec) => {


// EVITA RECARREGAR A PÁGINA
event.preventDefault(eventrec);

// PEGA OS CAMPOS
const nome = document.getElementById('nomeusuario');
const telefone = document.getElementById('telefoneusuario');
const email = document.getElementById('emailusuario');
const cidade = document.getElementById('cidadeusuario');
const estado = document.getElementById('estadousuario');
const cep = document.getElementById('cepusuario');
const senha = document.getElementById('senhausuario');
const confirmarSenha = document.getElementById('confirmarsenha');

// VERIFICA SENHA
if (senha.value !== confirmarSenha.value) {
    alert('As senhas não coincidem!');
    return;
}

// CRIA OBJETO
const usuarioASerSalvo = {
    nome: nome.value,
    telefone: telefone.value,
    email: email.value,
    cidade: cidade.value,
    estado: estado.value,
    cep: cep.value,
    senha: senha.value
};

// BUSCA DADOS JÁ SALVOS
let usuariosSalvos =
    JSON.parse(localStorage.getItem('usuariosLacoste'));

// SE NÃO EXISTIR NADA
if (!usuariosSalvos) {
    usuariosSalvos = [];
}

// VERIFICA EMAIL REPETIDO
const emailExistente = usuariosSalvos.find(
    (item) => item.email === email.value
);

if (emailExistente) {
    alert('Este e-mail já está cadastrado!');
    return;
}

// ADICIONA NOVO USUÁRIO
usuariosSalvos.push(usuarioASerSalvo);

// SALVA NO LOCAL STORAGE
localStorage.setItem(
    'usuariosLacoste',
    JSON.stringify(usuariosSalvos)
);

alert('Cadastro realizado com sucesso!');

console.log(usuariosSalvos);


}
