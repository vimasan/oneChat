# oneChat - Real-Time Chat Application

oneChat is a basic real-time chat application built with MongoDB, Express, React, Node.js, and TypeScript. It uses sockets for instant bidirectional communication between users.

## Features

-   **User Authentication:** Secure registration and login.
-   **Real-Time Messaging:** Send and receive messages instantly without reloading the page.
-   **Connected Users List:** See which users are active in the chat.
-   **User Avatars:** Basic profile customization.
-   **Clean and Modern Interface:** Simple and intuitive user interface.

## Tech Stack

### Backend

-   **Node.js:** JavaScript runtime environment.
-   **Express:** Framework for creating the REST API.
-   **MongoDB:** NoSQL database to store users and messages.
-   **Mongoose:** ODM for modeling application data for MongoDB.
-   **Socket.IO:** Library for real-time communication based on WebSockets.
-   **JSON Web Tokens (JWT):** For session management and authentication.
-   **Dotenv:** For managing environment variables.

### Frontend

-   **React:** Library for building user interfaces.
-   **Vite:** Ultra-fast frontend development tool.
-   **Socket.IO Client:** To connect with the WebSocket server.
-   **Axios:** HTTP client to make requests to the API.
-   **React Router:** For route management in the application.

## Getting Started

Follow these instructions to get a copy of the project running on your local machine for development and testing.

### Prerequisites

-   Node.js (v20 or higher)
-   npm
-   MongoDB (you can use a local instance or a cloud service like MongoDB Atlas)

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/vimasan/oneChat.git
    cd oneChat
    ```

2.  **Configure the Backend:**
    -   Navigate to the backend directory:
        ```sh
        cd packages/backend
        ```
    -   Install the dependencies:
        ```sh
        npm install
        ```
    -   Create a `.env.local` o `env` file in the root of `/packages/backend` and add the following environment variables:
        ```env
        # Port the server will run on
        BACK_PORT=3000

        # URL the server will run on
        BACK_URL=http://localhost

        # Frontend port
        FRONT_PORT=5173

        # Frontend URL
        FRONT_URL=http://localhost

        # Connection URI for your MongoDB database
        MONGO_URI=mongodb://localhost:27017/oneChat

        # Secret key for Express sessions
        SESSION_SECRET=your_secret_key_here
        ```

3.  **Configure the Frontend:**
    -   Open a new terminal and navigate to the frontend directory:
        ```sh
        cd packages/frontend
        ```
    -   Install the dependencies:
        ```sh
        npm install
        ```
    -   Create a `.env.local` o `env` file in the root of `/packages/frontend` and add the backend URL:
        ```env
        # URL where the backend server is running
        VITE_URL=http://localhost
        VITE_PORT=3000
        ```

4. Start the application from the `oneChat` folder
    ```sh
    node --run dev
    ```

    The backend server will be available at `http://localhost:3000` and the frontend application will be available at `http://localhost:5173` (or the port that Vite assigns).