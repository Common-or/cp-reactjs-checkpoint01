# Aurora One — React Checkpoint 01

A React + React-Bootstrap checkpoint project: a product card assembled from four
single-field components, with a personalised greeting underneath.

![Aurora One preview](docs/preview.png)

## Exercise checklist

| Requirement | Where it is handled |
| --- | --- |
| Create a project with create-react-app | Standard CRA 5 project (`react-scripts`) |
| Use `App.js` from `src/` as the root component | `src/App.js` |
| Create `product.js` with name, price, description and image | `src/product.js` — exported as the default object |
| Create `Name`, `Price`, `Description` and `Image` components | `src/components/` |
| Export every component and import it in `App.js` | Default exports, imported at the top of `src/App.js` |
| Import the product object into every new component | Each component imports `../product` |
| Build a card with React-Bootstrap containing all four components | `Card`, `Card.Body`, `Row`, `Col`, `Badge`, `Button` in `src/App.js` |
| Show “Hello, {first name}” or “Hello, there!” below the card | `firstName` + `hasFirstName` in `src/App.js` |
| Show an image only when a first name is provided | Conditional greeting portrait (`public/images/avatar.svg`) |
| Be creative with styling | Warm editorial theme, original SVG artwork, motion and responsive layout |

## Run it

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

Other useful commands:

```bash
npm test        # verifies all four product fields and the greeting
npm run build   # creates a production build
```

The layout has been checked at desktop and mobile widths, including the
no-first-name fallback.

## Project structure

```
docs/
  preview.png               screenshot used above
public/
  images/
    aurora-headphones.svg   original product illustration
    avatar.svg              original greeting portrait
  favicon.svg
  logo192.png
  logo512.png
src/
  components/
    Name.js                 renders product.name
    Price.js                renders product.price in USD
    Description.js          renders product.description
    Image.js                renders product.image
  App.js                    root component: card + greeting
  App.test.js               rendering test
  App.css                   component styling
  index.css                 global styles, fonts and page background
  product.js                product object (name, price, description, image)
```

## The greeting

`firstName` lives just above `App` in `src/App.js`:

```js
const firstName = "Sarah";
```

- With a name: **“Hello, Sarah!”** and a portrait are displayed.
- Without a name (`const firstName = "";`): the portrait is hidden and the
  message falls back to **“Hello, there!”**.

## Make it yours

- Edit the product fields in `src/product.js`.
- Edit the greeting name in `src/App.js`.
- Adjust the palette, typography and spacing variables in `src/index.css`.
- Replace the images in `public/images/` with any photo or illustration, then
  update the `image` path in `src/product.js`.

## Built with

- [Create React App](https://create-react-app.dev/)
- [React](https://react.dev/)
- [React-Bootstrap](https://react-bootstrap.github.io/) and Bootstrap 5
