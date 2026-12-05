Demo Home Furniture and Decor Store

 Project overview :
This is an online shop for home and everyday items. It is built with React and TypeScript. The homepage shows products saved in the project. The Products page loads products from DummyJSON.

 How the app starts:

1. index.html provides the area where the app appears.
2. main.tsx starts React and sets up React Query and page navigation.
3. App.tsx displays the announcement bar and header and footer and reservation bag.
4. RoutesApi.tsx decides which page to show for each address.

 Pages and navigation :

The home page is at It shows the local product catalog.

The products page is at /products It loads products from DummyJSON.

The users page is at /users It demonstrates loading and managing sample users.

The post editing page is at /posts/update It demonstrates loading and editing a post.

The post deletion page is at /posts/delete It demonstrates loading and deleting a post.

The about page is at /about Any unknown address shows a page not found message.

 Parts of the shop :

Header.tsx contains search and navigation links and buttons for favorites and the reservation bag.

HomePage.tsx displays the hero section and store benefits and local products Visitors can search and choose a category and sort by price and show favorites.

ProductCard.tsx displays each product image and price and rating and category Its buttons add the product to favorites or to the reservation bag.

CartDrawer.tsx lets visitors change quantities and remove products and clear the bag or confirm a reservation.

The benefits section opens a small details window. The email form in the footer shows a confirmation message but it is not connected to an email service.

 Data and features :

useState : stores short term information such as the search text and selected category and sort option and form values.

Zustand : shares the cart and favorites and reservations and API demo data between parts of the app. The cart and favorites and reservations are saved in the browser. API demo changes are not saved permanently.

Routes : decide which page appears for each address.

useQuery : loads products from DummyJSON and tracks whether they are loading or have arrived or caused an error It keeps results for five minutes and allows a retry if the request fails.

useEffect : is not currently used in the React app. Product loading uses useQuery. User and post requests start when visitors press buttons.

localStorage : helps Zustand remember the cart and favorites and reservations after the page is refreshed.

 Products and APIs :

The homepage gets its products from products.ts. The catalog includes home items and lighting and kitchen items and tech and accessories.

The Products page uses ProductsApi.tsx to get products from DummyJSON It shows a loading message while waiting If the request fails it shows an error message and a retry button. This page needs an internet connection.

The Users page uses JSONPlaceholder to demonstrate loading and adding and editing and deleting sample users The post pages demonstrate loading and editing and deleting a sample post JSONPlaceholder simulates these requests but does not save the changes permanently.

 Reservation bag :

When a visitor adds a product it appears in the reservation bag. Visitors can change quantities and remove products and see the total. Confirming the reservation saves it in the browser and empties the bag. This is only a demo. It does not contact a real store or reserve real stock or process payment.

Strapi and design :

A Strapi project is in a separate folder. The React app currently gets products from DummyJSON and uses JSONPlaceholder for user and post demos. The React app is not connected to Strapi.

Strapi has product and category settings The product category relationship currently points to the article model. This may need to be changed if Strapi is connected later.

The design uses Tailwind and index.css loads Tailwind. tailwindStyles.ts contains the styling classes.

I reviewed the project files to prepare this overview I did not change the project.
