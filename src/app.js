document.addEventListener("alpine:init", () => {
  // Data Menu Minuman & Makanan
  Alpine.data("menuData", () => ({
    drinks: [
      {
        id: 1,
        name: "Espresso",
        img: "imgmenuExpresso.jpg.jpeg",
        price: 15000,
      },
      {
        id: 2,
        name: "Cappuccino",
        img: "imgimgmenucapucino.jpg.jpeg.jpeg",
        price: 25000,
      },
      { id: 3, name: "Kopi Rindu", img: "kopimemek.jpg.jpeg", price: 30000 },
      { id: 4, name: "Long Black", img: "kopipanji.jpg.jpeg", price: 35000 },
      { id: 5, name: "Macha", img: "ijo.jpg.jpeg", price: 20000 },
      {
        id: 6,
        name: "Iced Latte",
        img: "imgmenucafelatte.jpg.jpeg",
        price: 40000,
      },
    ],
    foods: [
      {
        id: 7,
        name: "Pasta Truffle Parmesan",
        img: "makananenak.jpg.jpeg",
        price: 35000,
      },
      {
        id: 8,
        name: "Platter Ayam Goreng Krispy",
        img: "makanan2.jpg.jpeg",
        price: 65000,
      },
      {
        id: 9,
        name: "Cheesecake Karamel Berry",
        img: "kueebasi.jpg.jpeg",
        price: 40000,
      },
      {
        id: 10,
        name: "Rice Bowl Daging Teriyaki",
        img: "ricebool.jpg.jpeg",
        price: 35000,
      },
      {
        id: 11,
        name: "Pancake Strobery Madu",
        img: "stobery.jpg.jpeg",
        price: 40000,
      },
      {
        id: 12,
        name: "Kue Coklat Almond",
        img: "coklat.jpg.jpeg",
        price: 35000,
      },
    ],
  }));

  // Store Keranjang & Pembayaran (QR All Payment & Cash)
  Alpine.store("cart", {
    items: [],
    total: 0,
    quantity: 0,
    paymentMethod: "qris",
    showQrModal: false,
    showCashModal: false,
    qrCodeUrl: "",
    orderCode: "",
    customer: {
      name: "",
      email: "",
      phone: "",
    },

    get isFormValid() {
      return (
        this.customer.name.trim() !== "" &&
        this.customer.email.trim() !== "" &&
        this.customer.phone.trim() !== ""
      );
    },

    add(newItem) {
      const cartItem = this.items.find((item) => item.id === newItem.id);

      if (!cartItem) {
        this.items.push({ ...newItem, quantity: 1, total: newItem.price });
        this.quantity++;
        this.total += newItem.price;
      } else {
        this.items = this.items.map((item) => {
          if (item.id !== newItem.id) {
            return item;
          } else {
            item.quantity++;
            item.total = item.price * item.quantity;
            this.quantity++;
            this.total += item.price;
            return item;
          }
        });
      }
    },

    remove(id) {
      const cartItem = this.items.find((item) => item.id === id);

      if (cartItem.quantity > 1) {
        this.items = this.items.map((item) => {
          if (item.id !== id) {
            return item;
          } else {
            item.quantity--;
            item.total = item.price * item.quantity;
            this.quantity--;
            this.total -= item.price;
            return item;
          }
        });
      } else if (cartItem.quantity === 1) {
        this.items = this.items.filter((item) => item.id !== id);
        this.quantity--;
        this.total -= cartItem.price;
      }
    },

    checkout() {
      if (!this.isFormValid || this.items.length === 0) return;

      const shoppingCart = document.querySelector(".shopping-cart");
      if (shoppingCart) shoppingCart.classList.remove("active");

      if (this.paymentMethod === "qris") {
        const orderSummary = this.items
          .map((i) => `${i.name} (${i.quantity}x)`)
          .join(", ");
        const qrData = `QRIS-ALL-PAYMENT | Kedai Kopi Rindu | Pemesan: ${this.customer.name} | Total: Rp${this.total} | Pesanan: ${orderSummary}`;

        this.qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(qrData)}`;
        this.showQrModal = true;
      } else {
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        this.orderCode = `KR-${randomNum}`;
        this.showCashModal = true;
      }
    },

    confirmPayment() {
      if (this.paymentMethod === "qris") {
        alert(
          `Terima kasih ${this.customer.name}! Pembayaran QRIS All Payment sebesar ${rupiah(this.total)} telah diterima. Pesanan Anda segera diproses.`,
        );
      } else {
        alert(
          `Pesanan Cash (${this.orderCode}) atas nama ${this.customer.name} tercatat! Silakan bayar ${rupiah(this.total)} di kasir.`,
        );
      }

      this.items = [];
      this.total = 0;
      this.quantity = 0;
      this.showQrModal = false;
      this.showCashModal = false;
      this.paymentMethod = "qris";
      this.customer = { name: "", email: "", phone: "" };
    },
  });
});

// Format angka ke Rupiah (IDR)
const rupiah = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
};
