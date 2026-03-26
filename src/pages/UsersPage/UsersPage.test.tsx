import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { UsersPage } from "./UsersPage";
import { useSearchParams } from "react-router-dom";

const setSearchParams = jest.fn();
const mockSetSearchParams = new URLSearchParams({searchName: ""})

jest.mock("react-router-dom", () => ({
    ...jest.requireActual("react-router-dom"),
    useSearchParams: () => [mockSetSearchParams, setSearchParams]
}));

describe("UserPage", () => {
    beforeEach(() => {
        setSearchParams.mockClear();
    });

    it ('вызывает useSearchParams при вводе имени пользователя', () => {
        render (
            <MemoryRouter>
                <UsersPage/>
            </MemoryRouter>
        );
        const input = screen.getByTestId("NameInput");
        fireEvent.change(input, {target: {value: "Alia"}});
        expect(setSearchParams).toHaveBeenCalled();
    })
})