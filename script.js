// Jelaskan Kodingan ini apa=Menunggu hingga seluruh konten HTML selesai dimuat sebelum menjalankan script
document.addEventListener('DOMContentLoaded', function() {
    
    // Jelaskan Kodingan ini apa=Mendapatkan referensi elemen display, status image, dan semua tombol kalkulator
    const display = document.getElementById('display');
    const statusImage = document.getElementById('statusImage');
    const buttons = document.querySelectorAll('.btn-calc');

    // Jelaskan Kodingan ini apa=Mendefinisikan URL gambar untuk status normal, sukses, dan error dengan tema colorful
    const imgNormal = 'https://placehold.co/400x100/FF9EAA/FFFFFF?text=+Kalkulator+Ahay&font=comic';
    const imgSuccess = 'https://placehold.co/400x100/4ADE80/FFFFFF?text=+Sukses!+Hasil+Ditemukan&font=comic';
    const imgError = 'https://placehold.co/400x100/F87171/FFFFFF?text=+Oops!+Error&font=comic';

    // Jelaskan Kodingan ini apa=Variabel untuk menyimpan state kalkulator dan efek suara
    let lastCalculation = '';
    let isNewCalculation = true;

    /**
     Jelaskan Kodingan ini apa=Fungsi untuk mengubah gambar status berdasarkan state (normal, success, error) dengan efek visual
     */
    function changeImage(state) {
        // Jelaskan Kodingan ini apa=Menambahkan efek fade out sebelum mengganti gambar
        statusImage.style.opacity = '0';
        
        setTimeout(() => {
            if (state === 'success') {
                statusImage.src = imgSuccess;
                statusImage.alt = "Perhitungan Sukses ";
            } else if (state === 'error') {
                statusImage.src = imgError;
                statusImage.alt = "Error Perhitungan ";
            } else {
                // Jelaskan Kodingan ini apa=Mengembalikan gambar ke status normal/default dengan gambar baru
                statusImage.src = imgNormal;
                statusImage.alt = "Kalkulator Ahay ";
            }
            // Jelaskan Kodingan ini apa=Efek fade in setelah mengganti gambar
            statusImage.style.opacity = '1';
        }, 150);
    }

    /**
     Jelaskan Kodingan ini apa=Fungsi untuk mengosongkan display dan mengembalikan gambar ke status normal dengan efek animasi
     */
    function clearDisplay() {
        // Jelaskan Kodingan ini apa=Menambahkan efek typing reverse sebelum clear
        display.style.transform = 'scale(0.9)';
        setTimeout(() => {
            display.value = '';
            display.style.transform = 'scale(1)';
            changeImage('normal');
            isNewCalculation = true;
        }, 100);
    }

    /**
     Jelaskan Kodingan ini apa=Fungsi untuk menghapus karakter terakhir dari display dengan efek animasi
     */
    function deleteLastChar() {
        if (display.value.length > 0) {
            // Jelaskan Kodingan ini apa=Efek shrink pada karakter yang dihapus
            display.style.transform = 'scale(0.95)';
            setTimeout(() => {
                display.value = display.value.slice(0, -1);
                display.style.transform = 'scale(1)';
            }, 50);
        }
    }

    /**
     Jelaskan Kodingan ini apa=Fungsi untuk menambahkan nilai (angka/operator) ke display dengan efek visual
     */
    function appendToDisplay(value) {
        // Jelaskan Kodingan ini apa=Jika kalkulator baru, clear display terlebih dahulu
        if (isNewCalculation && !['+', '-', '*', '/', '%'].includes(value)) {
            display.value = '';
            isNewCalculation = false;
        }
        
        // Jelaskan Kodingan ini apa=Efek bounce saat menambahkan karakter
        display.style.transform = 'scale(1.05)';
        setTimeout(() => {
            display.style.transform = 'scale(1)';
        }, 100);
        
        display.value += value;
    }

    /**
     Jelaskan Kodingan ini apa=Fungsi utama untuk menghitung hasil operasi matematika dengan validasi dan efek visual
     */
    function calculateResult() {
        // Jelaskan Kodingan ini apa=Validasi jika display kosong maka tampilkan error dengan efek shake
        if (display.value === '') {
            changeImage('error');
            display.value = 'Masukkan angka!';
            display.classList.add('shake');
            // Jelaskan Kodingan ini apa=Otomatis clear display setelah 1.5 detik dan hapus efek shake
            setTimeout(() => {
                clearDisplay();
                display.classList.remove('shake');
            }, 1500);
            return;
        }

        try {
            // Jelaskan Kodingan ini apa=Menghitung ekspresi matematika dengan mengganti % menjadi /100 dan operator dengan simbol yang benar
            let expression = display.value
                .replace(/×/g, '*')
                .replace(/÷/g, '/')
                .replace(/%/g, '/100');
            
            // Jelaskan Kodingan ini apa=Validasi ekspresi matematika sebelum dieksekusi
            if (!isValidExpression(expression)) {
                throw new Error("Ekspresi tidak valid");
            }

            let result = eval(expression);
            
            // Jelaskan Kodingan ini apa=Validasi hasil perhitungan harus finite (tidak infinite/NaN)
            if (isFinite(result)) {
                lastCalculation = display.value + ' = ' + result;
                display.value = result;
                changeImage('success');
                isNewCalculation = true;
                
                // Jelaskan Kodingan ini apa=Efek celebration pada display
                display.classList.add('celebrate');
                setTimeout(() => {
                    display.classList.remove('celebrate');
                }, 600);
            } else {
                throw new Error("Hasil tidak valid");
            }

        } catch (error) {
            console.error("Error kalkulasi:", error);
            display.value = 'Error!';
            changeImage('error');
            display.classList.add('shake');
            setTimeout(() => {
                clearDisplay();
                display.classList.remove('shake');
            }, 1500);
        }
    }

    /**
     Jelaskan Kodingan ini apa=Fungsi untuk memvalidasi ekspresi matematika sebelum dievaluasi
     */
    function isValidExpression(expr) {
        // Jelaskan Kodingan ini apa=Regex untuk memvalidasi karakter yang diizinkan dalam ekspresi matematika
        const validChars = /^[0-9+\-*/().\s%]+$/;
        if (!validChars.test(expr)) {
            return false;
        }
        
        // Jelaskan Kodingan ini apa=Validasi tanda kurung seimbang
        let bracketCount = 0;
        for (let char of expr) {
            if (char === '(') bracketCount++;
            if (char === ')') bracketCount--;
            if (bracketCount < 0) return false;
        }
        
        return bracketCount === 0;
    }

    // Jelaskan Kodingan ini apa=Menambahkan event listener click untuk semua tombol kalkulator dengan efek tambahan
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // Jelaskan Kodingan ini apa=Menambahkan efek tekan pada tombol
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
            
            const value = this.getAttribute('data-value');

            // Jelaskan Kodingan ini apa=Switch case untuk menangani berbagai jenis tombol berdasarkan data-value
            switch(value) {
                case 'C':
                    // Jelaskan Kodingan ini apa=Memanggil fungsi clear ketika tombol C ditekan dengan efek khusus
                    clearDisplay();
                    break;
                case 'DEL':
                    // Jelaskan Kodingan ini apa=Memanggil fungsi delete ketika tombol DEL ditekan
                    deleteLastChar();
                    break;
                case '=':
                    // Jelaskan Kodingan ini apa=Memanggil fungsi calculate ketika tombol = ditekan
                    calculateResult();
                    break;
                default:
                    // Jelaskan Kodingan ini apa=Jika status sedang success/error, clear dulu sebelum input baru
                    if (statusImage.src.includes('Sukses') || statusImage.src.includes('Error')) {
                        clearDisplay();
                    }
                    appendToDisplay(value);
                    break;
            }
        });
    });

    // Jelaskan Kodingan ini apa=Menambahkan event listener untuk input keyboard (keyboard support) dengan feedback visual
    document.addEventListener('keydown', (e) => {
        const key = e.key;

        // Jelaskan Kodingan ini apa=Memberikan efek visual pada tombol yang sesuai dengan keyboard
        const keyToButton = {
            '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
            '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
            '.': '.', '+': '+', '-': '-', '*': '*', '/': '/',
            '%': '%', 'Enter': '=', '=': '=', 'Backspace': 'DEL',
            'Escape': 'C', 'c': 'C', 'C': 'C'
        };

        if (keyToButton[key]) {
            const button = document.querySelector(`[data-value="${keyToButton[key]}"]`);
            if (button) {
                button.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    button.style.transform = '';
                }, 100);
            }
        }

        if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
            if (statusImage.src.includes('Sukses') || statusImage.src.includes('Error')) {
                clearDisplay();
            }
            appendToDisplay(key);
            e.preventDefault();
        } else if (key === 'Enter' || key === '=') {
            calculateResult();
            e.preventDefault();
        } else if (key === 'Backspace') {
            deleteLastChar();
            e.preventDefault();
        } else if (key === 'Escape' || key.toLowerCase() === 'c') {
            clearDisplay();
            e.preventDefault();
        }
    });

    // Jelaskan Kodingan ini apa=Menambahkan efek hover sound (placeholder untuk fitur audio)
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

});