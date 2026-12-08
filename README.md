# Shopping Cart UI Upgrade — Runnable Project

Recreation of the uploaded **“SHOPPING CART UI UPGRADE — HTML | CSS”** video.

## Video UI recreated

### Basic Cart UI
- One Nike Sneakers item, size 42, $49.99.
- Quantity stepper.
- Cart total and Checkout button.
- Remove item control.

### Premium Cart UI
- Cart header with item count and remove action.
- Nike Free product card with red/black shoe thumbnail, size 42 and $49.99 unit price.
- Quantity stepper and wishlist heart.
- Free-shipping progress message and progress bar.
- Subtotal, shipping and grand total.
- Gradient Proceed to Checkout button and wishlist action.

## Working interactions

- Increase/decrease quantity (minimum 0).
- Totals and item count update automatically.
- Premium cart calculates $5 shipping under $60 and free shipping at $60 or more.
- Remove item empties the cart.
- Wishlist buttons toggle saved state.
- Checkout buttons show a demo confirmation toast.

The video shows a $49.99 item, $5.00 shipping and $54.99 total. The $60 free-shipping threshold is inferred from the visible “save $10.00 more” message; the original backend shipping rules are not visible.

## Readable source code transcribed from the video

### HTML

```html
<div class="premium-box">
  <div class="premium-header">
    <div class="title"></div>
    <button class="remove-btn"></button>
  </div>
  <div class="product">
    <div class="thumb"></div>
    <div class="details">
      <h3>Nike Free</h3>
      <div class="product-meta">
        <small>Size : 42</small>
        <div class="color-option"></div>
      </div>
    </div>
    <div class="product-action"></div>
  </div>
  <div class="progress"></div>
  <div class="summary"></div>
  <div class="checkout-area">
    <button class="premium-btn"></button>
    <button class="wishlist-btn"></button>
  </div>
</div>
```

### CSS (readable portions)

```css
.product {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  margin-bottom: 14px;
  border-radius: 14px;
  background: #faf9ff;
  border: 1px solid #ece8ff;
}

.thumb {
  width: 62px;
  height: 62px;
  border-radius: 16px;
  background: #fff;
  display: grid;
  place-items: center;
  overflow: hidden;
}

.stepper {
  border-radius: 14px;
  background: #fff;
  border: 1px solid #ece8ff;
}

.progress span {
  background: linear-gradient(90deg, #6d4cff, #a855f7);
}

.premium-btn {
  background: linear-gradient(135deg, #6d4cff, #9b4dff);
  box-shadow: 0 16px 35px rgba(109,76,255,.28);
}
```

Only legible source fragments are transcribed. The remaining markup, responsive styling and cart logic are reconstructed to create a complete runnable demo.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
shopping-cart-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a functional recreation of the video design and visible interactions, not a byte-for-byte extraction of the creator's complete original source project.
