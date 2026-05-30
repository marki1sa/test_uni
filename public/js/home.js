const logout_btn = document.getElementById('logout_btn');
const dynamic_form = document.getElementById('dynamic_form');
const form_fields_div = document.getElementById('form_fields');

fetch('/api/check_auth')
    .then(res => res.json())
    .then(data => {
        if (!data.auth) window.location.href = '/login.html';
    });

if (logout_btn) {
    logout_btn.onclick = async () => {
        await fetch('/api/logout', { method: 'POST' });
        window.location.href = '/login.html';
    };
}

const form_config = [
    { name: 'field_1', label: 'Поле 1', type: 'text', need: true },
    { name: 'field_2', label: 'Поле 2', type: 'text', need: false },
    { name: 'field_3', label: 'Поле 3', type: 'select', items: ['Вариант 1', 'Вариант 2', 'Вариант 3'], need: true }
];

function build_form() {
    if (!form_fields_div) return;
    form_fields_div.innerHTML = '';

    for (let f of form_config) {
        let div = document.createElement('div');
        div.className = 'form_group';

        let label = document.createElement('label');
        label.textContent = f.label;
        div.appendChild(label);

        if (f.type === 'select') {
            let select = document.createElement('select');
            select.name = f.name;
            if (f.need) select.required = true;
            for (let opt of f.items) {
                let option = document.createElement('option');
                option.value = opt;
                option.textContent = opt;
                select.appendChild(option);
            }
            div.appendChild(select);
        } else {
            let input = document.createElement('input');
            input.type = f.type;
            input.name = f.name;
            input.placeholder = f.label;
            if (f.need) input.required = true;
            div.appendChild(input);
        }
        form_fields_div.appendChild(div);
    }
}

build_form();

if (dynamic_form) {
    dynamic_form.onsubmit = async (e) => {
        e.preventDefault();

        let form_data = new FormData(dynamic_form);
        let data = {};
        form_data.forEach((val, key) => { data[key] = val; });

        let res = await fetch('/api/submit_form', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        let result = await res.json();

        if (result.success) {
            alert('Данные отправлены');
            dynamic_form.reset();
        } else {
            alert('Ошибка');
        }
    };
}