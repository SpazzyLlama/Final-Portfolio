window.onload = function() {
    // Check if the table container exists before trying to build it
    const tableContainer = document.getElementById("table-container");
    if (tableContainer) {
        generateTable();
    }
};

function generateTable() {
    const data = [
        ["Character", "Role", "Origin"],
        ["Service Pioneer", "Protagonist", "Project Little Star"],
        ["Cosmic Conduit", "Support", "Project Little Star"],
        ["The Archivist", "Antagonist", "Project Little Star"]
    ];

    let tableHTML = "<table>";
    for (let i = 0; i < data.length; i++) {
        tableHTML += "<tr>";
        for (let j = 0; j < data[i].length; j++) {
            if (i === 0) {
                tableHTML += "<th>" + data[i][j] + "</th>";
            } else {
                tableHTML += "<td>" + data[i][j] + "</td>";
            }
        }
        tableHTML += "</tr>";
    }
    tableHTML += "</table>";
    
    document.getElementById("table-container").innerHTML = tableHTML;
}

function togglePlayback() {
    const song = document.getElementById("myAudio");
    const leftGif = document.getElementById("leftGif");
    const rightGif = document.getElementById("rightGif");

    if (song.paused) {
        song.play();
        leftGif.style.visibility = "visible";
        rightGif.style.visibility = "visible";
    } else {
        song.pause();
        leftGif.style.visibility = "hidden";
        rightGif.style.visibility = "hidden";
    }
}