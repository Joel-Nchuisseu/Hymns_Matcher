function getDate() {
    return new Date().toLocaleString('fr-CA', {timeZone: 'America/Toronto',});
}
module.exports = getDate;