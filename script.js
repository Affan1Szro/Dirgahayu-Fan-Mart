// Script interaksi tombol beli
document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll(".btn-beli");

    buttons.forEach(btn => {
        btn.addEventListener("click", function () {
            const productName = this.getAttribute("data-name");
            alert(`Anda telah membeli: ${productName}`);
        });
    });

    // Efek klik promo
    const promo = document.querySelector(".promo");
    if (promo) {
        promo.addEventListener("click", function () {
            alert("Promo spesial! Dapatkan diskon hingga 79% 🎉");
        });
    }
});
        function navigateTo(pageId) {
            document.querySelectorAll('main > div').forEach(page => {
                page.classList.add('hidden');
            });
            document.getElementById(pageId).classList.remove('hidden');
            window.scrollTo(0, 0);
        }
        function handleBeli(productName, productPrice, productImage) {
            document.getElementById('product_name').value = productName;
            document.getElementById('product_price').value = productPrice;
            document.getElementById('selected-product-image').src = productImage;
            document.getElementById('selected-product-name').textContent = productName;
            navigateTo('transaksi');
        }
        function handleCheckout(event) {
            event.preventDefault();
            const formData = new FormData(event.target);
            const data = Object.fromEntries(formData.entries());
            if (!data.nama_lengkap || !data.alamat || !data.no_telepon || !data.email || !data.jumlah) {
                alert('Mohon lengkapi semua field yang wajib diisi.');
                return;
            }
            const invoiceNumber = `INV-${Date.now()}`;
            const total = parseInt(data.jumlah) * parseFloat(document.getElementById('product_price').value);
            document.getElementById('invoice-number').textContent = invoiceNumber;
            document.getElementById('invoice-date').textContent = new Date().toLocaleDateString('id-ID');
            document.getElementById('invoice-nama').textContent = data.nama_lengkap;
            document.getElementById('invoice-alamat').textContent = data.alamat;
            document.getElementById('invoice-email').textContent = data.email;
            document.getElementById('invoice-telepon').textContent = data.no_telepon;
            document.getElementById('invoice-produk').textContent = document.getElementById('product_name').value;
            document.getElementById('invoice-jumlah').textContent = data.jumlah;
            document.getElementById('invoice-harga').textContent = `Rp ${parseFloat(document.getElementById('product_price').value).toLocaleString('id-ID')}`;
            document.getElementById('invoice-total').textContent = `Rp ${total.toLocaleString('id-ID')}`;
            navigateTo('struk');
        }

        document.addEventListener('DOMContentLoaded', () => {
            // Logic to set the final invoice total correctly.
            const observer = new MutationObserver(function (mutations) {
                mutations.forEach(function (mutation) {
                    if (mutation.target.id === 'invoice-total' && mutation.target.textContent !== '') {
                        document.getElementById('invoice-total-final').textContent = document.getElementById('invoice-total').textContent;
                    }
                });
            });
            const config = { characterData: true, childList: true, subtree: true };
            observer.observe(document.getElementById('invoice-total'), config);
            // Initial page view
            navigateTo('produk'); 
        });