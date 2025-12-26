let users = JSON.parse(localStorage.getItem('users')) || [];
let applications = JSON.parse(localStorage.getItem('applications')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser'));

const registerPage = document.getElementById('register-page');
const loginPage = document.getElementById('login-page');
const appsPage = document.getElementById('applications-page');

if (currentUser) {
    registerPage.style.display = 'none';
    loginPage.style.display = 'none';
    appsPage.style.display = 'block';
    showApplications();
} else {
    registerPage.style.display = 'block';
    loginPage.style.display = 'none';
    appsPage.style.display = 'none';
}

document.querySelector('.to-login').addEventListener('click', (e) => {
    e.preventDefault();
    registerPage.style.display = 'none';
    loginPage.style.display = 'block';
    appsPage.style.display = 'none';
});

document.querySelector('.to-register').addEventListener('click', (e) => {
    e.preventDefault();
    registerPage.style.display = 'block';
    loginPage.style.display = 'none';
    appsPage.style.display = 'none';
});

// регистрация
document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const fullname = document.getElementById('reg-fullname').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const login = document.getElementById('reg-login').value.trim();
    const password = document.getElementById('reg-password').value.trim();

    if (!fullname || !phone || !email || !login || !password) {
        alert('Заполните все поля');
        return;
    }

    if (users.some(u => u.login === login)) {
        alert('Такой логин уже используется');
        return;
    }

    const newUser = {
        id: Date.now(),
        fullname,
        phone,
        email,
        login,
        password
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));

    registerPage.style.display = 'none';
    loginPage.style.display = 'none';
    appsPage.style.display = 'block';
    showApplications();
    alert('Регистрация успешна!');
});

// вход
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const login = document.getElementById('login-login').value.trim();
    const password = document.getElementById('login-password').value.trim();

    if (!login || !password) {
        alert('Заполните все поля');
        return;
    }

    const user = users.find(u => u.login === login && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        registerPage.style.display = 'none';
        loginPage.style.display = 'none';
        appsPage.style.display = 'block';
        showApplications();
    } else {
        alert('Неверный логин или пароль');
    }
});

// выход
document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    currentUser = null;
    registerPage.style.display = 'block';
    loginPage.style.display = 'none';
    appsPage.style.display = 'none';
});

// новое заявление
document.getElementById('application-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const carNumber = document.getElementById('car-number').value.trim().toUpperCase();
    const description = document.getElementById('violation-desc').value.trim();

    if (!carNumber || !description) {
        alert('Заполните все поля');
        return;
    }

    const newApp = {
        id: Date.now(),
        userId: currentUser.id,
        carNumber,
        description,
        status: 'новое',
        date: new Date().toLocaleDateString('ru-RU')
    };

    applications.push(newApp);
    localStorage.setItem('applications', JSON.stringify(applications));
    document.getElementById('violation-desc').value = '';
    showApplications();
    alert('Заявление отправлено!');
});

// отображение заявлений
function showApplications() {
    if (!currentUser) return;

    const container = document.getElementById('applications-container');
    container.innerHTML = '';

    const myApps = applications.filter(app => app.userId === currentUser.id);

    if (myApps.length === 0) {
        container.innerHTML = '<p class="no-apps">У вас пока нет заявлений</p>';
        return;
    }

    // сортировка
    myApps.sort((a, b) => b.id - a.id);

    let html = '';
    for (const app of myApps) {
        let statusClass = '';
        if (app.status === 'новое') {
            statusClass = 'status-new';
        } else if (app.status === 'подтверждено') {
            statusClass = 'status-confirmed';
        } else {
            statusClass = 'status-rejected';
        }

        html += `
            <div class="application-card">
                <div>
                    <span class="car-number">${app.carNumber}</span>
                    <small class="date">${app.date}</small>
                </div>
                <div class="description">${app.description}</div>
                <div>
                    <span class="status ${statusClass}">${app.status}</span>
                </div>
            </div>
        `;
    }

    container.innerHTML = html;
}