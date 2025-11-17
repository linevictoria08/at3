
   const form = document.getElementById('loginForm');
   const alertBox = document.getElementById('loginAlert');
   const usernameInput = document.getElementById('username');
   const passwordInput = document.getElementById('password');

   function showAlert(message, type = 'danger') {

     alertBox.innerHTML = '';
     const wrapper = document.createElement('div');
     wrapper.className = `alert alert-${type} alert-dismissible fade show`;
     wrapper.setAttribute('role', 'alert');
     wrapper.innerHTML = `
       ${message}
<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fechar"></button>
     `;
     alertBox.appendChild(wrapper);
   }
   function authenticate(username, password) {

     return username === 'admin' && password === '1234';
   }
   form.addEventListener('submit', function (evt) {
     evt.preventDefault();
     const user = usernameInput.value.trim();
     const pass = passwordInput.value;
    
     if (!user || !pass) {
       showAlert('Por favor, preencha usuário e senha.', 'danger');
       return;
     }

     if (authenticate(user, pass)) {
       showAlert('Login bem-sucedido! Redirecionando...', 'success');
       usernameInput.value = '';
       passwordInput.value = '';
     } else {
       showAlert('Usuário ou senha inválidos. Verifique e tente novamente.', 'danger');
     }
   });
