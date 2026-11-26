let resposta = document.getElementById('resposta')
let btn_cad = document.getElementById('cadastrar')

btn_cad.addEventListener('click', (e)=>{
    e.preventDefault()

    const valores = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        telefone: document.getElementById('telefone').value,
        cpf: document.getElementById('cpf').value
    }
    fetch('http://localhost:3000/usuario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(valores)
    })
    .then(res => res.json())
    .then(dados => {
        resposta.innerHTML = ''        
            resposta.innerHTML = `<p>${dados.message}</p>`
            document.querySelector('form').reset()
    })
    .catch((err) => {
        console.error('Erro ao cadastrar usuário', err)
        resposta.innerHTML = '<p>Erro ao tentar conectar com o servidor.</p>'
    })
})


