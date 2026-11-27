let resposta = document.getElementById('resposta')
let btn_consult = document.getElementById('btn_consult')

btn_consult.addEventListener('click', (e)=>{
    e.preventDefault()

    const idUsuario = document.getElementById('id').value

    fetch(`http://localhost:3000/hospede/${idUsuario}`)
    .then(res => res.json())
    .then(dados => {
        resposta.innerHTML = ''
        resposta.innerHTML = `
            <div>
                <p><strong>Código:</strong> ${dados.idUsuario}</p>
                <p><strong>Nome:</strong> ${dados.nome}</p>
                <p><strong>CPF:</strong> ${dados.cpf}</p>
                <p><strong>E-mail:</strong> ${dados.email}</p>
                <p><strong>Telefone:</strong> ${dados.telefone}</p>
                <br>
            </div>
        `
    })
    .catch((err) => {
        console.error('Erro ao consultar os dados', err)
        resposta.innerHTML = '<p>Erro ao conectar com o servidor.</p>'
    })
})
