const UserCard = ({ fullName, email, avatarNumber }) => {
  const avatarUrl = `https://api.dicebear.com/11.x/personas/svg?seed=profile-${avatarNumber}`;

  return (
    <tr>
      <th scope="row">
        <div className="user-name">
          <img src={avatarUrl} alt="" width={36} height={36} loading="lazy" />
          <span>{fullName}</span>
        </div>
      </th>
      <td><a href={`mailto:${email}`}>{email}</a></td>
    </tr>
  );
};

export default UserCard;
