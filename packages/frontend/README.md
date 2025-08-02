# Frontend

## Tech Stack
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

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/vimasan/oneChat.git
    cd oneChat
    ```

2.  **Configure the Frontend:**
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
    - Start the application
        ```sh
        node --run dev
        ```

    The frontend application will be available at `http://localhost:5173` (or the port that Vite assigns).