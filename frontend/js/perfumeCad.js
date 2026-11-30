let btn_cad = document.getElementById('btn_cad')
let resposta = document.getElementById('resposta')

btn_cad.addEventListener('click', (e) => {
    e.preventDefault()

    const valores = {
        fragrancia: document.getElementById('fragrancia').value,
        qtde: Number(document.getElementById('qtde').value),
        volume: parseFloat(document.getElementById('volume').value),
        preco: parseFloat(document.getElementById('preco').value)
    }
    fetch('http://localhost:3000/perfume', {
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
        console.error('Erro ao cadastrar perfume', err)
        resposta.innerHTML = '<p>Erro ao tentar conectar com o servidor.</p>'
    })
})