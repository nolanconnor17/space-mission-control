function MissionCard(props) {
    const mission = props.mission;

    return (
        <div>
            <h2>{mission.name}</h2>
            <p><b>Status:</b> {mission.status}</p>
            <p><b>Crew:</b> {mission.crew.join(", ")}</p>
        </div>
    );
}

export default MissionCard;