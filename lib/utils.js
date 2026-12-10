import _ from 'lodash';

//put all your helper functions in this dile! like for somethingyou would have to validate multiple times so your code is shorter
export async function readJson(request) {
    try {
        const body = await request.json();
        return _.isPlainObject(body) ? body : null;
    } catch {
        return null;
    }
}

export function error(message, status = 400) {
    return Response.json(
        { error: message },
        { status: status }
    );
}

export function isValidDate(date) {
    if (!_.isString(date)) return false;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return false;
    }

    const parsed = new Date(date);

    return !_.isNaN(parsed.getTime()) &&
        parsed.toISOString().slice(0, 10) === date;
}

export function isValidId(id) {
    const num = Number(id);

    return _.isSafeInteger(num) && num > 0;
}