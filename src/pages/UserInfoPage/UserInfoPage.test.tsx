import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { UserInfoPage } from "./UserInfoPage";
import { USERS } from "../../data";
import '@testing-library/jest-dom';

const renderUser = (url: string) => {
  return render (
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/users/:userId" element={<UserInfoPage />} />
      </Routes>
    </MemoryRouter>
  );
};

describe("UserInfoPage", () => {
  it("показывает текст если пользователь не найден", () => {
    renderUser("/users/999");
    expect(screen.getByText("пользователя таким userId нет")).toBeInTheDocument();
  });

  it("показывает данные пользователя", () => {
    renderUser("/users/0");
    const user = USERS[0];
    expect(screen.getByText(user.email)).toBeInTheDocument();
    expect(screen.getByText(user.fullName)).toBeInTheDocument();
    const link = screen.getByRole("link");
    expect(link).toBeInTheDocument();

  });

});