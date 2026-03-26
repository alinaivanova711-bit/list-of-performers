import { Link, useParams } from "react-router-dom";
import { PLAYLISTS } from "../../data";
import "./PlaylistInfoPage.css"

export function PlaylistInfoPage () {
    const {playlistId} = useParams<{playlistId: string}>();
    const playlist = PLAYLISTS.find(
        (playlist) => playlist.id === Number(playlistId)
    );

    if (!playlist) {
        return(
            <div className="playlistInfoPage">
                <h2>PlaylistInfoPage</h2>
                <div className="playlists">
                    <p>Такого плейлиста нет</p>
                </div>
            </div>
        );
    }

    return (
        <div className="playlistInfoPage">
            <h2 className="playlistInfoPage__title">PlaylistInfoPage</h2>
            <div className="playlistInfoPage__wrapper">
               <p className="playlistInfoPage__genre">
                    Жанр:
                    <Link
                        to={`/playlists?searchGenre=${playlist.genre.toLowerCase()}`}
                        className="playlistInfoPage__link"
                    >
                        {playlist.genre}
                    </Link>
                </p>
				<p className="playlistInfoPage__description">Название:
                    <span className="playlistInfoPage__link"> {playlist.name}</span>
                </p>
                
                <ul className="playlistInfoPage__list" data-testid="songs-list">
                    {playlist.songs.map((song, index) => (
                        <li key={`${song}-${index}`}> - {song}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
} 