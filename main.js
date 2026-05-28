let photoUrl = document.getElementById('photoUrl');
let photoName = document.getElementById('photoName');
let btn = document.getElementById('btn');
let result = document.getElementById('result');

btn.addEventListener('click', () => {
    const url = photoUrl.value;
    const name = photoName.value;

    if (url === '' || name === '') {
        alert('Поле пустое');
        return; 
    }

    const img = document.createElement('img');
    img.src = url;

    const title = document.createElement('h2');
    title.textContent = name;

    result.innerHTML = '';
    result.append(title);
    result.append(img);
});