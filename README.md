# Aurora Store — React Checkpoint 01

A simple React and React-Bootstrap product card built for the React checkpoint.
The card shows a product photo, name, price and description, with a personalised
greeting underneath.

![Aurora Store preview](docs/preview.png)

## Requirements covered

- [x] Project created with create-react-app
- [x] `App.js` in `src/` is the root component
- [x] `product.js` exports an object with the product name, price, description
      and image path
- [x] `Name.js`, `Price.js`, `Description.js` and `Image.js` each render one
      product field
- [x] Every component is exported and imported in `App.js`
- [x] Every field component imports the shared product object
- [x] The product card is built with React-Bootstrap (`Card`, `Container`,
      `Row`, `Col`, `Badge`, `Button`, `Navbar`)
- [x] A greeting below the card says “Hello, Roland!” or falls back to
      “Hello, there!”
- [x] A greeting image is shown only when a first name is provided
- [x] Custom CSS gives the page its own look

## Run it

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

Other commands:

```bash
npm test        # renders the app and checks all product fields and greeting
npm run build   # production build
```

## Project structure

```
docs/
  preview.png               screenshot used above
public/
  images/
    headphones.jpg          product photo
    greeting.jpg            random greeting image
  favicon.svg
  logo192.png
  logo512.png
src/
  components/
    Name.js                 renders product.name
    Price.js                renders product.price
    Description.js          renders product.description
    Image.js                renders product.image
  App.js                    root component: card + greeting
  App.test.js               rendering test
  App.css                   page and card styles
  index.css                 base page styles
  product.js                product object
```

## The greeting

`firstName` is defined above the `App` component in `src/App.js`:

```js
const firstName = "Roland";
```

- With a name: **“Hello, Roland!”** and a greeting image are shown.
- Without a name (`const firstName = "";`): the image is hidden and the
  message is **“Hello, there!”**.

## Images

The product photo comes from [Unsplash](https://unsplash.com) and is used under
the [Unsplash License](https://unsplash.com/license). The greeting image is a
random placeholder from [Lorem Picsum](https://picsum.photos), which serves
Unsplash photos. Both images are stored locally in `public/images/` so the app
does not depend on external image links.

## Built with

- [Create React App](https://create-react-app.dev/)
- [React](https://react.dev/)
- [React-Bootstrap](https://react-bootstrap.github.io/) and Bootstrap 5
