'use strict';
(() => {
    const sample = '331 E 10th St, New York, NY 10009';
    const abbreviations = {
        EAST: 'E', WEST: 'W', NORTH: 'N', SOUTH: 'S',
        STREET: 'ST', SAINT: 'ST', AVENUE: 'AVE', AV: 'AVE', PLACE: 'PL',
        DRIVE: 'DR', ROAD: 'RD', SQUARE: 'SQ', ALLEY: 'ALY'
    };

    function streetKey(street) {
        return street
            .replace(/\b([NEWS])(?=\d)/g, '$1 ')
            .replace(/\b(\d+)(?:ST|ND|RD|TH)\b/g, '$1')
            .split(/\s+/)
            .map(word => abbreviations[word] || word)
            .join(' ');
    }

    function streetLabel(street) {
        return street.split(' ').map(word => {
            if (!/^\d+$/.test(word)) return word[0] + word.slice(1).toLowerCase();
            const number = Number(word);
            const ending = number % 100 >= 11 && number % 100 <= 13
                ? 'th'
                : ({1: 'st', 2: 'nd', 3: 'rd'})[number % 10] || 'th';
            return word + ending;
        }).join(' ');
    }

    const addressIndex = new Map();
    const addressRows = window.LOCALIZER_EAST_VILLAGE_ADDRESSES || [];
    for (const [number, street, zip, lat, lng] of addressRows) {
        const key = number + ' ' + streetKey(street);
        const matches = addressIndex.get(key) || [];
        matches.push({number, street, zip, lat, lng});
        addressIndex.set(key, matches);
    }

    function check(value) {
        const cleaned = value.toUpperCase().replace(/[.'’]/g, '').replace(/[\s,]+/g, ' ').trim();
        if (!cleaned) return {error: 'Enter an East Village street address.'};
        if (!addressRows.length) return {error: 'Address lookup is unavailable. Reload the page to try again.'};

        const withoutCountry = cleaned.replace(/ (?:US|USA|UNITED STATES(?: OF AMERICA)?)$/, '');
        const zipSuffix = withoutCountry.match(/ (\d{5})(?:-\d{4})?$/);
        const withoutZip = zipSuffix ? withoutCountry.slice(0, zipSuffix.index) : withoutCountry;
        const withoutCity = withoutZip.replace(/(?: (?:EAST VILLAGE|MANHATTAN|NEW YORK CITY|NEW YORK|NYC|NY))+$/, '');
        const apartment = withoutCity.match(/ (APT|APARTMENT|UNIT|SUITE|STE)(?: +|\s*#\s*)([A-Z0-9][A-Z0-9-]{0,14})$|\s*#\s*([A-Z0-9][A-Z0-9-]{0,14})$/);
        const building = apartment ? withoutCity.slice(0, apartment.index) : withoutCity;
        const parts = building.match(/^(\d+[A-Z]?(?: 1\/2)?) ([A-Z0-9].+)$/);
        if (!parts) return {error: 'Include a house number and street, such as 331 E 10th St.'};

        const [, number, street] = parts;
        const candidates = addressIndex.get(number + ' ' + streetKey(street)) || [];
        if (!candidates.length) return {error: 'We couldn’t find that building in the East Village. Check the number and street, or use the demo address.'};

        const matches = zipSuffix ? candidates.filter(candidate => candidate.zip === zipSuffix[1]) : candidates;
        if (!matches.length) return {error: 'That ZIP code doesn’t match the building. Check it or leave it out to look it up.'};
        if (matches.length > 1) return {error: 'Add the ZIP code to confirm which address you mean.'};

        const match = matches[0];
        const unitTypes = {UNIT: 'Unit', SUITE: 'Ste', STE: 'Ste'};
        const label = apartment ? ', ' + (unitTypes[apartment[1]] || 'Apt') + ' ' + (apartment[2] || apartment[3]) : '';
        return {
            address: match.number + ' ' + streetLabel(match.street) + label + ', New York, NY ' + match.zip,
            location: {lat: match.lat, lng: match.lng}
        };
    }

    window.LOCALIZER_DELIVERY_ADDRESS = {sample, check};
})();
