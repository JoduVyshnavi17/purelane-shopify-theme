# Purelane Shopify Storefront

A custom Shopify storefront developed for the Purelane internship assignment.

## Project Overview

This project implements a Purelane-branded e-commerce storefront focused on plant-based and non-toxic home cleaning products.

The storefront includes a custom homepage, product collections, product pages, navigation, reviews, bundles, combos, and a functional shopping cart flow.

## Features

### Homepage
- Custom Purelane header and navigation
- Promotional ticker
- Hero/banner section
- Shop Our Essentials
- Best Selling Combos
- Bundles
- Customer Reviews
- Why Choose Purelane content
- Custom footer

### Navigation
The main navigation includes:

- Home
- Shop
- Combos
- Bundles
- Reviews

The Shop navigation links to the Shopify Shop All collection.

### Product & Collection Pages
- Shop All collection
- Combos collection
- Bundles collection
- Reviews section/page
- Product detail pages
- Product quantity controls
- Product availability/sold-out states

### Shopping Cart
- Add products to cart
- Update product quantity
- Remove products from cart
- Cart item count
- Cart total calculation
- Continue shopping flow

## Technology

- Shopify
- Shopify Liquid
- HTML5
- CSS3
- JavaScript
- Shopify Theme Architecture

## Theme Structure

```text
assets/
config/
layout/
locales/
sections/
snippets/
templates/
Homepage
   |
   +---- Shop
   |      |
   |      +---- Product
   |              |
   |              +---- Add to Cart
   |                       |
   |                       +---- Cart
   |
   +---- Combos
   |
   +---- Bundles
   |
   +---- Reviews
