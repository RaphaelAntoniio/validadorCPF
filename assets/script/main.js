const formulario = document.querySelector('#formulario');
const cpfInput = document.querySelector('#cpf');
const validacao = document.querySelector('#validacao');

formulario.addEventListener('submit', recebeForm);

// Máscara automática do CPF
cpfInput.addEventListener('input', mascaraCPF);

function recebeForm(event){
    event.preventDefault();

    const cpf = new ValidaCPF(cpfInput.value);

    if(cpf.valida()){

        mostrarResultado('CPF válido ✅', true);

    } else {

        mostrarResultado('CPF inválido ❌', false);

    }
}

function mostrarResultado(mensagem, valido){

    validacao.innerHTML = mensagem;

    validacao.classList.remove('erro', 'sucesso');

    if(valido){
        validacao.classList.add('sucesso');
    } else {
        validacao.classList.add('erro');
    }
}

function mascaraCPF(event){

    let valor = event.target.value;

    valor = valor.replace(/\D+/g, '');

    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

    event.target.value = valor;
}

function ValidaCPF(cpfEnviado){

    Object.defineProperty(this, 'cpfLimpo', {

        enumerable: true,

        get: function(){

            return cpfEnviado.replace(/\D+/g, '');

        }

    });

}

ValidaCPF.prototype.valida = function(){

    if(!this.cpfLimpo) return false;

    if(this.cpfLimpo.length !== 11) return false;

    if(this.isSequencia()) return false;

    const cpfParcial = this.cpfLimpo.slice(0, -2);

    const digito1 = this.criaDigito(cpfParcial);

    const digito2 = this.criaDigito(cpfParcial + digito1);

    const novoCpf = cpfParcial + digito1 + digito2;

    return novoCpf === this.cpfLimpo;
};

ValidaCPF.prototype.criaDigito = function(cpfParcial){

    let regressivo = cpfParcial.length + 1;

    const total = Array.from(cpfParcial).reduce((acumulador, valor) => {

        acumulador += regressivo * Number(valor);

        regressivo--;

        return acumulador;

    }, 0);

    const digito = 11 - (total % 11);

    return digito > 9 ? '0' : String(digito);
};

ValidaCPF.prototype.isSequencia = function(){

    return this.cpfLimpo[0].repeat(this.cpfLimpo.length) === this.cpfLimpo;

};