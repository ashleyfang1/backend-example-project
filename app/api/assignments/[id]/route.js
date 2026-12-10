import _ from 'lodash';
import { sql } from '@/lib/db';
import { readJson, error, isValidId } from '@/lib/utils';

//having this handler named [id] lets us work with one specific assignment for example /api/assignments/2
//the id corresponds to the id column in the database

export async function GET(request, { params }) {
    const { id } = await params;
    const assignmentId = Number(id);
    
    if (!Number.isInteger(assignmentId) || assignmentId <= 0) {
        return Response.json(
            { error: 'invalid id' },
            { status: 400 }
        );
    }

    const [assignment] = await sql`
        SELECT * FROM assignments WHERE id = ${assignmentId}
    `;

    if (!assignment) {
        return Response.json(
            { error: 'assignment was not found' },
            { status: 404 }
        );
    }

    return Response.json(assignment, { status: 200 });

}

export async function PATCH(request, { params }) {
    const { id } = await params;
    const body = await readJson(request);

    if (!isValidId(id)) {
        return error('invalid id', 400);
    }

    if (!body) {
        return error('invladi body', 400);
    }

    const isFinished = body.is_finished;

    if (!_.isBoolean(isFinished)) {
        return error('must be boolean', 400);
    }

    const [assignment] = await sql`
        UPDATE assignments
        SET is_finished = ${isFinished}
        WHERE id = ${Number(id)}
        RETURNING *
    `;

    if (!assignment) {
        return error('no assignment', 404);
    }

    return Response.json(assignment, { status: 200 });
}


export async function DELETE(request, { params }) {
    const { id } = await params;

    if (!isValidId(id)) {
        return error('invalid id', 400);
    }

    const [assignment] = await sql`
        DELETE FROM assignments
        WHERE id = ${Number(id)}
        RETURNING *
    `;

    if (!assignment) {
        return error('no assigment', 404);
    }

    return Response.json(assignment, { status: 200 });
}