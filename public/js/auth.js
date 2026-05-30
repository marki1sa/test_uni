const login_form = document.getElementById('login_form');
const register_form = document.getElementById('register_form');
const error_div = document.getElementById('error_massege');

function check_login() {
    fetch('/api/check_auth')
        .then(res => res.json())
        .then(data => {
            if (data.auth) {
                if (data.role === 'admin') window.location.href = '/admin';
                else window.location.href = '/home';
            }
        });
}

if (login_form) {
    check_login();

    login_form.onsubmit = async (e) => {
        e.preventDefault();
        const login = document.getElementById('login').value;
        const password = document.getElementById('password').value;

        const res = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ login, password })
        });

        const data = await res.json();

        if (data.success) {
            if (data.role === 'admin') window.location.href = '/admin';
            else window.location.href = '/home';
        } else {
            error_div.textContent = data.error;
        }
    };
}

if (register_form) {
    register_form.onsubmit = async (e) => {
        e.preventDefault();

        const login = document.getElementById('login').value;
        const password = document.getElementById('password').value;
        const full_name = document.getElementById('full_name').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;

        if (login.length < 6 || !/^[a-zA-Z0-9]+$/.test(login)) {
            error_div.textContent = 'Логин: латиница и цифры, от 6 символов';
            return;
        }

        if (password.length < 8) {
            error_div.textContent = 'Пароль от 8 символов';
            return;
        }

        if (!/^8\(\d{3}\)\d{3}-\d{2}-\d{2}$/.test(phone)) {
            error_div.textContent = 'Телефон: 8(999)999-99-99';
            return;
        }

        const res = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ login, password, full_name, phone, email })
        });

        const data = await res.json();

        if (data.success) {
            alert('Регистрация успешна');
            window.location.href = '/login.html';
        } else {
            error_div.textContent = data.error;
        }
    };
}