function Endereco(estado, cidade, rua, numero){
    this.estado = estado
    this.cidade = cidade
    this.rua = rua
    this.numero = numero

    this.getEstado = function(){
        return this.estado
    }
    this.setEstado = function(estado){
        this.estado = estado
    }

    this.getCidade = function(){
        return this.cidade
    }
    this.setCidade = function(cidade){
        this.cidade = cidade
    }

    this.getRua = function(){
        return this.rua
    }
    this.setRua = function(rua){
        this.rua = rua
    }

    this.getNumero = function(){
        return this.numero
    }
    this.setNumero = function(numero){
        this.numero = numero
    }
}

function TelefoneCelular(ddd, numeroTel){
    this.ddd = ddd
    this.numeroTel = numeroTel

    this.getDdd = function(){
        return this.ddd
    }
    this.setDdd = function(ddd){
        this.ddd = ddd
    }

    this.getNumeroTel = function(){
        return this.numeroTel
    }
    this.setNumeroTel = function(numeroTel){
        this.numeroTel = numeroTel
    }
}

function Cliente(nome, telefoneCelular, email, endereco){
    this.nome = nome
    this.telefoneCelular = telefoneCelular
    this.email = email
    this.endereco = endereco

    this.getNome = function(){
        return this.nome
    }
    this.setNome = function(nome){
        this.nome = nome
    }

    this.getEmail = function(){
        return this.email
    }
    this.setEmail = function(email){
        this.email = email
    }

    this.getCliente = function(){
        let forma =`
        ----------------------
        Informações do Cliente:
        ${this.nome}
        ----------------------
        Telefone:
        DDD: ${this.telefoneCelular.getDdd()}
        Número: ${this.telefoneCelular.getNumeroTel()}
        ----------------------
        Endereço:
        Rua: ${this.endereco.getRua()}
        Número: ${this.endereco.getNumero()}
        Cidade: ${this.endereco.getCidade()}
        Estado: ${this.endereco.getEstado()}
        ----------------------
        E-mail: ${this.email}
        `
        return forma
    }
}

function ordenaListaCliente (cliente_lista){
    let nome_lista = []
    for (let i = 0; i < cliente_lista.length; i++){
        nome_lista.push(cliente_lista[i].getNome())
    }
    return nome_lista.sort()
}

let telefone1 = new TelefoneCelular('12', '988564785')
let endereco1 = new Endereco('SP', 'São Paulo', 'Rua dos Alfaneiros', '589')
let cliente1 = new Cliente('Carlos Marcelo', telefone1, 'carlmar@gmail.com', endereco1)

let telefone2 = new TelefoneCelular('13', '856321448')
let endereco2 = new Endereco('LB', 'Milão', 'Via Giochinno Rossi', '87')
let cliente2 = new Cliente('Francesco Rossi', telefone2, 'francrss@gmail.com', endereco2)

let telefone3 = new TelefoneCelular('15', '369852123')
let endereco3 = new Endereco('MN', 'Munique', 'Kaiser Wilhem Strasse', '148')
let cliente3 = new Cliente('Hans Friderich', telefone3, 'hafried@hotmail.com', endereco3)

let telefone4 = new TelefoneCelular('47', '45685213')
let endereco4 = new Endereco('LD', 'Londres', 'Queen Street', '59')
let cliente4 = new Cliente('John McNutts', telefone4, 'carlmar@gmail.com', endereco4)

let cliente_lista = [cliente1, cliente2, cliente3, cliente4]
console.log(ordenaListaCliente(cliente_lista))
