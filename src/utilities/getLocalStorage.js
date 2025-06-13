function getLocalStorage() {
    const item = localStorage.getItem('dark')
    const theme = JSON.parse(item);

    return theme;
}
export default getLocalStorage;