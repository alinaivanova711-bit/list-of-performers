import { render, screen, fireEvent } from "@testing-library/react";
import { PlaylistsPage } from "./PlaylistsPage";
import { MemoryRouter } from "react-router-dom";

const setSearchParamsMock = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useSearchParams: () => [new URLSearchParams(), setSearchParamsMock],
}));

describe("PlaylistsPage", () => {
  beforeEach(() => {
    setSearchParamsMock.mockClear();
  });

  it("Вызывает setSearchParams при вводе жанра", () => {

    render(
      <MemoryRouter>
        <PlaylistsPage />
      </MemoryRouter>
    );

    const inputs = screen.getAllByRole("textbox");

    fireEvent.change(inputs[0], {
      target: { value: "rock" }
    });

    expect(setSearchParamsMock).toHaveBeenCalledTimes(1)
  });

});