const totalProduct = document.getElementById("total-product");
const inStock = document.getElementById("in-stock");
const lowStock = document.getElementById("low-stock");
const outOfStock = document.getElementById("out-of-stock");

const getProducts = async () => {
  let endpoint = `/api/products`;

  try {
    const res = await fetch(endpoint, { method: "GET" });
    const data = await res.json();

    totalProduct.textContent = data.count;

    const stockProducts = data.products.filter(
      (product) => product.status === "in-stock",
    );
    const lowStockProducts = data.products.filter(
      (product) => product.status === "low-stock",
    );
    const outOfStockProducts = data.products.filter(
      (product) => product.status === "out-of-stock",
    );

    //console.log(stockProduct, lowStockProduct, outOfStockProduct)
    inStock.textContent = stockProducts.length;
    lowStock.textContent = lowStockProducts.length;
    outOfStock.textContent = outOfStockProducts.length;
  } catch (error) {
    console.log(error);
  }
};

getProducts();
