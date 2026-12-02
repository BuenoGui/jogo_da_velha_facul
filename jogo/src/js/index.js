const btn = document.getElementsByClassName('reset')[0]

btn.addEventListener('click', function() {
    localStorage.clear()

    alert('Dados de customização e placar reiniciados')
})