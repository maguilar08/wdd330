import {getLocalStorage, setLocalStorage, alertMessage} from "./utils.mjs";

export default class ProductDetails {
  constructor(productId, dataSource) {
    this.productId = productId;
    this.product = {};
    this.dataSource = dataSource;
    this.feedbackTimeout = null;
  }


    async init() {
    this.product = await this.dataSource.findProductById(this.productId);
    console.log("Product details:", this.product);

    this.renderProductDetails();
    document
    .getElementById("addToCart")
    .addEventListener("click", this.addProductToCart.bind(this));
    }

    renderProductDetails() {
        document.querySelector(".product-detail h3").textContent =
        this.product.Brand.Name;

        document.querySelector(".product-detail h2").textContent =
        this.product.NameWithoutBrand;

        document.querySelector(".product-card__price").textContent =
        `$${this.product.FinalPrice.toFixed(2)}`;

        const productImage = document.querySelector(".product-detail img");
        // to use API
        //productImage.src = this.product.Image;
        productImage.src = this.product.Images.PrimaryLarge;
        productImage.alt = this.product.Name;

        document.querySelector(".product__description").innerHTML =
        this.product.DescriptionHtmlSimple;

        document.querySelector(".product__color").textContent =
        this.product.Colors[0].ColorName;
    }
    
    addProductToCart() {
        const cartItems = getLocalStorage("so-cart") || [];
        cartItems.push(this.product);
      setLocalStorage("so-cart", cartItems);
      
      // W04 Individual: Remove previous alerts
      document.querySelectorAll(".alert").forEach((alert) => {
        alert.remove();
      });

      // W04 Individual: Confirm that the product was added
      alertMessage("Product added to cart!", false);
      // W04 Individual: Visual button feedback
      const button = document.getElementById("addToCart");

      button.textContent = "✓ Added to Cart!";
      button.classList.add("added");

      clearTimeout(this.feedbackTimeout);

      this.feedbackTimeout = setTimeout(() => {
        button.textContent = "Add to Cart";
        button.classList.remove("added");
      }, 2500);
    }
}