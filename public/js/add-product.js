const form = document.getElementById("add-product-form");
const message = document.getElementById("product-message");

form.addEventListener("submit", createProduct);

const createProduct = async (e) => {
  e.preventDefault();

  const endpoint = "/api/products";

  const productData = {
    name: form.name.value,
    sku: form.sku.value,
    category: form.category.value,
    price: Number(form.price.value),
    quantity: Number(form.quantity.value),
  };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(productData),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to create product");
    }

    message.textContent = "✅ Product created successfully";
    message.style.color = "green";

    form.reset();
  } catch (error) {
    message.textContent = error.message;
    message.style.color = "red";
  }
};
