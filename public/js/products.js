const tableEl = document.getElementById("table");
const searchInput = document.getElementById("search-input");
const selectEl = document.getElementById("select-el");
const mainContainer = document.getElementById("main-container");

const getProducts = async (query, value) => {
  let endpoint = `/api/products`;
  if (query && value) {
    endpoint = `/api/products?${query}=${value}`;
  }
  tableEl.innerHTML = "Loading...";
  try {
    const res = await fetch(endpoint, { method: "GET" });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to load products");
    }

    tableEl.innerHTML = "";
    data.products.forEach((product) => {
      tableEl.innerHTML += `
          <tr>
          <td>${product.name}</td>
          <td>${product.sku}</td>
          <td>${product.category}</td>
          <td>$${product.price}</td>
          <td>${product.quantity}</td>
          <td><span class="badge ${getStatusClass(product.status)}">${product.status}</span></td>
          <td>
            <button onClick="updateProduct('${product._id}')" class="btn edit">Edit</button>
            <button onClick="deleteProduct('${product._id}')" class="btn danger delete">Delete</button>
          </td>
          </tr>
          `;
    });
  } catch (error) {
    console.log(error);
    tableEl.textContent = "OOPS - something went wrong, please try again later";
  }
};

const getSingleProduct = async (id) => {
  let endpoint = `/api/products/${id}`;

  try {
    const res = await fetch(endpoint, { method: "GET" });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Product not found");
    }

    return data.product;
  } catch (error) {
    console.log(error);
  }
};

const getStatusClass = (status) => {
  if (status === "in-stock") return "success";
  if (status === "low-stock") return "warning";
  return "danger";
};

const updateProduct = async (id) => {
  try {
    const product = await getSingleProduct(id);

    if (!product) {
      console.error("Product not found");
      return;
    }

    mainContainer.innerHTML = `
          <section class="form-container">
        <h2>Update Product</h2>

        <form id="update-product-form">
          <label for="name">Product Name</label>
          <input type="text" name="name" value="${product.name}" placeholder="Product name" />

          <label>SKU</label>
          <input type="text" name="sku" value="${product.sku}" placeholder="Unique SKU" />

          <label>Category</label>
          <input type="text" name="category" value="${product.category}" placeholder="Category" />

          <label>Price</label>
          <input type="number" name="price" value="${product.price}" placeholder="Price" />

          <label>Quantity</label>
          <input type="number" name="quantity" value="${product.quantity}" placeholder="Stock quantity" />

          <button type="submit" class="btn primary">Save Product</button>
        </form>
        <p id="product-message"></p>
      </section>
          `;

    const form = document.getElementById("update-product-form");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const updatedData = {
        name: form.name.value,
        sku: form.sku.value,
        category: form.category.value,
        price: Number(form.price.value),
        quantity: Number(form.quantity.value),
      };
      // console.log(updatedData);

      // console.log(`/api/products/${product._id}`)
      try {
        const res = await fetch(`/api/products/${product._id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedData),
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.message || "Update failed");
        }

        window.location.href = "/products.html";
      } catch (error) {
        console.error(error.message);
      }
    });
  } catch (error) {
    console.log(error.message);
  }
};

const deleteProduct = async (id) => {
  const endpoint = `/api/products/${id}`;

  try {
    const deleteConfirm = window.confirm(
      "Are you sure, you want to delete a product?",
    );
    if (!deleteConfirm) return;
    const res = await fetch(endpoint, {
      method: "DELETE",
    });
    const data = await res.json();
    window.location.href = "/products.html";
  } catch (error) {
    console.log(error.message);
  }
};

let timer;
const debounce = (callback, delay) => {
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      callback(...args);
    }, delay);
  };
};

const handleSearch = (e) => {
  const value = e.target.value.trim();
  if (value === "") {
    getProducts();
  } else {
    getProducts("name", value);
  }
};

const debounceSearch = debounce(handleSearch, 400);

selectEl.addEventListener("change", () => {
  const value = selectEl.value;

  if (value === "all") {
    getProducts();
  } else if (value === "electronics") {
    getProducts("category", "electronics");
  } else if (value === "clothing") {
    getProducts("category", "clothing");
  }
});

searchInput.addEventListener("input", debounceSearch);

getProducts("name", "");
