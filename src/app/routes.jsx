import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { BoardsPage } from "./pages/BoardsPage";
import { BoardDetailPage } from "./pages/BoardDetailPage";
import { UsersPage } from "./pages/UsersPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        element: <BoardsPage />,
      },
      {
        path: "board/:boardId",
        element: <BoardDetailPage />,
      },
      {
        path: "users",
        element: <UsersPage />,
      },
    ],
  },
  {
    path: "*",
    element: <BoardsPage />,
  },
]);