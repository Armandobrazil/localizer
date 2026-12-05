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
    const addresses = addressRows.map(([number, street, zip, lat, lng]) => {
        const streetSearch = streetKey(street);
        const address = {number, street, streetSearch, zip, lat, lng};
        const key = number + ' ' + streetSearch;
        const matches = addressIndex.get(key) || [];
        matches.push(address);
        addressIndex.set(key, matches);
        return address;
    });

    function addressParts(value) {
        const cleaned = value.toUpperCase().replace(/[.'’]/g, '').replace(/[\s,]+/g, ' ').trim();
        const withoutCountry = cleaned.replace(/ (?:US|USA|UNITED STATES(?: OF AMERICA)?)$/, '');
        const zipSuffix = withoutCountry.match(/ (\d{5})(?:-\d{4})?$/);
        const withoutZip = zipSuffix ? withoutCountry.slice(0, zipSuffix.index) : withoutCountry;
        const withoutCity = withoutZip.replace(/(?: (?:EAST VILLAGE|MANHATTAN|NEW YORK CITY|NEW YORK|NYC|NY))+$/, '');
        const apartment = withoutCity.match(/ (APT|APARTMENT|UNIT|SUITE|STE)(?: +|\s*#\s*)([A-Z0-9][A-Z0-9-]{0,14})$|\s*#\s*([A-Z0-9][A-Z0-9-]{0,14})$/);
        const building = apartment ? withoutCity.slice(0, apartment.index) : withoutCity;
        return {building, zip: zipSuffix?.[1], apartment};
    }

    function addressLabel(address, apartment) {
        const unitTypes = {UNIT: 'Unit', SUITE: 'Ste', STE: 'Ste'};
        const label = apartment ? ', ' + (unitTypes[apartment[1]] || 'Apt') + ' ' + (apartment[2] || apartment[3]) : '';
        return address.number + ' ' + streetLabel(address.street) + label + ', New York, NY ' + address.zip;
    }

    function suggest(value) {
        if (!addresses.length) return [];
        if (!value.trim()) return [sample];

        const {building, zip, apartment} = addressParts(value);
        if (building.length < 2) return [];
        const numberAndStreet = building.match(/^(\d+[A-Z]?(?: 1\/2)?)(?: (.*))?$/);
        const number = numberAndStreet?.[1];
        const street = streetKey(numberAndStreet ? numberAndStreet[2] || '' : building);
        const matches = addresses.filter(address => {
            if (zip && address.zip !== zip) return false;
            if (number && (street ? address.number !== number : !address.number.startsWith(number))) return false;
            return address.streetSearch.startsWith(street);
        });
        matches.sort((a, b) =>
            Number(b.number === number) - Number(a.number === number)
            || Number(b.streetSearch === street) - Number(a.streetSearch === street)
            || a.number.localeCompare(b.number, 'en', {numeric: true})
        );
        return matches.slice(0, 6).map(address => addressLabel(address, apartment));
    }

    function check(value) {
        if (!value.trim()) return {error: 'Enter an East Village street address.'};
        if (!addresses.length) return {error: 'Address lookup is unavailable. Reload the page to try again.'};

        const {building, zip, apartment} = addressParts(value);
        const parts = building.match(/^(\d+[A-Z]?(?: 1\/2)?) ([A-Z0-9].+)$/);
        if (!parts) return {error: 'Include a house number and street, such as 331 E 10th St.'};

        const [, number, street] = parts;
        const candidates = addressIndex.get(number + ' ' + streetKey(street)) || [];
        if (!candidates.length) return {error: 'We couldn’t find that building in the East Village. Check the number and street, or use the demo address.'};

        const matches = zip ? candidates.filter(candidate => candidate.zip === zip) : candidates;
        if (!matches.length) return {error: 'That ZIP code doesn’t match the building. Check it or leave it out to look it up.'};
        if (matches.length > 1) return {error: 'Add the ZIP code to confirm which address you mean.'};

        const match = matches[0];
        return {
            address: addressLabel(match, apartment),
            location: {lat: match.lat, lng: match.lng}
        };
    }

    window.LOCALIZER_DELIVERY_ADDRESS = {sample, suggest, check};
})();
