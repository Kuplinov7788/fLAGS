let getFlags = async () => {
    try {
        let res = await fetch('http://localhost:3001/count')
        let data = await res.json()
        let wrapper = document.querySelector('.countries-grid')
        data.forEach((e, index, arr) => {
            let card = document.createElement('div')
            card.classList = 'country-card'

            card.innerHTML = `
            <a target="_blank" href="${e.maps.googleMaps}">
             <img src="${e.flags.png}" alt="${e.flags.png}">
             <p>${e.name.common}</p>
            </a>
            `
            wrapper.append(card)
        })
    } catch (e) {
        console.error(e + 'xatolik keldi');

    }
    finally {
        console.log('jonka');
    }
}
getFlags(getFlags)