function getCompPick() {
    const comp = Math.random();
    if ( comp < 0.34 ) return `✊`;
    if ( comp >= 0.34 && comp < 0.67 ) return `✌️`;
    return `✋`;
}

function getHasil( comp, player ) {
    if ( player == comp ) return `SERI!`;

    if ( player == `✊` ) return ( comp == `✌️` ) ? `MENANG!` : `KALAH!`;
    if ( player == `✌️` ) return ( comp == `✊` ) ? `KALAH!` : `MENANG!`;
    if ( player == `✋` ) return ( comp == `✌️` ) ? `KALAH!` : `MENANG!`;
}

function pickOption( playerPick ) {
    const compPick = getCompPick();
    const hasil = getHasil( compPick, playerPick );

    const view = document.getElementsByClassName(`view`);
    view[0].innerHTML = `Player: ${playerPick}`
    view[1].innerHTML = `Computer: ${compPick}`

    const result = document.getElementById(`hasil`);
    result.innerHTML = `Hasil pertandingan, Player ${hasil}`

}