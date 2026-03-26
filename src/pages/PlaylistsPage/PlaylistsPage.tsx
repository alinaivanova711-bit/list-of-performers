import { ChangeEvent } from "react";
import { PLAYLISTS } from "../../data";
import "./PlaylistsPage.css";
import { Link, useParams, useSearchParams } from "react-router-dom";

export function PlaylistsPage() {
    const [searchParam, setSearchParam] = useSearchParams();

    const handleSearchGenre = (event: ChangeEvent<HTMLInputElement>): void => {
        const value  = event.target.value;
        setSearchParam((prev) => {
            const params = new URLSearchParams(prev);
            params.set("searchGenre", value.toLowerCase());
        return params;
});
    };

    const handleSearchName = (event: ChangeEvent<HTMLInputElement>): void => {
        const value = event.target.value;
        setSearchParam((prev) => {
            const params = new URLSearchParams(prev);
            params.set("searchName", value.toLowerCase());
        return params;
});
    };

    const searchGenre = searchParam.get("searchGenre") || "";

    const searchName = searchParam.get("searchName") || "";

   

    const filteredPlaylists = PLAYLISTS.filter(({ genre, name }) => 
        genre.toLowerCase().includes(searchGenre) &&
        name.toLowerCase().includes(searchName)
    );

    return (
        <div className="playlistPage">
            <h2 className="playlistPage__title">PlaylistPage</h2>

            <div className="playlists">
                <label className="playlists__label">
                    Введите жанр{" "}
                    <input type="text" value={searchGenre} onChange={handleSearchGenre} />
                </label>
                <label className="playlists__label">
                    Введите название{" "}
                    <input type="text" value={searchName} onChange={handleSearchName} />
                </label>
                <ul className="playlists__list">
                    {filteredPlaylists.map(({ id, name, genre }) => (
                        <li key={id}>
                            <Link to={`/playlists/${id}`} className="playlists__link">
                              {name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}