function MissionFilter(props) {
    const filters = ["All", "Planned", "Active", "Completed"];

    return (
        <div style={{ marginBottom: "15px", textAlign: "center" }}>
            <p><b>Filter by status:</b></p>
            {filters.map(function(filter) {
                let buttonColor;
                let textColor;
                
                if (props.currentFilter === filter) {
                    buttonColor = "#007bff";
                    textColor = "white";
                } else {
                    buttonColor = "#ddd";
                    textColor = "black";
                }
                
                return (
                    <button
                        key={filter}
                        onClick={function() {
                            props.setFilter(filter);
                        }}
                        style={{
                            margin: "5px",
                            backgroundColor: buttonColor,
                            color: textColor,
                            border: "none",
                            borderRadius: "5px",
                            padding: "8px 12px",
                            cursor: "pointer",
                        }}
                    >
                        {filter}
                    </button>
                );
            })}
        </div>
    );
}

export default MissionFilter;