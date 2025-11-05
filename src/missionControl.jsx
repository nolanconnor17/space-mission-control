import { useState } from "react";
import MissionCard from "./MissionCard";
import MissionAction from "./MissionAction";
import MissionFilter from "./MissionFilter";

function MissionControl(props) {
    const [missionList, setMissionList] = useState(props.missions);
    const [filter, setFilter] = useState("All");

    function updateMissionStatus(id, newStatus) {
        const updated = missionList.map(function(mission) {
            if (mission.id === id) {
                return { ...mission, status: newStatus };
            }
            return mission;
        });
        setMissionList(updated);
    }

    // Filter missions based on selected filter
    let filteredMissions;
    if (filter === "All") {
        filteredMissions = missionList;
    } else {
        filteredMissions = missionList.filter(function(mission) {
            return mission.status === filter;
        });
    }

    return (
        <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
            <h1 style={{ textAlign: "center" }}>Mission Control Dashboard</h1>
            
            <MissionFilter currentFilter={filter} setFilter={setFilter} />
            
            <div>
                {filteredMissions.map(function(mission) {
                    return (
                        <div
                            key={mission.id}
                            style={{
                                border: "2px solid #4a90e2",
                                borderRadius: "8px",
                                padding: "15px",
                                marginBottom: "15px",
                                backgroundColor: "#f8f9fa"
                            }}
                        >
                            <MissionCard mission={mission} />
                            <MissionAction
                                missionId={mission.id}
                                updateStatus={updateMissionStatus}
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default MissionControl;