import { Link, useParams } from "react-router-dom";
import { USERS } from "../../data";
import "./UserInfoPage.css";

export function UserInfoPage() {
	const { userId } = useParams<{ userId: string }>();
	const user = USERS[Number(userId)];

	if (!user) {
		return (
			<div className="userInfoPage">
				<h2>UserInfoPage</h2>

				<div className="users">
					<p>пользователя таким userId нет</p>
				</div>
			</div>
		);
	}

	return (
		<div className="userInfoPage">
			<div className="userInfoPage__wrapper">
				<p className="userInfoPage__text">{user.jobTitle}</p>
				<p className="userInfoPage__text">{user.email}</p>
				<img className="userInfoPage__img" src={user.avatar} alt="" width={200} height={200} />
				<p className="userInfoPage__name">{user.fullName}</p>
				<p className="userInfoPage__description">{user.bio}</p>
				<p className="userInfoPage__text">
					playlist:{'\u00A0'}      
					{user.playlist ? (
						<Link to={`/playlists/${user.playlist.id}`}>
							{user.playlist.name}
						</Link>
					) : (
						"У пользователя нет плейлиста"
					)}
				</p>
			</div>
		</div>
	);
}
