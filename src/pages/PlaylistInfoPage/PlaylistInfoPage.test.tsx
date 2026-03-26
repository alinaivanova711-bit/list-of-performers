import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { PlaylistInfoPage } from "./PlaylistInfoPage";
import { PLAYLISTS } from "../../data";

const renderComponent = (url: string) => {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/playlists/:playlistId" element={<PlaylistInfoPage />} />
      </Routes>
    </MemoryRouter>
  );
};

describe("PlaylistInfoPage", () => {

  it("показывает текст если плейлист не найден", () => {
    renderComponent("/playlists/999");
    expect(
      screen.getByText("Такого плейлиста нет")
    ).toBeInTheDocument();

  });

  it("показывает данные плейлиста", () => {
    renderComponent("/playlists/0");

    const playlist = PLAYLISTS[0];

    expect(screen.getByText(playlist.genre)).toBeInTheDocument();
    expect(screen.getByText(playlist.name)).toBeInTheDocument();
    
    const songs = screen.getAllByRole("listitem");
    expect(songs.length).toBe(playlist.songs.length);

  });

});