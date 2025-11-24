// Data pengguna disimpan di variabel (dalam aplikasi nyata gunakan database)
let userData = {
    name: '',
    email: '',
    password: ''
};

// Fungsi untuk menampilkan halaman tertentu
function showPage(pageId) {
    // Sembunyikan semua halaman
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Tampilkan halaman yang dipilih
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// Fungsi navigasi antar halaman
function showWelcome() {
    showPage('welcomePage');
}

function showSignUp() {
    showPage('signUpPage');
    // Reset form dan error message
    clearSignUpForm();
}

function showLogin() {
    showPage('loginPage');
    // Reset form dan error message
    clearLoginForm();
}

// Fungsi untuk membersihkan form Sign Up
function clearSignUpForm() {
    document.getElementById('signUpName').value = '';
    document.getElementById('signUpEmail').value = '';
    document.getElementById('signUpPassword').value = '';
    hideError('signUpError');
}

// Fungsi untuk membersihkan form Login
function clearLoginForm() {
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
    hideError('loginError');
}

// Fungsi untuk menampilkan pesan error
function showError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

// Fungsi untuk menyembunyikan pesan error
function hideError(errorId) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

// Fungsi validasi email (harus @gmail.com)
function validateEmail(email) {
    // Cek apakah email tidak kosong
    if (!email) {
        return {
            valid: false,
            message: 'Email tidak boleh kosong!'
        };
    }
    
    // Cek apakah email mengandung @
    if (!email.includes('@')) {
        return {
            valid: false,
            message: 'Format email tidak valid!'
        };
    }
    
    // Cek apakah email menggunakan @gmail.com
    if (!email.endsWith('@gmail.com')) {
        return {
            valid: false,
            message: 'Email harus menggunakan @gmail.com!'
        };
    }
    
    return {
        valid: true,
        message: ''
    };
}

// Fungsi validasi password
function validatePassword(password) {
    if (!password) {
        return {
            valid: false,
            message: 'Password tidak boleh kosong!'
        };
    }
    
    if (password.length < 6) {
        return {
            valid: false,
            message: 'Password minimal 6 karakter!'
        };
    }
    
    return {
        valid: true,
        message: ''
    };
}

// Fungsi handle Sign Up
function handleSignUp() {
    // Ambil nilai dari form
    const name = document.getElementById('signUpName').value.trim();
    const email = document.getElementById('signUpEmail').value.trim();
    const password = document.getElementById('signUpPassword').value;
    
    // Validasi nama
    if (!name) {
        showError('signUpError', 'Nama lengkap harus diisi!');
        return;
    }
    
    // Validasi email
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
        showError('signUpError', emailValidation.message);
        return;
    }
    
    // Validasi password
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
        showError('signUpError', passwordValidation.message);
        return;
    }
    
    // Simpan data user
    userData = {
        name: name,
        email: email,
        password: password
    };
    
    // Tampilkan pesan sukses (opsional)
    console.log('Sign Up Berhasil!', userData);
    
    // Redirect ke halaman portfolio
    showPortfolio();
}

// Fungsi handle Login
function handleLogin() {
    // Ambil nilai dari form
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Validasi email
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
        showError('loginError', emailValidation.message);
        return;
    }
    
    // Validasi password
    if (!password) {
        showError('loginError', 'Password tidak boleh kosong!');
        return;
    }
    
    // Dalam aplikasi nyata, cek dengan database
    // Di sini kita langsung login jika email valid
    userData.email = email;
    userData.name = email.split('@')[0]; // Ambil nama dari email
    
    console.log('Login Berhasil!', userData);
    
    // Redirect ke halaman portfolio
    showPortfolio();
}

// Fungsi handle Social Login
function socialLogin(platform) {
    console.log('Login dengan ' + platform);
    
    // Set data dummy untuk social login
    userData = {
        name: 'User dari ' + platform,
        email: 'user@gmail.com',
        password: ''
    };
    
    // Redirect ke halaman portfolio
    showPortfolio();
}

// Fungsi untuk menampilkan halaman portfolio
function showPortfolio() {
    // Update nama dan email di halaman portfolio
    const userNameElement = document.getElementById('userName');
    const userEmailElement = document.getElementById('userEmail');
    const emailIconElement = document.getElementById('emailIcon');
    
    if (userNameElement) {
        userNameElement.textContent = userData.name || 'Data Analyst Professional';
    }
    
    if (userEmailElement) {
        userEmailElement.textContent = userData.email || 'analyst@gmail.com';
    }
    
    if (emailIconElement) {
        emailIconElement.href = 'mailto:' + (userData.email || 'analyst@gmail.com');
    }
    
    // Tampilkan halaman portfolio
    showPage('portfolioPage');
    
    // Animasi progress bar skill saat halaman dimuat
    setTimeout(() => {
        animateProgressBars();
    }, 300);
}

// Fungsi animasi progress bar
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
}

// Fungsi Logout
function logout() {
    // Konfirmasi logout
    const confirmLogout = confirm('Apakah Anda yakin ingin logout?');
    
    if (confirmLogout) {
        // Reset data user
        userData = {
            name: '',
            email: '',
            password: ''
        };
        
        console.log('Logout Berhasil!');
        
        // Kembali ke halaman welcome
        showWelcome();
    }
}

// Event listener untuk tombol Enter pada form
document.addEventListener('DOMContentLoaded', function() {
    // Sign Up form - Enter untuk submit
    const signUpInputs = ['signUpName', 'signUpEmail', 'signUpPassword'];
    signUpInputs.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    handleSignUp();
                }
            });
        }
    });
    
    // Login form - Enter untuk submit
    const loginInputs = ['loginEmail', 'loginPassword'];
    loginInputs.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    handleLogin();
                }
            });
        }
    });
});

// Fungsi helper untuk debugging (bisa dihapus di production)
function debugUserData() {
    console.log('Current User Data:', userData);
}

// Export fungsi untuk testing (opsional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateEmail,
        validatePassword,
        handleSignUp,
        handleLogin,
        socialLogin,
        logout
    };
}