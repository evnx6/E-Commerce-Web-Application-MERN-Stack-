import { createContext, useState ,useEffect} from "react";
import { products } from "../assets/assets"; 
import axios from "axios";


export const ShopContext = createContext();


const ShopContextProvider = (props) => {
  const currency = "$";
  const delivery_fee = 10;
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
const [products, setProducts] = useState([]); // 2. Ubah dari statis ke dinamis
  const backendUrl = import.meta.env.VITE_BACKEND_URL; // 3. Panggil dari .env

  // Fungsi untuk mengambil data produk dari Backend
  const getProductsData = async () => {
    try {
      const response = await axios.get(backendUrl + '/api/product/list');
      console.log("Data dari backend:", response.data); // LIHAT INI DI CONSOLE
      if (response.data.success) {
        setProducts(response.data.products);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
  const savedCart = localStorage.getItem("cartItems");
  if (savedCart) {
    setCartItems(JSON.parse(savedCart));
  }
}, []);
useEffect(() => {
    getProductsData();
  }, []);
useEffect(() => {
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
}, [cartItems]);

  // Fungsi Filter Produk (Digunakan di Home & Collection)
  const getFilteredProducts = () => {
    let filtered = products;
    if (showSearch && search) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    return filtered;
  };

  // Fungsi Tambah ke Keranjang
  const addToCart = async (itemId, size) => {
    if (!size) {
      alert("Silakan pilih ukuran terlebih dahulu!");
      return;
    }
    let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }
    setCartItems(cartData);
  };

  // Fungsi Menghitung Total Jumlah Item
  const getCartCount = () => {
    let totalCount = 0;
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalCount += cartItems[items][item];
          }
        } catch (error) {
          console.error(error);
        }
      }
    }
    return totalCount;
  };

  // Fungsi Update Kuantitas
  const updateQuantity = async (itemId, size, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId][size] = quantity;
    setCartItems(cartData);
  };

  // Fungsi Menghitung Total Harga
  const getCartAmount = () => {
    let totalAmount = 0;
    for (const items in cartItems) {
      let itemInfo = products.find((product) => product._id === items);
      if (itemInfo)
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalAmount += itemInfo.price * cartItems[items][item];
          }
        } catch (error) {
          console.error(error);
        }
      }
    }
    return totalAmount;
  };

  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    getFilteredProducts, // Menambahkan fungsi filter ke dalam value agar bisa diakses global
  };

  return (
    <ShopContext.Provider value={value}>
      
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;