# Node.js Base Project Template

This is a base Node.js project template that anyone can use as a starting point.  
It has been prepared by following important code quality principles and project management best practices.

Feel free to modify or extend anything based on your requirements.

---

## Project Structure


---

## src/

The `src` folder contains all the actual source code of the project.

- This folder does **not** include tests
- You should create a separate `tests/` folder if required

---

## config/

This folder contains all configuration-related code.

Anything related to setting up libraries or modules should be placed here.

### Examples:
- Setting up `dotenv` to manage environment variables (e.g. `server-config.js`)
- Configuring a logging library to generate meaningful logs

If something is a one-time setup or global configuration, it belongs in this folder.

---

## routes/

The `routes` folder is used to register application routes.

Here you:
- Define API routes
- Attach middlewares
- Connect routes to controllers

---

## middlewares/

Middlewares intercept incoming requests before they reach controllers.

Common use cases:
- Request validation
- Authentication and authorization
- Request transformation
- Rate limiting

---

## controllers/

Controllers act as the final layer before the business logic.

Responsibilities:
- Receive incoming requests and extract required data
- Call the business logic layer
- Structure and send API responses

Controllers should **not contain business logic**.  
They only handle request–response coordination.

`repositories`->this folder contain all the logic using which we interact with the database by writing quries or ORM quries will go here 

`services`-> contains the business logic of the application and iteracts with repositories to get the data and process it 

`models`-> contains the schema of the database


`utils`-> contains the utility functions that are used across the application 