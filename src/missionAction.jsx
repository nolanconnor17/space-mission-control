function MissionAction(props) {
    const statuses = ["Planned", "Active", "Completed"];

    return (
        <div style={{ marginTop: "10px" }}>
            {statuses.map(function(status) {
                return (
                    <button
                        key={status}
                        onClick={function() {
                            props.updateStatus(props.missionId, status);
                        }}
                        style={{
                            marginRight: "5px",
                            padding: "5px 10px",
                            cursor: "pointer"
                        }}
                    >
                        {status}
                    </button>
                );
            })}
        </div>
    );
}

export default MissionAction;