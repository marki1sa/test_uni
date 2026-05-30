const logout_btn = document.getElementById('logout_btn');
const data_list_div = document.getElementById('data_list');

fetch('/api/check_auth')
    .then(res => res.json())
    .then(data => {
        if (!data.auth || data.role !== 'admin') window.location.href = '/login.html';
    });

if (logout_btn) {
    logout_btn.onclick = async () => {
        await fetch('/api/logout', { method: 'POST' });
        window.location.href = '/login.html';
    };
}

let all_data = [];

setInterval(() => {
    if (window.new_form_data) {
        all_data.push(window.new_form_data);
        window.new_form_data = null;
        show_data();
    }
}, 500);

function show_data() {
    if (!data_list_div) return;

    if (all_data.length === 0) {
        data_list_div.innerHTML = '<p>Нет данных</p>';
        return;
    }

    data_list_div.innerHTML = '';

    for (let i = 0; i < all_data.length; i++) {
        let div = document.createElement('div');
        div.className = 'data_item';
        div.innerHTML = '<strong>Запись ' + (i + 1) + ':</strong><br>' + JSON.stringify(all_data[i], null, 2);
        data_list_div.appendChild(div);
    }
}

show_data();